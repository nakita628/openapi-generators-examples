import { Elysia, t } from 'elysia'
import { GetWebhookSchema } from '../../components/schemas'
import { WebhooksModel } from './model'

export const webhooks = new Elysia()
  .model({ GetWebhook: GetWebhookSchema })
  .get('/webhooks', ({ query }) => { throw new Error('Not implemented') }, {
    query: WebhooksModel.getWebhooksQuery,
    response: {
      200: WebhooksModel.getWebhooksResponse200,
      400: WebhooksModel.getWebhooksResponse400,
    },
    detail: {
      tags: ['Webhooks'],
      summary: 'Get all webhooks',
      description:
        'Retrieves all webhooks from your Brevo account with filtering and sorting options.\n\nUse this to:\n- Monitor webhook configurations and event handling\n- List webhooks by type (transactional, marketing, inbound)\n- Review webhook endpoints and authentication\n- Track webhook creation and modification history\n- Audit webhook event subscriptions\n\nKey information returned:\n- Complete webhook details and configuration\n- Event types and channel subscriptions\n- Authentication and security settings\n- Webhook URLs and custom headers\n- Creation and modification timestamps',
      operationId: 'getWebhooks',
    },
  })
  .post('/webhooks', ({ body }) => { throw new Error('Not implemented') }, {
    body: WebhooksModel.createWebhookBody,
    response: {
      201: WebhooksModel.createWebhookResponse201,
      400: WebhooksModel.createWebhookResponse400,
    },
    detail: {
      tags: ['Webhooks'],
      summary: 'Create a webhook',
      description:
        'Creates a new webhook to receive real-time notifications for specified events.\n\nUse this to:\n- Set up event notifications for transactional or marketing emails\n- Configure webhook endpoints for campaign tracking\n- Enable real-time monitoring of email delivery status\n- Subscribe to contact list changes and updates\n- Implement custom event handling and automation\n\nKey information returned:\n- Created webhook ID and configuration\n- Success confirmation and setup details',
      operationId: 'createWebhook',
    },
  })
  .post('/webhooks/export', ({ body }) => { throw new Error('Not implemented') }, {
    body: WebhooksModel.exportWebhooksHistoryBody,
    response: {
      202: WebhooksModel.exportWebhooksHistoryResponse202,
      400: WebhooksModel.exportWebhooksHistoryResponse400,
    },
    detail: {
      tags: ['Webhooks'],
      summary: 'Export webhook event history as CSV file',
      description:
        '<Note>This is an enterprise feature.\n\nTo have it activated please send us a request and we will activate it for your account.</Note>\n\nExports webhook event history to CSV format for analysis and reporting.\n\nUse this to:\n- Generate comprehensive webhook event reports\n- Analyze webhook delivery patterns and success rates\n- Export event data for external analysis tools\n- Create historical reports for compliance and auditing\n- Track webhook performance and reliability metrics\n\nKey information returned:\n- Process ID for tracking export completion\n- CSV file will be delivered to specified webhook URL',
      operationId: 'exportWebhooksHistory',
    },
  })
  .get('/webhooks/:webhookId', ({ params }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.getWebhookParams,
    response: {
      200: 'GetWebhook',
      400: WebhooksModel.getWebhookResponse400,
      404: WebhooksModel.getWebhookResponse404,
    },
    detail: {
      tags: ['Webhooks'],
      summary: 'Get a webhook details',
      description:
        'Retrieves detailed information about a specific webhook configuration.\n\nUse this to:\n- Get complete webhook configuration and settings\n- Check webhook event subscriptions and triggers\n- Review authentication and security settings\n- Verify webhook URL and custom headers\n- Access webhook creation and modification history\n\nKey information returned:\n- Complete webhook details and configuration\n- Event types and channel subscriptions\n- Authentication credentials and methods\n- Custom headers and request settings\n- Webhook status and activity information',
      operationId: 'getWebhook',
    },
  })
  .put('/webhooks/:webhookId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.updateWebhookParams,
    body: WebhooksModel.updateWebhookBody,
    response: {
      204: t.Void(),
      400: WebhooksModel.updateWebhookResponse400,
      404: WebhooksModel.updateWebhookResponse404,
    },
    detail: {
      tags: ['Webhooks'],
      summary: 'Update a webhook',
      description:
        'Updates an existing webhook configuration and event subscriptions.\n\nUse this to:\n- Modify webhook event subscriptions and triggers\n- Update webhook URL and endpoint configuration\n- Change authentication settings and credentials\n- Adjust custom headers and request parameters\n- Enable or disable specific webhook events\n\nKey information returned:\n- Success confirmation of webhook updates',
      operationId: 'updateWebhook',
    },
  })
  .delete('/webhooks/:webhookId', ({ params }) => { throw new Error('Not implemented') }, {
    params: WebhooksModel.deleteWebhookParams,
    response: {
      204: t.Void(),
      400: WebhooksModel.deleteWebhookResponse400,
      404: WebhooksModel.deleteWebhookResponse404,
    },
    detail: {
      tags: ['Webhooks'],
      summary: 'Delete a webhook',
      description:
        'Permanently deletes a webhook and stops all event notifications.\n\nUse this to:\n- Remove unused or obsolete webhook configurations\n- Clean up webhook endpoints and subscriptions\n- Stop event notifications to specific URLs\n- Maintain organized webhook management\n\nKey information returned:\n- Success confirmation of webhook deletion',
      operationId: 'deleteWebhook',
    },
  })
