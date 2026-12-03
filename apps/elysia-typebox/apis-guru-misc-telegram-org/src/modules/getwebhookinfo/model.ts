import { t, type UnwrapSchema } from 'elysia'
import { WebhookInfoSchema } from '../../components/schemas'

export const GetwebhookinfoModel = {
  postGetWebhookInfoResponse200: t.Object({
    ok: t.Boolean({ default: true }),
    result: WebhookInfoSchema,
  }),
} as const

export type GetwebhookinfoModel = {
  [k in keyof typeof GetwebhookinfoModel]: UnwrapSchema<(typeof GetwebhookinfoModel)[k]>
}
