import { t, type UnwrapSchema } from 'elysia'
import { GoTrueSecuritySchema } from '../../components/schemas'

export const SsoModel = {
  postSsoBody: t.Object({
    domain: t.Optional(
      t.String({
        format: 'hostname',
        description: 'Email address domain used to identify the SSO provider.',
      }),
    ),
    provider_id: t.Optional(
      t.String({ format: 'uuid', example: '40451fc2-4997-429c-bf7f-cc6f33c788e6' }),
    ),
    redirect_to: t.Optional(t.String({ format: 'uri' })),
    skip_http_redirect: t.Optional(
      t.Boolean({
        description:
          'Set to `true` if the response to this request should not be a HTTP 303 redirect -- useful for browser-based applications.',
      }),
    ),
    code_challenge: t.Optional(t.String()),
    code_challenge_method: t.Optional(t.UnionEnum(['plain', 's256'], { default: undefined })),
    gotrue_meta_security: t.Optional(GoTrueSecuritySchema),
  }),
  postSsoResponse200: t.Object({ url: t.Optional(t.String({ format: 'uri' })) }),
} as const

export type SsoModel = { [k in keyof typeof SsoModel]: UnwrapSchema<(typeof SsoModel)[k]> }
