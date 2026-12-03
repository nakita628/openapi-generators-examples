import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { CreateIntegrationRequestSchema, SsoTeammateRequestSchema } from '../components'

export const ssoHandler = new Hono()
  .post(
    '/sso/certificates',
    tbValidator(
      'json',
      Type.Object(
        {
          enabled: Type.Optional(
            Type.Boolean({ description: 'Indicates if the certificate is enabled.' }),
          ),
          integration_id: Type.String({
            description:
              'An ID that matches a certificate to a specific IdP integration. This is the `id` returned by the "Get All SSO Integrations" endpoint.',
          }),
          public_certificate: Type.String({
            description:
              'This public certificate allows SendGrid to verify that SAML requests it receives are signed by an IdP that it recognizes.',
          }),
        },
        {
          description: '',
          examples: [
            {
              enabled: false,
              integration_id: 'b0b98502-9408-4b24-9e3d-31ed7cb15312',
              public_certificate: '<your x509 certificate>',
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sso/certificates/:cert_id',
    tbValidator('param', Type.Object({ cert_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sso/certificates/:cert_id',
    tbValidator('param', Type.Object({ cert_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sso/certificates/:cert_id',
    tbValidator('param', Type.Object({ cert_id: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          enabled: Type.Optional(
            Type.Boolean({ description: 'Indicates whether or not the certificate is enabled.' }),
          ),
          integration_id: Type.Optional(
            Type.String({
              description: 'An ID that matches a certificate to a specific IdP integration.',
            }),
          ),
          public_certificate: Type.Optional(
            Type.String({
              description:
                'This public certificate allows SendGrid to verify that SAML requests it receives are signed by an IdP that it recognizes.',
            }),
          ),
        },
        {
          examples: [
            {
              enabled: false,
              intergration_id: 'b0b98502-9408-4b24-9e3d-31ed7cb15312',
              public_certificate: '<your x509 certificate>',
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sso/integrations',
    tbValidator(
      'query',
      Type.Object({
        si: Type.Optional(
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
  .post('/sso/integrations', tbValidator('json', CreateIntegrationRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/sso/integrations/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        si: Type.Optional(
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
  .delete(
    '/sso/integrations/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sso/integrations/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        si: Type.Optional(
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
    tbValidator('json', CreateIntegrationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sso/integrations/:integration_id/certificates',
    tbValidator('param', Type.Object({ integration_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/sso/teammates', tbValidator('json', SsoTeammateRequestSchema), (c) => { throw new Error('Not implemented') })
  .patch(
    '/sso/teammates/:username',
    tbValidator('param', Type.Object({ username: Type.String({ format: 'email' }) })),
    tbValidator(
      'json',
      Type.Object(
        {
          first_name: Type.Optional(Type.String()),
          is_admin: Type.Optional(Type.Boolean()),
          last_name: Type.Optional(Type.String()),
          scopes: Type.Optional(Type.Array(Type.String())),
        },
        {
          examples: [
            {
              email: 'jane_doe@example.com',
              first_name: 'Jane',
              is_admin: false,
              last_name: 'Doe',
              scopes: [
                'mail.batch.create',
                'mail.batch.delete',
                'mail.batch.read',
                'mail.batch.update',
                'mail.send',
              ],
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
