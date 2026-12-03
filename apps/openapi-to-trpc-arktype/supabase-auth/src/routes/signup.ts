import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AccessTokenResponseSchemaSchema,
  GoTrueSecuritySchema,
  UserSchemaSchema,
} from '../components'

const t = initTRPC.create()

export const signupRouter = t.router({
  postSignup: t.procedure
    .input(
      type({
        'email?': 'string.email',
        'phone?': 'string',
        'channel?': "'sms' | 'whatsapp'",
        'password?': 'string',
        'data?': type({}),
        'code_challenge?': 'string',
        'code_challenge_method?': "'plain' | 's256'",
        'gotrue_meta_security?': GoTrueSecuritySchema,
      }),
    )
    .output(type(AccessTokenResponseSchemaSchema).or(UserSchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
