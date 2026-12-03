import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TagSchema, UserIdSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateUserGroupRouter = t.router({
  getActionCreateUserGroup: t.procedure
    .input(
      type({
        UserGroupId: 'string',
        Engine: type('string').and(/[a-zA-Z]*/),
        'UserIds?': type(type(UserIdSchema).array()).and(type('unknown[] >= 1')),
        'Tags?': type(type(TagSchema).and('unknown')).array(),
        Action: "'CreateUserGroup'",
        Version: "'2015-02-02'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateUserGroup: t.procedure
    .input(type({ Action: "'CreateUserGroup'", Version: "'2015-02-02'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
