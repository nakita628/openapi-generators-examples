import { t, type UnwrapSchema } from 'elysia'

export const WebhooksModel = {
  getByWorkspace_slugWebhooksParams: t.Object({ workspace_slug: t.String() }),
  postByWorkspace_slugWebhooksParams: t.Object({ workspace_slug: t.String() }),
  getByWorkspace_slugWebhooksByIdParams: t.Object({ workspace_slug: t.String(), id: t.String() }),
  putByWorkspace_slugWebhooksByIdParams: t.Object({ workspace_slug: t.String(), id: t.String() }),
  deleteByWorkspace_slugWebhooksByIdParams: t.Object({
    workspace_slug: t.String(),
    id: t.String(),
  }),
} as const

export type WebhooksModel = {
  [k in keyof typeof WebhooksModel]: UnwrapSchema<(typeof WebhooksModel)[k]>
}
