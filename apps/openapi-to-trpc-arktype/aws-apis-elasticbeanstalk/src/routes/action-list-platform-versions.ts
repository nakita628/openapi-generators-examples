import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PlatformFilterSchema } from '../components'

const t = initTRPC.create()

export const ActionListPlatformVersionsRouter = t.router({
  getActionListPlatformVersions: t.procedure
    .input(
      type({
        'Filters?': type(PlatformFilterSchema).array(),
        'MaxRecords?': 'number.integer >= 1',
        'NextToken?': 'string',
        Action: "'ListPlatformVersions'",
        Version: "'2010-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionListPlatformVersions: t.procedure
    .input(
      type({
        'MaxRecords?': 'string',
        'NextToken?': 'string',
        Action: "'ListPlatformVersions'",
        Version: "'2010-12-01'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
