import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DataAttributeSchema } from '../components'

const t = initTRPC.create()

export const dataAttributesInfoRouter = t.router({
  postDataAttributesInfo: t.procedure
    .input(type({ id: type('string.uuid').describe('Unique identifier for the data attribute.') }))
    .output(type({ 'data?': DataAttributeSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
