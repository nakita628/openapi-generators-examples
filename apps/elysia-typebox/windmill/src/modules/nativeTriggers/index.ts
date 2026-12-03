import { Elysia, t } from 'elysia'
import { NativeTriggersModel } from './model'

export const nativeTriggers = new Elysia().post(
  '/native_triggers/:service_name/w/:workspace_id/webhook/:internal_id',
  ({ params, body }) => { throw new Error('Not implemented') },
  {
    params: NativeTriggersModel.nativeTriggerWebhookParams,
    body: NativeTriggersModel.nativeTriggerWebhookBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['native_trigger'],
      summary: 'receive webhook from external native trigger service',
      operationId: 'nativeTriggerWebhook',
    },
  },
)
