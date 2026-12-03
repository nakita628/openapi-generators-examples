import { t, type UnwrapSchema } from 'elysia'

export const StatusModel = {
  getServiceAuthenticatorStatusParams: t.Object({
    authenticator: t.String(),
    service_id: t.String(),
    account: t.String(),
  }),
  getServiceAuthenticatorStatusHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ pattern: '^[a-zA-Z\\d-]{1,255}$' })),
  }),
  getServiceAuthenticatorStatusResponse200: t.Object({
    error: t.Optional(
      t.String({
        example:
          "#<Errors::Authentication::AuthenticatorNotFound: CONJ00001E Authenticator 'authn-oidc' is not implemented in Conjur>",
        description: 'The error message if there was an error',
      }),
    ),
    status: t.String({
      example: 'error',
      description: "The status of the endpoint, 'error' if there was an error",
    }),
  }),
} as const

export type StatusModel = { [k in keyof typeof StatusModel]: UnwrapSchema<(typeof StatusModel)[k]> }
