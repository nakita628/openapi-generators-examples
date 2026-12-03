import { t, type UnwrapSchema } from 'elysia'

export const ValidateEntityModel = {
  ValidateEntityBody: t.Object({ location: t.String(), entity: t.Record(t.String(), t.Unknown()) }),
  ValidateEntityResponse400: t.Object({
    errors: t.Array(
      t.Object({ name: t.String(), message: t.String() }, { additionalProperties: t.Unknown() }),
    ),
  }),
} as const

export type ValidateEntityModel = {
  [k in keyof typeof ValidateEntityModel]: UnwrapSchema<(typeof ValidateEntityModel)[k]>
}
