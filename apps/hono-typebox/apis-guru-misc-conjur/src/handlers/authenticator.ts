import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const authenticatorHandler = new Hono()
  .patch(
    '/:authenticator/:account',
    tbValidator(
      'param',
      Type.Object({
        authenticator: Type.Union([
          Type.Literal('authn-iam'),
          Type.Literal('authn-oidc'),
          Type.Literal('authn-ldap'),
          Type.Literal('authn-k8s'),
          Type.Literal('authn-gcp'),
          Type.Literal('authn-azure'),
          Type.Literal('authn-jwt'),
        ]),
        account: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-request-id': Type.Optional(Type.String({ pattern: '^[a-zA-Z\\d-]{1,255}$' })),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        enabled: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/:authenticator/:service_id/:account',
    tbValidator(
      'param',
      Type.Object({
        authenticator: Paths1Authenticator1AccountPatchParameters0Schema,
        service_id: Type.String(),
        account: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-request-id': Type.Optional(Type.String({ pattern: '^[a-zA-Z\\d-]{1,255}$' })),
      }),
    ),
    tbValidator(
      'form',
      Paths1Authenticator1AccountPatchRequestBodyContentApplication1xWwwFormUrlencodedSchema,
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:authenticator/:service_id/:account/status',
    tbValidator(
      'param',
      Type.Object({
        authenticator: Type.String(),
        service_id: Type.String(),
        account: Type.String(),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-request-id': Type.Optional(Type.String({ pattern: '^[a-zA-Z\\d-]{1,255}$' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
