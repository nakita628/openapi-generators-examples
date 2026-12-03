import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { NewDhcpConfigurationSchema, TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateDhcpOptionsRouter = t.router({
  getActionCreateDhcpOptions: t.procedure
    .input(
      type({
        DhcpConfiguration: type(type(NewDhcpConfigurationSchema).and('unknown')).array(),
        'TagSpecification?': type(type(TagSpecificationSchema).and('unknown')).array(),
        'DryRun?': 'boolean',
        Action: "'CreateDhcpOptions'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateDhcpOptions: t.procedure
    .input(type({ Action: "'CreateDhcpOptions'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
