import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AccessTokenResponseSchemaSchema } from '../components'

const t = initTRPC.create()

export const verifyRouter = t.router({
  getVerify: t.procedure
    .input(
      type({
        token: 'string',
        type: "'signup' | 'invite' | 'recovery' | 'magiclink' | 'email_change'",
        'redirect_to?': 'string.url',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVerify: t.procedure
    .input(
      type({
        'type?':
          "'signup' | 'recovery' | 'invite' | 'magiclink' | 'email_change' | 'sms' | 'phone_change'",
        'token?': 'string',
        'token_hash?': type('string').describe(
          'The hashed value of token. Applicable only if used with `type` and nothing else.\n',
        ),
        'email?': type('string.email').describe(
          'Applicable only if `type` is with regards to an email address.\n',
        ),
        'phone?': type('string').describe(
          'Applicable only if `type` is with regards to an phone number.\n',
        ),
        'redirect_to?': type('string.url').describe(
          '(Optional) URL to redirect back into the app on after verification completes successfully. If not specified will use the "Site URL" configuration option. If not allowed per the allow list it will use the "Site URL" configuration option.\n',
        ),
      }),
    )
    .output(AccessTokenResponseSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
