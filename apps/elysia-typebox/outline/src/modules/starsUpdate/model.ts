import { t, type UnwrapSchema } from 'elysia'
import { PolicySchema, StarSchema } from '../../components/schemas'

export const StarsUpdateModel = {
  starsUpdateBody: t.Object({ id: t.String({ format: 'uuid' }), index: t.String() }),
  starsUpdateResponse200: t.Object({
    data: t.Optional(StarSchema),
    policies: t.Optional(t.Array(PolicySchema)),
  }),
  starsUpdateResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type StarsUpdateModel = {
  [k in keyof typeof StarsUpdateModel]: UnwrapSchema<(typeof StarsUpdateModel)[k]>
}
