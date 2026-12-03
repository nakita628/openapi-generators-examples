import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { NodeSchema, ObjectSchema, PetSchema } from '../components'

const t = initTRPC.create()

export const anythingRouter = t.router({
  getAnythingArrayOfPrimitives: t.procedure.output(type('string[]')).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAnythingObject: t.procedure
    .input(ObjectSchema)
    .output(ObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnythingMarkdown: t.procedure.output(ObjectSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAnythingArrayOfObjects: t.procedure.output(type(ObjectSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAnythingPolymorphism: t.procedure
    .output(type(type('string').or(PetSchema)).or('string'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnythingRecursive: t.procedure.output(type(NodeSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAnythingReturnsAsJsonButIsActuallyString: t.procedure.output(type('string.uuid')).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
