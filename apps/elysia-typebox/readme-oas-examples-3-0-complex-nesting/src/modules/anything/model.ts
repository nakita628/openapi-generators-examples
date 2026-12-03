import { t, type UnwrapSchema } from 'elysia'
import { FlatObjectSchema, ObjectOfEverythingSchema } from '../../components/schemas'

export const AnythingModel = {
  putAnythingTopLevelArrayBody: t.Array(ObjectOfEverythingSchema),
  putAnythingTopLevelArrayResponse200: t.Array(ObjectOfEverythingSchema),
  postAnythingTopLevelObjectSimpleBody: t.Object({
    nestedObject_1: t.Optional(FlatObjectSchema),
    nestedObject_2: t.Optional(FlatObjectSchema),
    nestedObject_3: t.Optional(FlatObjectSchema),
  }),
  postAnythingTopLevelObjectSimpleResponse200: t.Object({
    nestedObject: t.Optional(FlatObjectSchema),
  }),
} as const

export type AnythingModel = {
  [k in keyof typeof AnythingModel]: UnwrapSchema<(typeof AnythingModel)[k]>
}
