import { Elysia, t } from 'elysia'
import { WebhookInstanceSchema } from '../../components/schemas'
import { WebhookInstancesModel } from './model'

export const webhookInstances = new Elysia()
  .model({ WebhookInstance: WebhookInstanceSchema })
  .get('/webhook_instances', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'WebhookInstance',
      204: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['WebhookInstances'],
      summary: 'GET a WebhookInstance',
      description:
        'GET a WebhookInstance from the queue. After processing it successfully, DELETE it and GET the next one. When a 204 is received, the queue is empty and the polling process can sleep for a while.',
      operationId: 'get_webhook_instances',
    },
  })
  .delete('/webhook_instances/:guid', ({ params }) => { throw new Error('Not implemented') }, {
    params: WebhookInstancesModel.delete_webhook_instanceParams,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['WebhookInstances'],
      summary: 'DELETE a WebhookInstance',
      description: 'DELETE a specific WebhookInstance',
      operationId: 'delete_webhook_instance',
    },
  })
