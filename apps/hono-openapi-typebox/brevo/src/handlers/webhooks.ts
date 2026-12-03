import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  GetWebhookSchema,
  ErrorModelResponse,
  CreateModelResponse,
  CreatedProcessIdResponse,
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

export const webhooksHandler = new Hono()
  .get(
    '/webhooks',
    describeRoute({
      summary: 'Get all webhooks',
      operationId: 'getWebhooks',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    webhooks: [
                      {
                        auth: { token: 'test-auth-token1234', type: 'bearer' },
                        batched: true,
                        createdAt: '2016-07-18T12:30:09Z',
                        description: 'Webhook triggered on campaign openings',
                        events: ['opened'],
                        headers: [{ key: 'cf-secret', value: 'test-header-value' }],
                        id: 9864,
                        modifiedAt: '2016-07-18T16:00:50Z',
                        type: 'transactional',
                        url: 'https://example.domain.com/webhook/events/kzfxxxxxxxx0uyo1',
                      },
                      {
                        createdAt: '2017-02-20T14:30:00Z',
                        description: 'Webhook triggered on campaign hard bounces',
                        events: ['hardBounce'],
                        id: 22770,
                        modifiedAt: '2017-02-20T19:00:00Z',
                        type: 'marketing',
                        url: 'http://exmaple.domain.com/15kxxxxxn1',
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(Type.Object({ webhooks: Type.Array(GetWebhookSchema) })),
              ),
            },
          },
          description: 'Webhooks informations',
        },
        '400': ErrorModelResponse,
      },
      description:
        'Retrieves all webhooks from your Brevo account with filtering and sorting options.\n\nUse this to:\n- Monitor webhook configurations and event handling\n- List webhooks by type (transactional, marketing, inbound)\n- Review webhook endpoints and authentication\n- Track webhook creation and modification history\n- Audit webhook event subscriptions\n\nKey information returned:\n- Complete webhook details and configuration\n- Event types and channel subscriptions\n- Authentication and security settings\n- Webhook URLs and custom headers\n- Creation and modification timestamps',
      tags: ['Webhooks'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          type: Type.Optional(
            Type.Union(
              [Type.Literal('marketing'), Type.Literal('transactional'), Type.Literal('inbound')],
              { default: 'transactional' },
            ),
          ),
          sort: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], { default: 'desc' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks',
    describeRoute({
      summary: 'Create a webhook',
      operationId: 'createWebhook',
      responses: { '201': CreateModelResponse, '400': ErrorModelResponse },
      description:
        'Creates a new webhook to receive real-time notifications for specified events.\n\nUse this to:\n- Set up event notifications for transactional or marketing emails\n- Configure webhook endpoints for campaign tracking\n- Enable real-time monitoring of email delivery status\n- Subscribe to contact list changes and updates\n- Implement custom event handling and automation\n\nKey information returned:\n- Created webhook ID and configuration\n- Success confirmation and setup details',
      tags: ['Webhooks'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          auth: Type.Optional(
            Type.Object(
              {
                token: Type.Optional(
                  Type.String({
                    description: 'Webhook authentication token',
                    examples: ['test-auth-token1234'],
                  }),
                ),
                type: Type.Optional(
                  Type.String({ description: 'Type of authentication', examples: ['bearer'] }),
                ),
              },
              { description: 'Add authentication on webhook url' },
            ),
          ),
          batched: Type.Optional(
            Type.Boolean({ description: 'To send batched webhooks', examples: [true] }),
          ),
          channel: Type.Optional(
            Type.Union([Type.Literal('email'), Type.Literal('sms')], {
              description: 'Channel of the webhook',
              examples: ['email'],
              default: 'email',
            }),
          ),
          description: Type.Optional(
            Type.String({
              description: 'Description of the webhook',
              examples: ['Webhook triggered on unsubscription'],
            }),
          ),
          domain: Type.Optional(
            Type.String({
              description: 'Inbound domain of webhook, required in case of event type\n`inbound`',
              examples: ['example.com'],
            }),
          ),
          events: Type.Optional(
            Type.Array(
              Type.Union(
                [
                  Type.Literal('sent'),
                  Type.Literal('hardBounce'),
                  Type.Literal('softBounce'),
                  Type.Literal('blocked'),
                  Type.Literal('spam'),
                  Type.Literal('delivered'),
                  Type.Literal('request'),
                  Type.Literal('click'),
                  Type.Literal('invalid'),
                  Type.Literal('deferred'),
                  Type.Literal('opened'),
                  Type.Literal('uniqueOpened'),
                  Type.Literal('unsubscribed'),
                  Type.Literal('listAddition'),
                  Type.Literal('contactUpdated'),
                  Type.Literal('contactDeleted'),
                  Type.Literal('inboundEmailProcessed'),
                  Type.Literal('reply'),
                ],
                { examples: ['unsubscribed'] },
              ),
              {
                description:
                  'Events triggering the webhook. Required for transactional and\nmarketing types, optional for inbound type (defaults to\n`inboundEmailProcessed`). Possible values for **Transactional**\ntype webhook: `sent` OR `request`, `delivered`, `hardBounce`,\n`softBounce`, `blocked`, `spam`, `invalid`, `deferred`, `click`,\n`opened`, `uniqueOpened` and `unsubscribed`. Possible values for\n**Marketing** type webhook: `spam`, `opened`, `click`,\n`hardBounce`, `softBounce`, `unsubscribed`, `listAddition`,\n`delivered`, `contactUpdated` & `contactDeleted`. Possible values\nfor **Inbound** type webhook: `inboundEmailProcessed`.',
              },
            ),
          ),
          headers: Type.Optional(
            Type.Array(
              Type.Object({
                key: Type.Optional(
                  Type.String({ description: 'Header key name', examples: ['cf-secret'] }),
                ),
                value: Type.Optional(
                  Type.String({ description: 'Header value', examples: ['test-header-value'] }),
                ),
              }),
              { description: 'Custom headers to be send with webhooks' },
            ),
          ),
          type: Type.Optional(
            Type.Union(
              [Type.Literal('transactional'), Type.Literal('marketing'), Type.Literal('inbound')],
              {
                description: 'Type of the webhook',
                examples: ['marketing'],
                default: 'transactional',
              },
            ),
          ),
          url: Type.String({
            description: 'URL of the webhook',
            examples: ['http://requestb.in/173lyyx1'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks/export',
    describeRoute({
      description:
        '<Note>This is an enterprise feature.\n\nTo have it activated please send us a request and we will activate it for your account.</Note>\n\nExports webhook event history to CSV format for analysis and reporting.\n\nUse this to:\n- Generate comprehensive webhook event reports\n- Analyze webhook delivery patterns and success rates\n- Export event data for external analysis tools\n- Create historical reports for compliance and auditing\n- Track webhook performance and reliability metrics\n\nKey information returned:\n- Process ID for tracking export completion\n- CSV file will be delivered to specified webhook URL',
      summary: 'Export webhook event history as CSV file',
      operationId: 'exportWebhooksHistory',
      responses: { '202': CreatedProcessIdResponse, '400': ErrorModelResponse },
      tags: ['Webhooks'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Union([
          Type.Object({
            days: Type.Optional(
              Type.Integer({
                description:
                  "Number of days in the past including today (positive\ninteger). _Not compatible with 'startDate' and 'endDate'_",
                examples: [7],
              }),
            ),
            email: Type.Optional(
              Type.String({
                description: 'Filter the history for a specific email',
                examples: ['example@brevo.com'],
              }),
            ),
            endDate: Type.Optional(
              Type.String({
                description:
                  'Mandatory if startDate is used. Ending date of the report\n(YYYY-MM-DD). Must be greater than equal to startDate',
                examples: ['2023-02-17'],
              }),
            ),
            event: Type.Union(
              [
                Type.Literal('invalid_parameter'),
                Type.Literal('missing_parameter'),
                Type.Literal('hardBounce'),
                Type.Literal('softBounce'),
                Type.Literal('delivered'),
                Type.Literal('spam'),
                Type.Literal('request'),
                Type.Literal('opened'),
                Type.Literal('click'),
                Type.Literal('invalid'),
                Type.Literal('deferred'),
                Type.Literal('blocked'),
                Type.Literal('unsubscribed'),
                Type.Literal('error'),
                Type.Literal('uniqueOpened'),
                Type.Literal('loadedByProxy'),
                Type.Literal('allEvents'),
              ],
              {
                description: 'Filter the history for a specific event type',
                examples: ['request'],
              },
            ),
            messageId: Type.Optional(
              Type.String({
                description:
                  'Filter the history for a specific message id. Applicable\nonly for transactional webhooks.',
                examples: ['<23befbae-1505-47a8-bd27-e30ef739f32c@fr.sib>'],
              }),
            ),
            notifyURL: Type.String({
              description: 'Webhook URL to receive CSV file link',
              examples: ['https://brevo.com'],
            }),
            sort: Type.Optional(
              Type.String({
                description: 'Sorting order of records (asc or desc)',
                examples: ['desc'],
              }),
            ),
            startDate: Type.Optional(
              Type.String({
                description:
                  'Mandatory if endDate is used. Starting date of the history\n(YYYY-MM-DD). Must be lower than equal to endDate',
                examples: ['2023-02-13'],
              }),
            ),
            type: Type.Union([Type.Literal('transactional'), Type.Literal('marketing')], {
              description: 'Filter the history based on webhook type',
              examples: ['transactional'],
            }),
            webhookId: Type.Optional(
              Type.Integer({
                description: 'Filter the history for a specific webhook id',
                examples: [2345],
              }),
            ),
          }),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhooks/:webhookId',
    describeRoute({
      summary: 'Get a webhook details',
      operationId: 'getWebhook',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    auth: { token: 'test-auth-token1234', type: 'bearer' },
                    batched: true,
                    createdAt: '2016-06-07T09:10:10Z',
                    description: 'Webhook triggered on campaign openings and addition of lists',
                    events: ['listAddition', 'opened'],
                    headers: [{ key: 'cf-secret', value: 'test-header-value' }],
                    id: 7287,
                    modifiedAt: '2016-06-08T11:30:00Z',
                    type: 'marketing',
                    url: 'http://example.domain.com/1brxxxxxx5p1',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(GetWebhookSchema)),
            },
          },
          description: 'Webhook informations',
        },
        '400': ErrorModelResponse,
        '404': ErrorModelResponse,
      },
      description:
        'Retrieves detailed information about a specific webhook configuration.\n\nUse this to:\n- Get complete webhook configuration and settings\n- Check webhook event subscriptions and triggers\n- Review authentication and security settings\n- Verify webhook URL and custom headers\n- Access webhook creation and modification history\n\nKey information returned:\n- Complete webhook details and configuration\n- Event types and channel subscriptions\n- Authentication credentials and methods\n- Custom headers and request settings\n- Webhook status and activity information',
      tags: ['Webhooks'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          webhookId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/webhooks/:webhookId',
    describeRoute({
      summary: 'Update a webhook',
      operationId: 'updateWebhook',
      responses: {
        '204': { content: {}, description: 'Webhook updated' },
        '400': ErrorModelResponse,
        '404': ErrorModelResponse,
      },
      description:
        'Updates an existing webhook configuration and event subscriptions.\n\nUse this to:\n- Modify webhook event subscriptions and triggers\n- Update webhook URL and endpoint configuration\n- Change authentication settings and credentials\n- Adjust custom headers and request parameters\n- Enable or disable specific webhook events\n\nKey information returned:\n- Success confirmation of webhook updates',
      tags: ['Webhooks'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          webhookId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          auth: Type.Optional(
            Type.Object(
              {
                token: Type.Optional(
                  Type.String({
                    description: 'Webhook authentication token',
                    examples: ['test-auth-token1234'],
                  }),
                ),
                type: Type.Optional(
                  Type.String({ description: 'Type of authentication', examples: ['bearer'] }),
                ),
              },
              { description: 'Add authentication on webhook url' },
            ),
          ),
          batched: Type.Optional(
            Type.Boolean({ description: 'To send batched webhooks', examples: [true] }),
          ),
          description: Type.Optional(
            Type.String({
              description: 'Description of the webhook',
              examples: ['Webhook triggered on contact hardbounce'],
            }),
          ),
          domain: Type.Optional(
            Type.String({
              description: 'Inbound domain of webhook, used in case of event type `inbound`',
              examples: ['example.com'],
            }),
          ),
          events: Type.Optional(
            Type.Array(
              Type.Union(
                [
                  Type.Literal('sent'),
                  Type.Literal('hardBounce'),
                  Type.Literal('softBounce'),
                  Type.Literal('blocked'),
                  Type.Literal('spam'),
                  Type.Literal('delivered'),
                  Type.Literal('request'),
                  Type.Literal('click'),
                  Type.Literal('invalid'),
                  Type.Literal('deferred'),
                  Type.Literal('opened'),
                  Type.Literal('uniqueOpened'),
                  Type.Literal('unsubscribed'),
                  Type.Literal('listAddition'),
                  Type.Literal('contactUpdated'),
                  Type.Literal('contactDeleted'),
                  Type.Literal('inboundEmailProcessed'),
                  Type.Literal('reply'),
                ],
                { examples: ['hardBounce'] },
              ),
              {
                description:
                  '- Events triggering the webhook. Possible values for\n**Transactional** type webhook: #### `sent` OR `request`,\n`delivered`, `hardBounce`, `softBounce`, `blocked`, `spam`,\n`invalid`, `deferred`, `click`, `opened`, `uniqueOpened` and\n`unsubscribed` - Possible values for **Marketing** type webhook:\n#### `spam`, `opened`, `click`, `hardBounce`, `softBounce`,\n`unsubscribed`, `listAddition` & `delivered` - Possible values\nfor **Inbound** type webhook: #### `inboundEmailProcessed`\n#### `reply`',
              },
            ),
          ),
          headers: Type.Optional(
            Type.Array(
              Type.Object({
                key: Type.Optional(
                  Type.String({ description: 'Header key name', examples: ['cf-secret'] }),
                ),
                value: Type.Optional(
                  Type.String({ description: 'Header value', examples: ['test-header-value'] }),
                ),
              }),
              { description: 'Custom headers to be send with webhooks' },
            ),
          ),
          url: Type.Optional(
            Type.String({
              description: 'URL of the webhook',
              examples: ['http://requestb.in/173lyyx1'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/webhooks/:webhookId',
    describeRoute({
      summary: 'Delete a webhook',
      operationId: 'deleteWebhook',
      responses: {
        '204': { content: {}, description: 'Webhook deleted' },
        '400': ErrorModelResponse,
        '404': ErrorModelResponse,
      },
      description:
        'Permanently deletes a webhook and stops all event notifications.\n\nUse this to:\n- Remove unused or obsolete webhook configurations\n- Clean up webhook endpoints and subscriptions\n- Stop event notifications to specific URLs\n- Maintain organized webhook management\n\nKey information returned:\n- Success confirmation of webhook deletion',
      tags: ['Webhooks'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          webhookId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
