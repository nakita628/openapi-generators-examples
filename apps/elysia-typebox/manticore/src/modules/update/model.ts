import { t, type UnwrapSchema } from 'elysia'

export const UpdateModel = {
  partial_replaceParams: t.Object({
    table: t.String(),
    id: t.Integer({ format: 'uint64', maximum: 9007199254740991 }),
  }),
} as const

export type UpdateModel = { [k in keyof typeof UpdateModel]: UnwrapSchema<(typeof UpdateModel)[k]> }
