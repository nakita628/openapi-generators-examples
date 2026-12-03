import { t, type UnwrapSchema } from 'elysia'

export const WebhooksModel = {
  putWebhooksFirehoseBody: t.Object({
    secret: t.Optional(
      t.String({
        example: '0Kvs1tAUQ69FOMBiWlt5XJSrruXMhWDiVbyrWaNm',
        description: 'A cryptographically secure secret, generated and provided by your client',
      }),
    ),
    url: t.Optional(
      t.String({
        example: 'https://brainpower.co/enode-webhooks/firehose',
        description:
          'The HTTPS url to which Enode should POST the event payload when a watched property changes',
      }),
    ),
  }),
  postWebhooksFirehoseTestResponsedefault: t.String(),
} as const

export type WebhooksModel = {
  [k in keyof typeof WebhooksModel]: UnwrapSchema<(typeof WebhooksModel)[k]>
}
