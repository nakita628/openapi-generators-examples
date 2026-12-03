import { Hono } from 'hono'
import { postNativeTriggersServiceNameWWorkspaceIdWebhookInternalIdHandler } from '../routes'

export const nativeTriggersHandler = new Hono().post(
  '/native_triggers/:service_name/w/:workspace_id/webhook/:internal_id',
  postNativeTriggersServiceNameWWorkspaceIdWebhookInternalIdHandler(
    async (c, { param, json }) => { throw new Error('Not implemented') },
  ),
)
