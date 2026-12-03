import { t, type UnwrapSchema } from 'elysia'
import { PinSchema, PolicySchema } from '../../components/schemas'

export const PinsUpdateModel = {
  pinsUpdateBody: t.Object({
    id: t.String({ format: 'uuid', description: 'Unique identifier for the pin.' }),
    index: t.String({ description: 'The fractional index to move the pin to.' }),
  }),
  pinsUpdateResponse200: t.Object({
    data: t.Optional(PinSchema),
    policies: t.Optional(t.Array(PolicySchema)),
  }),
  pinsUpdateResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type PinsUpdateModel = {
  [k in keyof typeof PinsUpdateModel]: UnwrapSchema<(typeof PinsUpdateModel)[k]>
}
