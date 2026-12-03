import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateDBParameterGroupRouter = t.router({
  getActionCreateDBParameterGroup: t.procedure
    .input(
      type({
        DBParameterGroupName: 'string',
        DBParameterGroupFamily: 'string',
        Description: 'string',
        'Tags?': type(type(TagSchema).and('unknown')).array(),
        Action: "'CreateDBParameterGroup'",
        Version: "'2014-10-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateDBParameterGroup: t.procedure
    .input(type({ Action: "'CreateDBParameterGroup'", Version: "'2014-10-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
