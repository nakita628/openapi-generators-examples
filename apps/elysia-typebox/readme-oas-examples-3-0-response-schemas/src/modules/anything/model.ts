import { t, type UnwrapSchema } from 'elysia'
import { NodeSchema, ObjectSchema, PetSchema } from '../../components/schemas'

export const AnythingModel = {
  getAnythingArrayOfPrimitivesResponse200: t.Array(t.String()),
  getAnythingArrayOfObjectsResponse200: t.Array(ObjectSchema),
  getAnythingPolymorphismResponse200: t.Union([
    t.String({ title: 'first object' }),
    PetSchema,
    t.String(),
  ]),
  getAnythingRecursiveResponse200: t.Array(NodeSchema),
  getAnythingReturnsAsJsonButIsActuallyStringResponse200: t.String({ format: 'uuid' }),
} as const

export type AnythingModel = {
  [k in keyof typeof AnythingModel]: UnwrapSchema<(typeof AnythingModel)[k]>
}
