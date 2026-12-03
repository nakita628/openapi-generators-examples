import { Hono } from 'hono'
import { getWebhookInstancesIndexHandler, deleteWebhookInstancesGuidHandler } from '../routes'

export const webhookInstancesHandler = new Hono()
  .get(
    '/webhook_instances/',
    getWebhookInstancesIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/webhook_instances/:guid',
    deleteWebhookInstancesGuidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
