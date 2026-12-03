import { t, type UnwrapSchema } from 'elysia'

export const WebhooksModel = {
  webhooksDefaultSecretGetResponse200: t.Object({
    key: t.Optional(t.String({ description: 'The signing secret.' })),
  }),
} as const

export type WebhooksModel = {
  [k in keyof typeof WebhooksModel]: UnwrapSchema<(typeof WebhooksModel)[k]>
}
