import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ArrayOfFlatObjectsSchema, FlatObjectSchema, ObjectOfEverythingSchema } from '../components'

const t = initTRPC.create()

export const anythingRouter = t.router({
  putAnythingTopLevelArray: t.procedure
    .input(type(ObjectOfEverythingSchema).array())
    .output(type(ObjectOfEverythingSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnythingTopLevelArray: t.procedure
    .input(ArrayOfFlatObjectsSchema)
    .output(ArrayOfFlatObjectsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnythingTopLevelObjectSimple: t.procedure
    .input(
      type({
        'nestedObject_1?': FlatObjectSchema,
        'nestedObject_2?': FlatObjectSchema,
        'nestedObject_3?': FlatObjectSchema,
      }),
    )
    .output(type({ 'nestedObject?': FlatObjectSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
