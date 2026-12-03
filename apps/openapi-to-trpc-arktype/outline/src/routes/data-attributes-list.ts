import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DataAttributeSchema, PaginationSchema, SortingSchema } from '../components'

const t = initTRPC.create()

export const dataAttributesListRouter = t.router({
  postDataAttributesList: t.procedure
    .input(type(PaginationSchema).and(SortingSchema))
    .output(type({ 'data?': type(DataAttributeSchema).array(), 'pagination?': PaginationSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
