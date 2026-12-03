import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
                toStandardSchemaV1(Type.Object({ download: DownloadSchema }, { examples: [null] })),
              ),
            },
          },
        },
        '400': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_400Schema)) } },
        },
        '401': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_401Schema)) } },
        },
        '403': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_403Schema)) } },
        },
        '404': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_404Schema)) } },
        },
        '405': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_405Schema)) } },
        },
        '409': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_409Schema)) } },
        },
        '422': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_422Schema)) } },
        },
        '429': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_429Schema)) } },
        },
        '500': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_500Schema)) } },
        },
        '503': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_503Schema)) } },
        },
      },
      deprecated: false,
      security: [{ BasicAuth: [] }],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'chargebee-request-origin-device': Type.Optional(
            Type.String({
              description: 'The device from which the customer has made the request',
              examples: ['Android'],
            }),
          ),
          'chargebee-request-origin-user': Type.Optional(
            Type.String({
              format: 'email',
              description:
                'The email address of your customer/user. Use this when the email address has only ASCII characters.',
              examples: ['user@example.com'],
            }),
          ),
          'chargebee-request-origin-user-encoded': Type.Optional(
            Type.String({
              format: 'email',
              description:
                'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
              examples: ['dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t'],
            }),
          ),
          'chargebee-request-origin-ip': Type.Optional(
            Type.String({
              pattern:
                '^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\\-]*[a-fA-F0-9])\\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$',
              description: 'The IP address of the customer where the request originated',
              examples: ['192.168.1.2'],
            }),
          ),
          'chargebee-event-actions': Type.Optional(
            Type.Literal('all-disabled', {
              description: 'skip all actions to be done on the events',
            }),
          ),
          'chargebee-event-email': Type.Optional(
            Type.Literal('all-disabled', { description: 'skip only emails' }),
          ),
          'chargebee-event-webhook': Type.Optional(
            Type.Literal('all-disabled', { description: ' skip only webhooks' }),
          ),
          'chargebee-business-entity-id': Type.Optional(
            Type.String({
              maxLength: 50,
              description:
                'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
            }),
          ),
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            disposition_type: Type.Optional(
              Type.Union([Type.Literal('attachment'), Type.Literal('inline')], {
                description:
                  'Determines the pdf should be rendered as inline or attachment in the browser.\n\n* attachment - PDF is rendered as attachment in the browser\n* inline - PDF is rendered as inline in the browser\n',
                examples: [null],
                deprecated: false,
                default: 'attachment',
              }),
            ),
            invoice: Type.Optional(
              Type.Object(
                {
                  id: Type.String({
                    maxLength: 50,
                    description:
                      'The invoice number. Acts as a identifier for invoice and typically generated sequentially.\n',
                    examples: [null],
                    deprecated: false,
                  }),
                },
                { description: 'Parameters for invoice\n', examples: [null], deprecated: false },
              ),
            ),
            group_by: Type.Optional(
              Type.Object(
                {
                  feature_id: Type.Optional(
                    Type.Array(
                      Type.String({ maxLength: 100, examples: [null], deprecated: false }),
                      {
                        description:
                          'The unique identifier of the metered feature whose usage is grouped in the PDF.  \n**Constraints**\n\n* The identifier must belong to a metered feature billed on the invoice.\n* Each entry must have a corresponding `group_by[attributes]` entry at the same position.\n* The same metered feature cannot be listed twice.\n',
                        examples: [null],
                      },
                    ),
                  ),
                  attributes: Type.Optional(
                    Type.Array(
                      Type.Array(Type.Any({ examples: [null] }), {
                        examples: [null],
                        deprecated: false,
                      }),
                      {
                        description:
                          "A JSON array of group-by attribute names used to group the metered feature at the corresponding position in `group_by[feature_id]`. The order of the names determines their display order in the PDF.\n\nWhen `group_by[window_size]` is `day` or omitted, each distinct set of selected group-by attribute values forms a separate usage section in the PDF. When it is `none`, the PDF shows a single table with one column for each group-by attribute and one row for each distinct set of values.  \n**Prerequisites**\n\n* Usage-Based Billing is enabled for the site.\n* The metered feature's `query` includes a `GROUP BY` clause.  \n**Constraints**\n\n* The array must contain at least one group-by attribute name.\n* Each name is case-sensitive and must match a value in the metered feature's `group_by` attribute.\n* Exact duplicate names are not allowed. Names are case-sensitive, so `region, region` is invalid, while `region, Region` identifies two different attributes.\n* You can specify up to 5 group-by attributes per metered feature.\n",
                        examples: [null],
                      },
                    ),
                  ),
                  window_size: Type.Optional(
                    Type.Array(
                      Type.Union([Type.Literal('day'), Type.Literal('none')], {
                        description:
                          "Specifies the aggregation window for the metered feature at the corresponding position in `group_by[feature_id]`.  \n**Prerequisites**\n\n* Usage-Based Billing is enabled for the site.  \n**Constraints**\n\n* Each entry must have corresponding `group_by[feature_id]` and `group_by[attributes]` entries at the same position.  \n**Default value**\n\n* `day`\n\n* day - Aggregates the metered feature's usage into calendar-day windows in UTC. Each row in the PDF displays its date.\n* none - Aggregates the metered feature's usage once for the full invoice period. Instead of a date column, the PDF shows one column for each group-by attribute and one row for each distinct set of attribute values.\n",
                        examples: [null],
                        deprecated: false,
                      }),
                      { examples: [null] },
                    ),
                  ),
                },
                { examples: [null], deprecated: false },
              ),
            ),
          },
          { examples: [null] },
        ),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      list: Type.Array(Type.Object({ usage: UsageSchema }, { examples: [null] }), {
                        examples: [null],
                      }),
                      next_offset: Type.Optional(
                        Type.String({
                          maxLength: 1000,
                          description:
                            'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
                          examples: [null],
                        }),
                      ),
                    },
                    { examples: [null] },
                  ),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_400Schema)) } },
        },
        '401': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_401Schema)) } },
        },
        '403': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_403Schema)) } },
        },
        '404': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_404Schema)) } },
        },
        '405': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_405Schema)) } },
        },
        '409': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_409Schema)) } },
        },
        '422': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_422Schema)) } },
        },
        '429': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_429Schema)) } },
        },
        '500': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_500Schema)) } },
        },
        '503': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_503Schema)) } },
        },
      },
      deprecated: false,
      security: [{ BasicAuth: [] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(Type.String({ maxLength: 1000, examples: [null] })),
          id: Type.Optional(
            Type.Object(
              {
                is: Type.Optional(Type.String({ minLength: 1, examples: [null] })),
                is_not: Type.Optional(Type.String({ minLength: 1, examples: [null] })),
                starts_with: Type.Optional(Type.String({ minLength: 1, examples: [null] })),
              },
              { examples: ['usage_lsfja24411'], deprecated: false },
            ),
          ),
          subscription_id: Type.Optional(
            Type.Object(
              {
                is: Type.Optional(Type.String({ minLength: 1, examples: [null] })),
                is_not: Type.Optional(Type.String({ minLength: 1, examples: [null] })),
                starts_with: Type.Optional(Type.String({ minLength: 1, examples: [null] })),
              },
              { examples: ['active2'], deprecated: false },
            ),
          ),
          usage_date: Type.Optional(
            Type.Object(
              {
                after: Type.Optional(Type.String({ pattern: '^\\d{10}$', examples: [null] })),
                before: Type.Optional(Type.String({ pattern: '^\\d{10}$', examples: [null] })),
                on: Type.Optional(Type.String({ pattern: '^\\d{10}$', examples: [null] })),
                between: Type.Optional(
                  Type.String({ pattern: '^\\[\\d{10},\\d{10}\\]$', examples: [null] }),
                ),
              },
              { examples: ['1601220958'], deprecated: false },
            ),
          ),
          updated_at: Type.Optional(
            Type.Object(
              {
                after: Type.Optional(Type.String({ pattern: '^\\d{10}$', examples: [null] })),
                before: Type.Optional(Type.String({ pattern: '^\\d{10}$', examples: [null] })),
                on: Type.Optional(Type.String({ pattern: '^\\d{10}$', examples: [null] })),
                between: Type.Optional(
                  Type.String({ pattern: '^\\[\\d{10},\\d{10}\\]$', examples: [null] }),
                ),
              },
              { examples: ['1601220958'], deprecated: false },
            ),
          ),
          item_price_id: Type.Optional(
            Type.Object(
              {
                is: Type.Optional(Type.String({ minLength: 1, examples: [null] })),
                is_not: Type.Optional(Type.String({ minLength: 1, examples: [null] })),
                starts_with: Type.Optional(Type.String({ minLength: 1, examples: [null] })),
              },
              { examples: ['sprout'], deprecated: false },
            ),
          ),
          invoice_id: Type.Optional(
            Type.Object(
              {
                is: Type.Optional(Type.String({ minLength: 1, examples: [null] })),
                is_not: Type.Optional(Type.String({ minLength: 1, examples: [null] })),
                starts_with: Type.Optional(Type.String({ minLength: 1, examples: [null] })),
                is_present: Type.Optional(
                  Type.Union([Type.Literal('true'), Type.Literal('false')], { examples: [null] }),
                ),
              },
              { examples: [null], deprecated: false },
            ),
          ),
          source: Type.Optional(
            Type.Object(
              {
                is: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('admin_console'),
                      Type.Literal('api'),
                      Type.Literal('bulk_operation'),
                    ],
                    {
                      description:
                        '* `admin_console` - Operation made through the Chargebee admin UI\n* `api` - Operation made through the API\n* `bulk_operation` - Operation that are triggerd through bulk operation.',
                      examples: [null],
                    },
                  ),
                ),
                is_not: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('admin_console'),
                      Type.Literal('api'),
                      Type.Literal('bulk_operation'),
                    ],
                    {
                      description:
                        '* `admin_console` - Operation made through the Chargebee admin UI\n* `api` - Operation made through the API\n* `bulk_operation` - Operation that are triggerd through bulk operation.',
                      examples: [null],
                    },
                  ),
                ),
                in: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('admin_console'),
                      Type.Literal('api'),
                      Type.Literal('bulk_operation'),
                    ],
                    {
                      description:
                        '* `admin_console` - Operation made through the Chargebee admin UI\n* `api` - Operation made through the API\n* `bulk_operation` - Operation that are triggerd through bulk operation.',
                      examples: [null],
                    },
                  ),
                ),
                not_in: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('admin_console'),
                      Type.Literal('api'),
                      Type.Literal('bulk_operation'),
                    ],
                    {
                      description:
                        '* `admin_console` - Operation made through the Chargebee admin UI\n* `api` - Operation made through the API\n* `bulk_operation` - Operation that are triggerd through bulk operation.',
                      examples: [null],
                    },
                  ),
                ),
              },
              { examples: ['api'], deprecated: false },
            ),
          ),
          sort_by: Type.Optional(
            Type.Object(
              {
                asc: Type.Optional(
                  Type.Union([Type.Literal('usage_date'), Type.Literal('updated_at')], {
                    examples: [null],
                  }),
                ),
                desc: Type.Optional(
                  Type.Union([Type.Literal('usage_date'), Type.Literal('updated_at')], {
                    examples: [null],
                  }),
                ),
              },
              { examples: [null] },
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'chargebee-request-origin-device': Type.Optional(
            Type.String({
              description: 'The device from which the customer has made the request',
              examples: ['Android'],
            }),
          ),
          'chargebee-request-origin-user': Type.Optional(
            Type.String({
              format: 'email',
              description:
                'The email address of your customer/user. Use this when the email address has only ASCII characters.',
              examples: ['user@example.com'],
            }),
          ),
          'chargebee-request-origin-user-encoded': Type.Optional(
            Type.String({
              format: 'email',
              description:
                'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
              examples: ['dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t'],
            }),
          ),
          'chargebee-request-origin-ip': Type.Optional(
            Type.String({
              pattern:
                '^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\\-]*[a-fA-F0-9])\\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$',
              description: 'The IP address of the customer where the request originated',
              examples: ['192.168.1.2'],
            }),
          ),
          'chargebee-business-entity-id': Type.Optional(
            Type.String({
              maxLength: 50,
              description:
                'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
