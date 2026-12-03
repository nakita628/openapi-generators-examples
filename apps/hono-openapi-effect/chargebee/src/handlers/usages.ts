import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  _400Schema,
  _401Schema,
  _403Schema,
  _404Schema,
  _405Schema,
  _409Schema,
  _422Schema,
  _429Schema,
  _500Schema,
  _503Schema,
  DownloadSchema,
  UsageSchema,
} from '../components'

export const usagesHandler = new Hono()
  .post(
    '/usages/pdf',
    describeRoute({
      tags: ['usages'],
      summary: 'Retrieve usages for an invoice as PDF',
      description:
        '**Advanced Usage-Based Billing**\n\nFor high-scale usage ingestion, use [Advanced Usage-Based Billing](https://www.chargebee.com/docs/billing/2.0/usage-based-billing/understanding-usages) with the [Usage Events API](/docs/api/usage_events). The Usage Events API supports schemaless event ingestion at scale, including [individual events](/docs/api/usage_events/create-a-usage-event), [batch ingestion](/docs/api/usage_events/ingest-usages-in-batch), and [usage file ingestion](/docs/api/usage_files/usage-file-object).\n\nRetrieves usages record for an invoice in PDF file format. This endpoint is part of the [Usages API](/docs/api/usages) for **Automated Metered Billing**.\n\nFor Usage-Based Billing invoices, you can optionally group a metered feature\'s usage by its configured group-by attributes and choose daily or full-period aggregation for that feature. Automated Metered Billing continues to render the existing ungrouped usage PDF.\n\n### Aggregation windows in the usage PDF\n\nThe invoice period is the reporting range for the PDF, and only usage within the invoice period is included. For each metered feature in `group_by[feature_id]`, `group_by[window_size]` at the same position controls how its usage is aggregated:\n\n* `day` (default): Usage is aggregated into calendar-day windows in UTC. A calendar day runs from `00:00:00 UTC` through `23:59:59 UTC`, so the first and last days can contain usage for only part of the day. Each row displays its date.\n* `none`: Usage is aggregated once for the full invoice period. The table has no date column. Instead, it has one column for each group-by attribute and one row for each distinct set of attribute values.\n\nMetered features that are not listed in `group_by[feature_id]` always use daily aggregation.\n\n#### Daily aggregation example\n\nFor an invoice period from `January 12, 2026 10:45:00 UTC` to `January 25, 2026 10:45:00 UTC`, `group_by[window_size][0]=day` assigns the corresponding metered feature\'s usage to these calendar-day windows:\n\n* `January 12`: usage from `January 12 10:45:00 UTC` through `January 12 23:59:59 UTC`\n* `January 13` through `January 24`: usage from `00:00:00 UTC` through `23:59:59 UTC` on each day\n* `January 25`: usage from `January 25 00:00:00 UTC` through `January 25 10:45:00 UTC`\n\nThe PDF displays only the calendar date for each daily total.  \n\n### Use Cases\n\n##### Group usage events in the PDF\n\nThis capability applies to Usage-Based Billing. The metered feature\'s `query` must include a `GROUP BY` clause, such as `SELECT SUM(hours) FROM events GROUP BY gpu_type, region`.\n\nUse `group_by` to show how usage events are distributed across group-by attributes such as GPU type and region.\n\nFor example, group the `gpu_cloud` metered feature by `gpu_type` and `region`. Specify the group-by attributes as a JSON array:\n\n```bash\n-d "group_by[feature_id][0]"="gpu_cloud" \\\n-d \'group_by[attributes][0]\'=\'["gpu_type","region"]\'\n```\n\nWhen `group_by[window_size]` is `day` or omitted, each distinct set of selected group-by attribute values forms a separate usage section in the PDF. When it is `none`, the PDF shows a single table with one column for each group-by attribute and one row for each distinct set of values.\n\n```text\ngpu_type = "h100", region = "us-east"  60 hours\ngpu_type = "a100", region = "eu-west"  40 hours\n```\n\nThe order of names in the `group_by[attributes]` array determines their display order. A metered feature that is not included in `group_by[feature_id]` is displayed without attribute grouping and uses daily aggregation.\n\n**Null and empty group-by attribute values**\n\nWhen usage is grouped by `region`, the PDF combines the following usage into one null group:\n\n* Usage recorded before `region` was added to the metered feature\'s `GROUP BY` clause.\n* Events that do not contain `region`.\n* Events where `region` is JSON `null`, such as `"region": null`.\n* Events where the attribute is the exact string `"null"`, irrespective of capitalization, such as `"region": "null"`, `"region": "NULL"`, or `"region": "nULL"`.\n\nThe comparison with `"null"` is case-insensitive, but the entire value must match. Values containing leading or trailing whitespace, such as `"region": " null"` and `"region": "null "`, retain their original values and appear as separate groups.\n\nAn event containing `"region": ""` belongs to a separate empty-string group. The PDF displays the null group using an em dash (`---`) and displays the empty-string group as a blank value.  \n**Grouped usage and invoice total**\n\nFor `SUM` and `COUNT`, all grouped values, including the null and empty-string groups, add up to the overall usage for the same metered feature on the invoice:\n\n```text\nregion = "us-east"  60 hours\nregion = "eu-west"  40 hours\nOverall usage       100 hours\n```\n\nThis does not apply to `MIN`, `MAX`, `AVG`, or `COUNT(DISTINCT ...)`. For these functions, each group is calculated separately.\n\nThe API response continues to return a `download` object. The grouped usage appears in the PDF, not in the API response.  \n**Constraints**\n\n* Provide both `group_by[feature_id]` and `group_by[attributes]` for each entry.\n* Each `group_by[feature_id]` value must identify a metered feature billed on the invoice.\n* Each `group_by[attributes]` value must be a nonempty JSON array. Exact duplicate names are not allowed.\n* Group-by attribute names are case-sensitive and must match the names in that metered feature\'s `group_by` attribute. For example, `region, region` is invalid, while `region, Region` identifies two different attributes.\n* You can specify up to 5 group-by attributes per metered feature.\n* The same metered feature cannot be listed more than once.\n\n**Usage line limit**\n\nBy default, the PDF can contain up to 1,000 usage lines in total across all metered features.\n\nIf the request exceeds the limit, it fails with `invalid_request` and the error code `exceeds_max_allowed_breakdown_rows`.\n',
      operationId: 'retrieve_usages_for_an_invoice_as_pdf',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    download: DownloadSchema.annotate({
                      description: 'Resource object representing download\n',
                    }),
                  }).annotate({ jsonSchemaExamples: [null] }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_400Schema)) },
          },
        },
        '401': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_401Schema)) },
          },
        },
        '403': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_403Schema)) },
          },
        },
        '404': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_404Schema)) },
          },
        },
        '405': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_405Schema)) },
          },
        },
        '409': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_409Schema)) },
          },
        },
        '422': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_422Schema)) },
          },
        },
        '429': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_429Schema)) },
          },
        },
        '500': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_500Schema)) },
          },
        },
        '503': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_503Schema)) },
          },
        },
      },
      deprecated: false,
      security: [{ BasicAuth: [] }],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'chargebee-request-origin-device': Schema.optionalKey(
            Schema.String.annotate({
              description: 'The device from which the customer has made the request',
              jsonSchemaExamples: ['Android'],
            }),
          ),
          'chargebee-request-origin-user': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ).annotate({
              description:
                'The email address of your customer/user. Use this when the email address has only ASCII characters.',
              jsonSchemaExamples: ['user@example.com'],
            }),
          ),
          'chargebee-request-origin-user-encoded': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ).annotate({
              description:
                'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
              jsonSchemaExamples: ['dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t'],
            }),
          ),
          'chargebee-request-origin-ip': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\-]*[a-fA-F0-9])\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$/,
              ),
            ).annotate({
              description: 'The IP address of the customer where the request originated',
              jsonSchemaExamples: ['192.168.1.2'],
            }),
          ),
          'chargebee-event-actions': Schema.optionalKey(
            Schema.Literal('all-disabled').annotate({
              description: 'skip all actions to be done on the events',
            }),
          ),
          'chargebee-event-email': Schema.optionalKey(
            Schema.Literal('all-disabled').annotate({ description: 'skip only emails' }),
          ),
          'chargebee-event-webhook': Schema.optionalKey(
            Schema.Literal('all-disabled').annotate({ description: ' skip only webhooks' }),
          ),
          'chargebee-business-entity-id': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({
              description:
                'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
            }),
          ),
        }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          disposition_type: Schema.Literals(['attachment', 'inline'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('attachment')))
            .annotate({
              description:
                'Determines the pdf should be rendered as inline or attachment in the browser.\n\n* attachment - PDF is rendered as attachment in the browser\n* inline - PDF is rendered as inline in the browser\n',
              jsonSchemaExamples: [null],
              jsonSchemaDeprecated: false,
            }),
          invoice: Schema.optionalKey(
            Schema.Struct({
              id: Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ).annotate({
                description:
                  'The invoice number. Acts as a identifier for invoice and typically generated sequentially.\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
            }).annotate({
              description: 'Parameters for invoice\n',
              jsonSchemaExamples: [null],
              jsonSchemaDeprecated: false,
            }),
          ),
          group_by: Schema.optionalKey(
            Schema.Struct({
              feature_id: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 100, {
                          expected: 'a string of at most 100 characters',
                        }),
                      ).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                    ),
                  ),
                ).annotate({
                  description:
                    'The unique identifier of the metered feature whose usage is grouped in the PDF.  \n**Constraints**\n\n* The identifier must belong to a metered feature billed on the invoice.\n* Each entry must have a corresponding `group_by[attributes]` entry at the same position.\n* The same metered feature cannot be listed twice.\n',
                  jsonSchemaExamples: [null],
                }),
              ),
              attributes: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(Schema.Unknown.annotate({ jsonSchemaExamples: [null] })),
                        ),
                      ).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                    ),
                  ),
                ).annotate({
                  description:
                    "A JSON array of group-by attribute names used to group the metered feature at the corresponding position in `group_by[feature_id]`. The order of the names determines their display order in the PDF.\n\nWhen `group_by[window_size]` is `day` or omitted, each distinct set of selected group-by attribute values forms a separate usage section in the PDF. When it is `none`, the PDF shows a single table with one column for each group-by attribute and one row for each distinct set of values.  \n**Prerequisites**\n\n* Usage-Based Billing is enabled for the site.\n* The metered feature's `query` includes a `GROUP BY` clause.  \n**Constraints**\n\n* The array must contain at least one group-by attribute name.\n* Each name is case-sensitive and must match a value in the metered feature's `group_by` attribute.\n* Exact duplicate names are not allowed. Names are case-sensitive, so `region, region` is invalid, while `region, Region` identifies two different attributes.\n* You can specify up to 5 group-by attributes per metered feature.\n",
                  jsonSchemaExamples: [null],
                }),
              ),
              window_size: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.Literals(['day', 'none']).annotate({
                        description:
                          "Specifies the aggregation window for the metered feature at the corresponding position in `group_by[feature_id]`.  \n**Prerequisites**\n\n* Usage-Based Billing is enabled for the site.  \n**Constraints**\n\n* Each entry must have corresponding `group_by[feature_id]` and `group_by[attributes]` entries at the same position.  \n**Default value**\n\n* `day`\n\n* day - Aggregates the metered feature's usage into calendar-day windows in UTC. Each row in the PDF displays its date.\n* none - Aggregates the metered feature's usage once for the full invoice period. Instead of a date column, the PDF shows one column for each group-by attribute and one row for each distinct set of attribute values.\n",
                        jsonSchemaExamples: [null],
                        jsonSchemaDeprecated: false,
                      }),
                    ),
                  ),
                ).annotate({ jsonSchemaExamples: [null] }),
              ),
            }).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
          ),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/usages',
    describeRoute({
      tags: ['usages'],
      description:
        '**Advanced Usage-Based Billing**\n\nFor high-scale usage ingestion, use [Advanced Usage-Based Billing](https://www.chargebee.com/docs/billing/2.0/usage-based-billing/understanding-usages) with the [Usage Events API](/docs/api/usage_events). The Usage Events API supports schemaless event ingestion at scale, including [individual events](/docs/api/usage_events/create-a-usage-event), [batch ingestion](/docs/api/usage_events/ingest-usages-in-batch), and [usage file ingestion](/docs/api/usage_files/usage-file-object).\n\nRetrieves the list of usages. This endpoint is part of the [Usages API](/docs/api/usages) for **Automated Metered Billing**.\n',
      operationId: 'list_usages',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    list: Schema.Array(
                      Schema.Struct({
                        usage: UsageSchema.annotate({
                          description: 'Resource object representing usage',
                        }),
                      }).annotate({ jsonSchemaExamples: [null] }),
                    ).annotate({ jsonSchemaExamples: [null] }),
                    next_offset: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 1000, {
                          expected: 'a string of at most 1000 characters',
                        }),
                      ).annotate({
                        description:
                          'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
                        jsonSchemaExamples: [null],
                      }),
                    ),
                  }).annotate({ jsonSchemaExamples: [null] }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_400Schema)) },
          },
        },
        '401': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_401Schema)) },
          },
        },
        '403': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_403Schema)) },
          },
        },
        '404': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_404Schema)) },
          },
        },
        '405': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_405Schema)) },
          },
        },
        '409': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_409Schema)) },
          },
        },
        '422': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_422Schema)) },
          },
        },
        '429': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_429Schema)) },
          },
        },
        '500': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_500Schema)) },
          },
        },
        '503': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_503Schema)) },
          },
        },
      },
      deprecated: false,
      security: [{ BasicAuth: [] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
            .annotate({ jsonSchemaExamples: [null] }),
          offset: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ).annotate({ jsonSchemaExamples: [null] }),
          ),
          id: Schema.optionalKey(
            Schema.Struct({
              is: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ).annotate({ jsonSchemaExamples: [null] }),
              ),
              is_not: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ).annotate({ jsonSchemaExamples: [null] }),
              ),
              starts_with: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ).annotate({ jsonSchemaExamples: [null] }),
              ),
            }).annotate({ jsonSchemaExamples: ['usage_lsfja24411'], jsonSchemaDeprecated: false }),
          ),
          subscription_id: Schema.optionalKey(
            Schema.Struct({
              is: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ).annotate({ jsonSchemaExamples: [null] }),
              ),
              is_not: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ).annotate({ jsonSchemaExamples: [null] }),
              ),
              starts_with: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ).annotate({ jsonSchemaExamples: [null] }),
              ),
            }).annotate({ jsonSchemaExamples: ['active2'], jsonSchemaDeprecated: false }),
          ),
          usage_date: Schema.optionalKey(
            Schema.Struct({
              after: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\d{10}$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              before: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\d{10}$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              on: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\d{10}$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              between: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\[\d{10},\d{10}\]$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
            }).annotate({ jsonSchemaExamples: ['1601220958'], jsonSchemaDeprecated: false }),
          ),
          updated_at: Schema.optionalKey(
            Schema.Struct({
              after: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\d{10}$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              before: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\d{10}$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              on: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\d{10}$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              between: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\[\d{10},\d{10}\]$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
            }).annotate({ jsonSchemaExamples: ['1601220958'], jsonSchemaDeprecated: false }),
          ),
          item_price_id: Schema.optionalKey(
            Schema.Struct({
              is: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ).annotate({ jsonSchemaExamples: [null] }),
              ),
              is_not: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ).annotate({ jsonSchemaExamples: [null] }),
              ),
              starts_with: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ).annotate({ jsonSchemaExamples: [null] }),
              ),
            }).annotate({ jsonSchemaExamples: ['sprout'], jsonSchemaDeprecated: false }),
          ),
          invoice_id: Schema.optionalKey(
            Schema.Struct({
              is: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ).annotate({ jsonSchemaExamples: [null] }),
              ),
              is_not: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ).annotate({ jsonSchemaExamples: [null] }),
              ),
              starts_with: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ).annotate({ jsonSchemaExamples: [null] }),
              ),
              is_present: Schema.optionalKey(
                Schema.Literals(['true', 'false']).annotate({ jsonSchemaExamples: [null] }),
              ),
            }).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
          ),
          source: Schema.optionalKey(
            Schema.Struct({
              is: Schema.optionalKey(
                Schema.Literals(['admin_console', 'api', 'bulk_operation']).annotate({
                  description:
                    '* `admin_console` - Operation made through the Chargebee admin UI\n* `api` - Operation made through the API\n* `bulk_operation` - Operation that are triggerd through bulk operation.',
                  jsonSchemaExamples: [null],
                }),
              ),
              is_not: Schema.optionalKey(
                Schema.Literals(['admin_console', 'api', 'bulk_operation']).annotate({
                  description:
                    '* `admin_console` - Operation made through the Chargebee admin UI\n* `api` - Operation made through the API\n* `bulk_operation` - Operation that are triggerd through bulk operation.',
                  jsonSchemaExamples: [null],
                }),
              ),
              in: Schema.optionalKey(
                Schema.Literals(['admin_console', 'api', 'bulk_operation']).annotate({
                  description:
                    '* `admin_console` - Operation made through the Chargebee admin UI\n* `api` - Operation made through the API\n* `bulk_operation` - Operation that are triggerd through bulk operation.',
                  jsonSchemaExamples: [null],
                }),
              ),
              not_in: Schema.optionalKey(
                Schema.Literals(['admin_console', 'api', 'bulk_operation']).annotate({
                  description:
                    '* `admin_console` - Operation made through the Chargebee admin UI\n* `api` - Operation made through the API\n* `bulk_operation` - Operation that are triggerd through bulk operation.',
                  jsonSchemaExamples: [null],
                }),
              ),
            }).annotate({ jsonSchemaExamples: ['api'], jsonSchemaDeprecated: false }),
          ),
          sort_by: Schema.optionalKey(
            Schema.Struct({
              asc: Schema.optionalKey(
                Schema.Literals(['usage_date', 'updated_at']).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              desc: Schema.optionalKey(
                Schema.Literals(['usage_date', 'updated_at']).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
            }).annotate({ jsonSchemaExamples: [null] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'chargebee-request-origin-device': Schema.optionalKey(
            Schema.String.annotate({
              description: 'The device from which the customer has made the request',
              jsonSchemaExamples: ['Android'],
            }),
          ),
          'chargebee-request-origin-user': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ).annotate({
              description:
                'The email address of your customer/user. Use this when the email address has only ASCII characters.',
              jsonSchemaExamples: ['user@example.com'],
            }),
          ),
          'chargebee-request-origin-user-encoded': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ).annotate({
              description:
                'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
              jsonSchemaExamples: ['dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t'],
            }),
          ),
          'chargebee-request-origin-ip': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\-]*[a-fA-F0-9])\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$/,
              ),
            ).annotate({
              description: 'The IP address of the customer where the request originated',
              jsonSchemaExamples: ['192.168.1.2'],
            }),
          ),
          'chargebee-business-entity-id': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({
              description:
                'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
