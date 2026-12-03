import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FileOperationSchema, PaginationSchema, SortingSchema } from '../components'

const t = initTRPC.create()

export const fileOperationsListRouter = t.router({
  postFileOperationsList: t.procedure
    .input(
      type(type(PaginationSchema).and(SortingSchema)).and(
        type({ type: type("'export' | 'import'").describe('The type of fileOperation') }),
      ),
    )
    .output(type({ 'data?': type(FileOperationSchema).array(), 'pagination?': PaginationSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
