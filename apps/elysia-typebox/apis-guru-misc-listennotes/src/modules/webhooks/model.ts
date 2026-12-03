import { t, type UnwrapSchema } from 'elysia'
import { RssFieldSchema } from '../../components/schemas'

export const WebhooksModel = {
  postWebhooksPodcastsSubmitRejectedBody: t.Object({
    podcast: t.Optional(t.Object({ rss: t.Optional(RssFieldSchema) })),
  }),
} as const

export type WebhooksModel = {
  [k in keyof typeof WebhooksModel]: UnwrapSchema<(typeof WebhooksModel)[k]>
}
