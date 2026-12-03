import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { StaffBaseResponseSchema, StaffFullResponseSchema } from '../components'

const t = initTRPC.create()

export const staffRouter = t.router({
  getStaff: t.procedure
    .input(type({ uid: 'string', 'apiKey?': 'string' }))
    .output(StaffFullResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStaffSearch: t.procedure
    .input(
      type({
        'pageNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'apiKey?': 'string',
      }),
    )
    .output(StaffBaseResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStaffSearch: t.procedure
    .input(
      type({
        'pageNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sort?': 'string',
        'apiKey?': 'string',
      }),
    )
    .output(StaffBaseResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
