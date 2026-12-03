import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  SchoolAdminResponseSchema,
  SchoolAdminsResponseSchema,
  SchoolsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const schoolAdminsRouter = t.router({
  getSchoolAdmins: t.procedure
    .input(
      type({
        'limit?': 'number.integer',
        'starting_after?': 'string',
        'ending_before?': 'string',
        'where?': 'string',
      }),
    )
    .output(SchoolAdminsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchoolAdminsId: t.procedure
    .input(type({ id: 'string', 'include?': 'string' }))
    .output(SchoolAdminResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSchoolAdminsIdSchools: t.procedure
    .input(
      type({
        id: 'string',
        'limit?': 'number.integer',
        'starting_after?': 'string',
        'ending_before?': 'string',
      }),
    )
    .output(SchoolsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
