import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
} from '../components'

export const batchHandler = new Hono().post(
  '/batch/usage_events',
  describeRoute({
    tags: ['batch'],
    summary: 'Ingest usage events in batch',
    description:
      'This endpoint ingests a batch of usage events into Chargebee.  \n**Note**\n: - You can ingest **500** events in a batch ingestion.  \n**See also**\n\n* [Limits for Usage-based Billing in Chargebee](https://www.chargebee.com/docs/billing/2.0/usage-based-billing/understanding-usages#usage-based-billing-limits)\n',
    operationId: 'ingest_usages_in_batch',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              v.pipe(
                v.object({
                  batch_id: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(36)),
                    v.description(
                      'The unique identifier for the batch of usage events processed.\n',
                    ),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                  failed_events: v.pipe(
                    v.array(v.pipe(v.any(), v.metadata({ examples: [null] }))),
                    v.metadata({ examples: [null], deprecated: false }),
                  ),
                }),
                v.metadata({ examples: [null] }),
              ),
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
    servers: [
      {
        url: '{protocol}://{site}.ingest.{environment}:{port}/api/v2',
        variables: {
          protocol: { default: 'https', enum: ['http', 'https'] },
          site: { default: 'demo' },
          environment: { default: 'chargebee.com', enum: ['chargebee.com'] },
          port: { default: '443', enum: ['443', '8080'] },
        },
      },
      {
        url: '{protocol}://{site}-test.ingest.{environment}:{port}/api/v2',
        variables: {
          protocol: { default: 'https', enum: ['http', 'https'] },
          site: { default: 'demo' },
          environment: { default: 'chargebee.com', enum: ['chargebee.com'] },
          port: { default: '443', enum: ['443', '8080'] },
        },
      },
    ],
  }),
  validator(
    'header',
    v.partial(
      v.object({
        'chargebee-request-origin-device': v.pipe(
          v.string(),
          v.description('The device from which the customer has made the request'),
          v.metadata({ examples: ['Android'] }),
        ),
        'chargebee-request-origin-user': v.pipe(
          v.pipe(v.string(), v.email()),
          v.description(
            'The email address of your customer/user. Use this when the email address has only ASCII characters.',
          ),
          v.metadata({ examples: ['user@example.com'] }),
        ),
        'chargebee-request-origin-user-encoded': v.pipe(
          v.pipe(v.string(), v.email()),
          v.description(
            'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
          ),
          v.metadata({ examples: ['dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t'] }),
        ),
        'chargebee-request-origin-ip': v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\-]*[a-fA-F0-9])\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$/,
            ),
          ),
          v.description('The IP address of the customer where the request originated'),
          v.metadata({ examples: ['192.168.1.2'] }),
        ),
        'chargebee-event-actions': v.pipe(
          v.literal('all-disabled'),
          v.description('skip all actions to be done on the events'),
        ),
        'chargebee-event-email': v.pipe(
          v.literal('all-disabled'),
          v.description('skip only emails'),
        ),
        'chargebee-event-webhook': v.pipe(
          v.literal('all-disabled'),
          v.description(' skip only webhooks'),
        ),
        'chargebee-business-entity-id': v.pipe(
          v.pipe(v.string(), v.maxCodePoints(50)),
          v.description(
            'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
          ),
        ),
      }),
    ),
  ),
  validator(
    'form',
    v.pipe(
      v.partial(
        v.object({
          events: v.pipe(
            v.object({
              deduplication_id: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.pipe(v.string(), v.maxCodePoints(36)),
                      v.metadata({ examples: [null], deprecated: false }),
                    ),
                  ),
                ),
                v.description(
                  "An identifier used by the Chargebee's customer to distinguish between multiple events generated at the same timestamp for a single `subscription_id`.\n\nThe combination of `usage_timestamp`, `subscription_id`, and `deduplication_id` uniquely identifies each event.\n\n**Example** :\nIf 3 events are generated for `subscription_id` = `sub-1` at `2025-04-01T00:00:00.000Z`, each event must have a distinct `deduplication_id`.\n",
                ),
                v.metadata({ examples: [null] }),
              ),
              subscription_id: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.pipe(v.string(), v.maxCodePoints(50)),
                      v.metadata({ examples: [null], deprecated: false }),
                    ),
                  ),
                ),
                v.description(
                  'The unique identifier of a subscription.  \n**Note:**\n\n* If an existing `subscription_id` is provided, usage data is recorded against it.\n* If the subscription does not exist yet in Chargebee, a new `subscription_id` can be used, and the subscription can be imported later, once the usage is successfully recorded.\n* During invoice generation, recorded usage linked to the `subscription_id` will be applied to the invoice.\n',
                ),
                v.metadata({ examples: [null] }),
              ),
              usage_timestamp: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?\d+$/),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                      ),
                      v.metadata({ examples: [null], deprecated: false }),
                    ),
                  ),
                ),
                v.description(
                  'The timestamp indicating when this usage occurred, represented as [Epoch](https://en.wikipedia.org/wiki/Unix_time)\ntime in **milliseconds**\n.\nExample: `1738732394123`\nrepresents the timestamp for February 5, 2025, at 05:13:14.123 UTC.  \n**Note** :\nThe timestamp must be within the last **12 hours**\n.\n',
                ),
                v.metadata({ examples: [null] }),
              ),
              properties: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.pipe(v.any(), v.metadata({ examples: [null], deprecated: false }))),
                ),
                v.description(
                  'A schema-less field that accepts any JSON-formatted data to define the attributes of the ingested event. It is a requirement to structure the data in a flat format wherever possible for better compatibility with downstream processing.\nWe strongly encourage using unique field names-particularly for fields intended for metering purposes. This approach enhances clarity and maintainability in the future.\nFor example, a field named `status`,\n\n* Can represent `string` values such as `accepted` or `processing` in one context.\n\n* In another scenario, it might hold numeric values, such as HTTP response codes like `200`, `300`, or `400`.\n\n**Note**:\n\n* Learn more about [field naming guidelines](/docs/api/usage_files).\n',
                ),
                v.metadata({ examples: [null] }),
              ),
            }),
            v.description('Parameters for batch usage events\n'),
            v.metadata({ examples: [null], deprecated: false }),
          ),
        }),
      ),
      v.metadata({ examples: [null] }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
