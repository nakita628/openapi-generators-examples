import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCopyDBParameterGroupRouter = t.router({
  getActionCopyDBParameterGroup: t.procedure
    .input(
      type({
        SourceDBParameterGroupIdentifier: 'string',
        TargetDBParameterGroupIdentifier: 'string',
        TargetDBParameterGroupDescription: 'string',
        'Tags?': type(type(TagSchema).and('unknown')).array(),
        Action: "'CopyDBParameterGroup'",
        Version: "'2014-10-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCopyDBParameterGroup: t.procedure
    .input(type({ Action: "'CopyDBParameterGroup'", Version: "'2014-10-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
