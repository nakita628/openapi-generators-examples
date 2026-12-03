import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SignUpSchema } from '../components'

const t = initTRPC.create()

export const signUpsRouter = t.router({
  getSignUpsId: t.procedure
    .input(type({ id: 'string' }))
    .output(SignUpSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSignUpsId: t.procedure
    .input(
      type({
        id: 'string',
        'external_id?': type('string | null').describe(
          'The ID of the guest attempting to sign up as used in your external systems or your previous authentication solution.\nThis will be copied to the resulting user when the sign-up is completed.',
        ),
        'custom_action?': type('boolean | null').describe(
          'If true, the sign-up will be marked as a custom action.',
        ),
      }),
    )
    .output(SignUpSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
