import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  GetWebhookSchema,
  ErrorModelResponse,
  CreateModelResponse,
  CreatedProcessIdResponse,
} from '../components'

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
              schema: resolver(type({ webhooks: type(GetWebhookSchema).array() })),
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
      type({ 'type?': "'marketing' | 'transactional' | 'inbound'", 'sort?': "'asc' | 'desc'" }),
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
      type({
        'auth?': type({
          'token?': type('string').describe('Webhook authentication token'),
          'type?': type('string').describe('Type of authentication'),
        }).describe('Add authentication on webhook url'),
        'batched?': type('boolean').describe('To send batched webhooks'),
        'channel?': type("'email' | 'sms'").describe('Channel of the webhook'),
        'description?': type('string').describe('Description of the webhook'),
        'domain?': type('string').describe(
          'Inbound domain of webhook, required in case of event type\n`inbound`',
        ),
        'events?': type(
          type.enumerated(
            'sent',
            'hardBounce',
            'softBounce',
            'blocked',
            'spam',
            'delivered',
            'request',
            'click',
            'invalid',
            'deferred',
            'opened',
            'uniqueOpened',
            'unsubscribed',
            'listAddition',
            'contactUpdated',
            'contactDeleted',
            'inboundEmailProcessed',
            'reply',
          ),
        )
          .array()
          .describe(
            'Events triggering the webhook. Required for transactional and\nmarketing types, optional for inbound type (defaults to\n`inboundEmailProcessed`). Possible values for **Transactional**\ntype webhook: `sent` OR `request`, `delivered`, `hardBounce`,\n`softBounce`, `blocked`, `spam`, `invalid`, `deferred`, `click`,\n`opened`, `uniqueOpened` and `unsubscribed`. Possible values for\n**Marketing** type webhook: `spam`, `opened`, `click`,\n`hardBounce`, `softBounce`, `unsubscribed`, `listAddition`,\n`delivered`, `contactUpdated` & `contactDeleted`. Possible values\nfor **Inbound** type webhook: `inboundEmailProcessed`.',
          ),
        'headers?': type(
          type({
            'key?': type('string').describe('Header key name'),
            'value?': type('string').describe('Header value'),
          }),
        )
          .array()
          .describe('Custom headers to be send with webhooks'),
        'type?': type("'transactional' | 'marketing' | 'inbound'").describe('Type of the webhook'),
        url: type('string.url').describe('URL of the webhook'),
      }),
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
      type({
        'days?': type('number.integer').describe(
          "Number of days in the past including today (positive\ninteger). _Not compatible with 'startDate' and 'endDate'_",
        ),
        'email?': type('string').describe('Filter the history for a specific email'),
        'endDate?': type('string').describe(
          'Mandatory if startDate is used. Ending date of the report\n(YYYY-MM-DD). Must be greater than equal to startDate',
        ),
        event: type
          .enumerated(
            'invalid_parameter',
            'missing_parameter',
            'hardBounce',
            'softBounce',
            'delivered',
            'spam',
            'request',
            'opened',
            'click',
            'invalid',
            'deferred',
            'blocked',
            'unsubscribed',
            'error',
            'uniqueOpened',
            'loadedByProxy',
            'allEvents',
          )
          .describe('Filter the history for a specific event type'),
        'messageId?': type('string').describe(
          'Filter the history for a specific message id. Applicable\nonly for transactional webhooks.',
        ),
        notifyURL: type('string').describe('Webhook URL to receive CSV file link'),
        'sort?': type('string').describe('Sorting order of records (asc or desc)'),
        'startDate?': type('string').describe(
          'Mandatory if endDate is used. Starting date of the history\n(YYYY-MM-DD). Must be lower than equal to endDate',
        ),
        type: type("'transactional' | 'marketing'").describe(
          'Filter the history based on webhook type',
        ),
        'webhookId?': type('number.integer').describe(
          'Filter the history for a specific webhook id',
        ),
      }),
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
              schema: resolver(GetWebhookSchema),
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
      type({
        webhookId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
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
      type({
        webhookId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'json',
      type({
        'auth?': type({
          'token?': type('string').describe('Webhook authentication token'),
          'type?': type('string').describe('Type of authentication'),
        }).describe('Add authentication on webhook url'),
        'batched?': type('boolean').describe('To send batched webhooks'),
        'description?': type('string').describe('Description of the webhook'),
        'domain?': type('string').describe(
          'Inbound domain of webhook, used in case of event type `inbound`',
        ),
        'events?': type(
          type.enumerated(
            'sent',
            'hardBounce',
            'softBounce',
            'blocked',
            'spam',
            'delivered',
            'request',
            'click',
            'invalid',
            'deferred',
            'opened',
            'uniqueOpened',
            'unsubscribed',
            'listAddition',
            'contactUpdated',
            'contactDeleted',
            'inboundEmailProcessed',
            'reply',
          ),
        )
          .array()
          .describe(
            '- Events triggering the webhook. Possible values for\n**Transactional** type webhook: #### `sent` OR `request`,\n`delivered`, `hardBounce`, `softBounce`, `blocked`, `spam`,\n`invalid`, `deferred`, `click`, `opened`, `uniqueOpened` and\n`unsubscribed` - Possible values for **Marketing** type webhook:\n#### `spam`, `opened`, `click`, `hardBounce`, `softBounce`,\n`unsubscribed`, `listAddition` & `delivered` - Possible values\nfor **Inbound** type webhook: #### `inboundEmailProcessed`\n#### `reply`',
          ),
        'headers?': type(
          type({
            'key?': type('string').describe('Header key name'),
            'value?': type('string').describe('Header value'),
          }),
        )
          .array()
          .describe('Custom headers to be send with webhooks'),
        'url?': type('string.url').describe('URL of the webhook'),
      }),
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
      type({
        webhookId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
