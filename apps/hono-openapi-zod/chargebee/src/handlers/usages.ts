import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
                z
                  .object({
                    download: DownloadSchema.meta({
                      description: 'Resource object representing download\n',
                    }),
                  })
                  .meta({ examples: [null] }),
              ),
            },
          },
        },
        '400': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(_400Schema) } },
        },
        '401': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(_401Schema) } },
        },
        '403': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(_403Schema) } },
        },
        '404': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(_404Schema) } },
        },
        '405': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(_405Schema) } },
        },
        '409': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(_409Schema) } },
        },
        '422': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(_422Schema) } },
        },
        '429': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(_429Schema) } },
        },
        '500': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(_500Schema) } },
        },
        '503': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(_503Schema) } },
        },
      },
      deprecated: false,
      security: [{ BasicAuth: [] }],
    }),
    validator(
      'header',
      z.object({
        'chargebee-request-origin-device': z
          .string()
          .meta({
            description: 'The device from which the customer has made the request',
            examples: ['Android'],
          })
          .exactOptional(),
        'chargebee-request-origin-user': z
          .email()
          .meta({
            description:
              'The email address of your customer/user. Use this when the email address has only ASCII characters.',
            examples: ['user@example.com'],
          })
          .exactOptional(),
        'chargebee-request-origin-user-encoded': z
          .email()
          .meta({
            description:
              'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
            examples: ['dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t'],
          })
          .exactOptional(),
        'chargebee-request-origin-ip': z
          .string()
          .regex(
            /^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\-]*[a-fA-F0-9])\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$/,
          )
          .meta({
            description: 'The IP address of the customer where the request originated',
            examples: ['192.168.1.2'],
          })
          .exactOptional(),
        'chargebee-event-actions': z
          .literal('all-disabled')
          .meta({ description: 'skip all actions to be done on the events' })
          .exactOptional(),
        'chargebee-event-email': z
          .literal('all-disabled')
          .meta({ description: 'skip only emails' })
          .exactOptional(),
        'chargebee-event-webhook': z
          .literal('all-disabled')
          .meta({ description: ' skip only webhooks' })
          .exactOptional(),
        'chargebee-business-entity-id': z
          .string()
          .max(50)
          .meta({
            description:
              'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
          })
          .exactOptional(),
      }),
    ),
    validator(
      'form',
      z
        .object({
          disposition_type: z
            .enum(['attachment', 'inline'])
            .default('attachment')
            .meta({
              description:
                'Determines the pdf should be rendered as inline or attachment in the browser.\n\n* attachment - PDF is rendered as attachment in the browser\n* inline - PDF is rendered as inline in the browser\n',
              examples: [null],
              deprecated: false,
            })
            .exactOptional(),
          invoice: z
            .object({
              id: z
                .string()
                .max(50)
                .meta({
                  description:
                    'The invoice number. Acts as a identifier for invoice and typically generated sequentially.\n',
                  examples: [null],
                  deprecated: false,
                }),
            })
            .meta({ description: 'Parameters for invoice\n', examples: [null], deprecated: false })
            .exactOptional(),
          group_by: z
            .object({
              feature_id: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(
                    z
                      .string()
                      .max(100)
                      .meta({ examples: [null], deprecated: false }),
                  ),
                )
                .meta({
                  description:
                    'The unique identifier of the metered feature whose usage is grouped in the PDF.  \n**Constraints**\n\n* The identifier must belong to a metered feature billed on the invoice.\n* Each entry must have a corresponding `group_by[attributes]` entry at the same position.\n* The same metered feature cannot be listed twice.\n',
                  examples: [null],
                })
                .exactOptional(),
              attributes: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(
                    z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.any().meta({ examples: [null] })),
                      )
                      .meta({ examples: [null], deprecated: false }),
                  ),
                )
                .meta({
                  description:
                    "A JSON array of group-by attribute names used to group the metered feature at the corresponding position in `group_by[feature_id]`. The order of the names determines their display order in the PDF.\n\nWhen `group_by[window_size]` is `day` or omitted, each distinct set of selected group-by attribute values forms a separate usage section in the PDF. When it is `none`, the PDF shows a single table with one column for each group-by attribute and one row for each distinct set of values.  \n**Prerequisites**\n\n* Usage-Based Billing is enabled for the site.\n* The metered feature's `query` includes a `GROUP BY` clause.  \n**Constraints**\n\n* The array must contain at least one group-by attribute name.\n* Each name is case-sensitive and must match a value in the metered feature's `group_by` attribute.\n* Exact duplicate names are not allowed. Names are case-sensitive, so `region, region` is invalid, while `region, Region` identifies two different attributes.\n* You can specify up to 5 group-by attributes per metered feature.\n",
                  examples: [null],
                })
                .exactOptional(),
              window_size: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(
                    z
                      .enum(['day', 'none'])
                      .meta({
                        description:
                          "Specifies the aggregation window for the metered feature at the corresponding position in `group_by[feature_id]`.  \n**Prerequisites**\n\n* Usage-Based Billing is enabled for the site.  \n**Constraints**\n\n* Each entry must have corresponding `group_by[feature_id]` and `group_by[attributes]` entries at the same position.  \n**Default value**\n\n* `day`\n\n* day - Aggregates the metered feature's usage into calendar-day windows in UTC. Each row in the PDF displays its date.\n* none - Aggregates the metered feature's usage once for the full invoice period. Instead of a date column, the PDF shows one column for each group-by attribute and one row for each distinct set of attribute values.\n",
                        examples: [null],
                        deprecated: false,
                      }),
                  ),
                )
                .meta({ examples: [null] })
                .exactOptional(),
            })
            .meta({ examples: [null], deprecated: false })
            .exactOptional(),
        })
        .meta({ examples: [null] }),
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
                z
                  .object({
                    list: z
                      .array(
                        z
                          .object({
                            usage: UsageSchema.meta({
                              description: 'Resource object representing usage',
                            }),
                          })
                          .meta({ examples: [null] }),
                      )
                      .meta({ examples: [null] }),
                    next_offset: z
                      .string()
                      .max(1000)
                      .meta({
                        description:
                          'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
                        examples: [null],
                      })
                      .exactOptional(),
                  })
                  .meta({ examples: [null] }),
              ),
            },
          },
        },
        '400': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(_400Schema) } },
        },
        '401': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(_401Schema) } },
        },
        '403': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(_403Schema) } },
        },
        '404': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(_404Schema) } },
        },
        '405': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(_405Schema) } },
        },
        '409': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(_409Schema) } },
        },
        '422': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(_422Schema) } },
        },
        '429': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(_429Schema) } },
        },
        '500': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(_500Schema) } },
        },
        '503': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(_503Schema) } },
        },
      },
      deprecated: false,
      security: [{ BasicAuth: [] }],
    }),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(10)
          .meta({ examples: [null] })
          .exactOptional(),
        offset: z
          .string()
          .max(1000)
          .meta({ examples: [null] })
          .exactOptional(),
        id: z
          .object({
            is: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            is_not: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            starts_with: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: ['usage_lsfja24411'], deprecated: false })
          .exactOptional(),
        subscription_id: z
          .object({
            is: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            is_not: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            starts_with: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: ['active2'], deprecated: false })
          .exactOptional(),
        usage_date: z
          .object({
            after: z
              .string()
              .regex(/^\d{10}$/)
              .meta({ examples: [null] })
              .exactOptional(),
            before: z
              .string()
              .regex(/^\d{10}$/)
              .meta({ examples: [null] })
              .exactOptional(),
            on: z
              .string()
              .regex(/^\d{10}$/)
              .meta({ examples: [null] })
              .exactOptional(),
            between: z
              .string()
              .regex(/^\[\d{10},\d{10}\]$/)
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: ['1601220958'], deprecated: false })
          .exactOptional(),
        updated_at: z
          .object({
            after: z
              .string()
              .regex(/^\d{10}$/)
              .meta({ examples: [null] })
              .exactOptional(),
            before: z
              .string()
              .regex(/^\d{10}$/)
              .meta({ examples: [null] })
              .exactOptional(),
            on: z
              .string()
              .regex(/^\d{10}$/)
              .meta({ examples: [null] })
              .exactOptional(),
            between: z
              .string()
              .regex(/^\[\d{10},\d{10}\]$/)
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: ['1601220958'], deprecated: false })
          .exactOptional(),
        item_price_id: z
          .object({
            is: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            is_not: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            starts_with: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: ['sprout'], deprecated: false })
          .exactOptional(),
        invoice_id: z
          .object({
            is: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            is_not: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            starts_with: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            is_present: z
              .enum(['true', 'false'])
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: [null], deprecated: false })
          .exactOptional(),
        source: z
          .object({
            is: z
              .enum(['admin_console', 'api', 'bulk_operation'])
              .meta({
                description:
                  '* `admin_console` - Operation made through the Chargebee admin UI\n* `api` - Operation made through the API\n* `bulk_operation` - Operation that are triggerd through bulk operation.',
                examples: [null],
              })
              .exactOptional(),
            is_not: z
              .enum(['admin_console', 'api', 'bulk_operation'])
              .meta({
                description:
                  '* `admin_console` - Operation made through the Chargebee admin UI\n* `api` - Operation made through the API\n* `bulk_operation` - Operation that are triggerd through bulk operation.',
                examples: [null],
              })
              .exactOptional(),
            in: z
              .enum(['admin_console', 'api', 'bulk_operation'])
              .meta({
                description:
                  '* `admin_console` - Operation made through the Chargebee admin UI\n* `api` - Operation made through the API\n* `bulk_operation` - Operation that are triggerd through bulk operation.',
                examples: [null],
              })
              .exactOptional(),
            not_in: z
              .enum(['admin_console', 'api', 'bulk_operation'])
              .meta({
                description:
                  '* `admin_console` - Operation made through the Chargebee admin UI\n* `api` - Operation made through the API\n* `bulk_operation` - Operation that are triggerd through bulk operation.',
                examples: [null],
              })
              .exactOptional(),
          })
          .meta({ examples: ['api'], deprecated: false })
          .exactOptional(),
        sort_by: z
          .looseObject({
            asc: z
              .enum(['usage_date', 'updated_at'])
              .meta({ examples: [null] })
              .exactOptional(),
            desc: z
              .enum(['usage_date', 'updated_at'])
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'chargebee-request-origin-device': z
          .string()
          .meta({
            description: 'The device from which the customer has made the request',
            examples: ['Android'],
          })
          .exactOptional(),
        'chargebee-request-origin-user': z
          .email()
          .meta({
            description:
              'The email address of your customer/user. Use this when the email address has only ASCII characters.',
            examples: ['user@example.com'],
          })
          .exactOptional(),
        'chargebee-request-origin-user-encoded': z
          .email()
          .meta({
            description:
              'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
            examples: ['dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t'],
          })
          .exactOptional(),
        'chargebee-request-origin-ip': z
          .string()
          .regex(
            /^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\-]*[a-fA-F0-9])\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$/,
          )
          .meta({
            description: 'The IP address of the customer where the request originated',
            examples: ['192.168.1.2'],
          })
          .exactOptional(),
        'chargebee-business-entity-id': z
          .string()
          .max(50)
          .meta({
            description:
              'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
