import { t, type UnwrapSchema } from 'elysia'

export const V3Model = {
  postV3TemplatesHeaders: t.Object({
    'idempotency-key': t.Optional(
      t.String({ pattern: '^[a-z0-9-]+$', minLength: 1, maxLength: 255 }),
    ),
  }),
} as const

export type V3Model = { [k in keyof typeof V3Model]: UnwrapSchema<(typeof V3Model)[k]> }
