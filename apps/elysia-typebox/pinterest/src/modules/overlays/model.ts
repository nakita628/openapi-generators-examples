import { t, type UnwrapSchema } from 'elysia'
import { OverlaySchema } from '../../components/schemas'

export const OverlaysModel = {
  overlaysListQuery: t.Object({
    bookmark: t.Optional(t.String()),
    page_size: t.Optional(t.Integer({ minimum: 1, maximum: 250, default: 25 })),
  }),
  overlaysListResponse200: t.Object({
    bookmark: t.Optional(t.Union([t.String(), t.Null()])),
    items: t.Array(OverlaySchema),
  }),
  overlaysReadParams: t.Object({ id: t.String({ pattern: '^\\d+$' }) }),
  overlaysDeleteParams: t.Object({ id: t.String({ pattern: '^\\d+$' }) }),
  overlaysUpdateParams: t.Object({ id: t.String({ pattern: '^\\d+$' }) }),
} as const

export type OverlaysModel = {
  [k in keyof typeof OverlaysModel]: UnwrapSchema<(typeof OverlaysModel)[k]>
}
