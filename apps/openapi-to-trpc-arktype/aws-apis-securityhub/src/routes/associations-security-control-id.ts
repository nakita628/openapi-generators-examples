import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListStandardsControlAssociationsResponseSchema } from '../components'

const t = initTRPC.create()

export const associationsSecurityControlIdRouter = t.router({
  getAssociationsSecurityControlId: t.procedure
    .input(
      type({
        SecurityControlId: type('string').and(/.*\S.*/),
        'NextToken?': 'string',
        'MaxResults?': 'number.integer >= 1 & number.integer <= 100',
      }),
    )
    .output(ListStandardsControlAssociationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
