import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { GoTrueSecuritySchema } from '../components'

export const ssoHandler = new Hono().post(
  '/sso',
  tbValidator(
    'json',
    Type.Object({
      domain: Type.Optional(
        Type.String({ description: 'Email address domain used to identify the SSO provider.' }),
      ),
      provider_id: Type.Optional(
        Type.String({ format: 'uuid', examples: ['40451fc2-4997-429c-bf7f-cc6f33c788e6'] }),
      ),
      redirect_to: Type.Optional(Type.String({ format: 'uri' })),
      skip_http_redirect: Type.Optional(
        Type.Boolean({
          description:
            'Set to `true` if the response to this request should not be a HTTP 303 redirect -- useful for browser-based applications.',
        }),
      ),
      code_challenge: Type.Optional(Type.String()),
      code_challenge_method: Type.Optional(
        Type.Union([Type.Literal('plain'), Type.Literal('s256')]),
      ),
      gotrue_meta_security: Type.Optional(GoTrueSecuritySchema),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
