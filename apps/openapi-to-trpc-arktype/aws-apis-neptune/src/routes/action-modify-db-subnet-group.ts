import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyDBSubnetGroupRouter = t.router({
  getActionModifyDBSubnetGroup: t.procedure
    .input(
      type({
        DBSubnetGroupName: 'string',
        'DBSubnetGroupDescription?': 'string',
        SubnetIds: type(type(StringSchema).and('unknown')).array(),
        Action: "'ModifyDBSubnetGroup'",
        Version: "'2014-10-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyDBSubnetGroup: t.procedure
    .input(type({ Action: "'ModifyDBSubnetGroup'", Version: "'2014-10-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
