import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GoTrueSecuritySchema } from '../components'

const t = initTRPC.create()

export const ssoRouter = t.router({
  postSso: t.procedure
    .input(
      type({
        'domain?': type(
          /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
        ).describe('Email address domain used to identify the SSO provider.'),
        'provider_id?': 'string.uuid',
        'redirect_to?': 'string.url',
        'skip_http_redirect?': type('boolean').describe(
          'Set to `true` if the response to this request should not be a HTTP 303 redirect -- useful for browser-based applications.',
        ),
        'code_challenge?': 'string',
        'code_challenge_method?': "'plain' | 's256'",
        'gotrue_meta_security?': GoTrueSecuritySchema,
      }),
    )
    .output(type({ 'url?': 'string.url' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
