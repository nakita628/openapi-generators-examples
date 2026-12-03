import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { StringSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateDBSubnetGroupRouter = t.router({
  getActionCreateDBSubnetGroup: t.procedure
    .input(
      type({
        DBSubnetGroupName: 'string',
        DBSubnetGroupDescription: 'string',
        SubnetIds: type(type(StringSchema).and('unknown')).array(),
        'Tags?': type(type(TagSchema).and('unknown')).array(),
        Action: "'CreateDBSubnetGroup'",
        Version: "'2014-10-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateDBSubnetGroup: t.procedure
    .input(type({ Action: "'CreateDBSubnetGroup'", Version: "'2014-10-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
