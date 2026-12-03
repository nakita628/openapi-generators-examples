import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { WritePrecisionSchema } from '../components'

const t = initTRPC.create()

export const writeRouter = t.router({
  postWrite: t.procedure
    .input(
      type({
        org: type('string').describe('All points within batch are written to this organization.'),
        'orgID?': 'string',
        bucket: type('string').describe('All points within batch are written to this bucket.'),
        'precision?': WritePrecisionSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
