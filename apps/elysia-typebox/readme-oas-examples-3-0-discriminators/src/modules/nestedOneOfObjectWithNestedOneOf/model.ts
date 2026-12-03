import { t, type UnwrapSchema } from 'elysia'
import { CatSchema, DogSchema, Object1Schema, Object2Schema } from '../../components/schemas'

export const NestedOneOfObjectWithNestedOneOfModel = {
  patchNestedOneOfObjectWithNestedOneOfBody: t.Object(
    {
      config: t.Optional(t.Union([Object1Schema, Object2Schema, t.Union([CatSchema, DogSchema])])),
    },
    { additionalProperties: false },
  ),
} as const

export type NestedOneOfObjectWithNestedOneOfModel = {
  [k in keyof typeof NestedOneOfObjectWithNestedOneOfModel]: UnwrapSchema<
    (typeof NestedOneOfObjectWithNestedOneOfModel)[k]
  >
}
