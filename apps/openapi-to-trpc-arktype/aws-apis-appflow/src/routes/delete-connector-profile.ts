import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DeleteConnectorProfileResponseSchema } from '../components'

const t = initTRPC.create()

export const deleteConnectorProfileRouter = t.router({
  postDeleteConnectorProfile: t.procedure
    .input(
      type({
        connectorProfileName: type('string')
          .and(/[\w\/!@#+=.-]+/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            ' The name of the connector profile. The name is unique for each <code>ConnectorProfile</code> in your account. ',
          ),
        'forceDelete?': type('boolean').describe(
          ' Indicates whether Amazon AppFlow should delete the profile, even if it is currently in use in one or more flows. ',
        ),
      }),
    )
    .output(DeleteConnectorProfileResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
