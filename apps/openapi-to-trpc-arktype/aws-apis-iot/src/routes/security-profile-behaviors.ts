import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { BehaviorSchema, ValidateSecurityProfileBehaviorsResponseSchema } from '../components'

const t = initTRPC.create()

export const securityProfileBehaviorsRouter = t.router({
  postSecurityProfileBehaviorsValidate: t.procedure
    .input(
      type({
        behaviors: type(type(BehaviorSchema).array())
          .and(type('unknown[] <= 100'))
          .describe(
            'Specifies the behaviors that, when violated by a device (thing), cause an alert.',
          ),
      }),
    )
    .output(ValidateSecurityProfileBehaviorsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
