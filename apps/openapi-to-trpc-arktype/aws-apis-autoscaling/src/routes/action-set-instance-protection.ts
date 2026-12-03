import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { XmlStringMaxLen19Schema } from '../components'

const t = initTRPC.create()

export const ActionSetInstanceProtectionRouter = t.router({
  getActionSetInstanceProtection: t.procedure
    .input(
      type({
        InstanceIds: type(XmlStringMaxLen19Schema).array(),
        AutoScalingGroupName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        ProtectedFromScaleIn: 'boolean',
        Action: "'SetInstanceProtection'",
        Version: "'2011-01-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSetInstanceProtection: t.procedure
    .input(type({ Action: "'SetInstanceProtection'", Version: "'2011-01-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
