import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import { CreateIntegrationRequestSchema, SsoTeammateRequestSchema } from '../components'

export const ssoHandler = new Hono()
  .post(
    '/sso/certificates',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          enabled: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Indicates if the certificate is enabled.' }),
          ),
          integration_id: Schema.String.annotate({
            description:
              'An ID that matches a certificate to a specific IdP integration. This is the `id` returned by the "Get All SSO Integrations" endpoint.',
          }),
          public_certificate: Schema.String.annotate({
            description:
              'This public certificate allows SendGrid to verify that SAML requests it receives are signed by an IdP that it recognizes.',
          }),
        }).annotate({
          description: '',
          jsonSchemaExamples: [
            {
              enabled: false,
              integration_id: 'b0b98502-9408-4b24-9e3d-31ed7cb15312',
              public_certificate: '<your x509 certificate>',
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sso/certificates/:cert_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ cert_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sso/certificates/:cert_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ cert_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sso/certificates/:cert_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ cert_id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates whether or not the certificate is enabled.',
            }),
          ),
          integration_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'An ID that matches a certificate to a specific IdP integration.',
            }),
          ),
          public_certificate: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'This public certificate allows SendGrid to verify that SAML requests it receives are signed by an IdP that it recognizes.',
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
            {
              enabled: false,
              intergration_id: 'b0b98502-9408-4b24-9e3d-31ed7cb15312',
              public_certificate: '<your x509 certificate>',
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sso/integrations',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          si: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sso/integrations',
    sValidator('json', Schema.toStandardSchemaV1(CreateIntegrationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sso/integrations/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          si: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sso/integrations/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sso/integrations/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          si: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateIntegrationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sso/integrations/:integration_id/certificates',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ integration_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sso/teammates',
    sValidator('json', Schema.toStandardSchemaV1(SsoTeammateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sso/teammates/:username',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          first_name: Schema.optionalKey(Schema.String),
          is_admin: Schema.optionalKey(Schema.Boolean),
          last_name: Schema.optionalKey(Schema.String),
          scopes: Schema.optionalKey(Schema.Array(Schema.String)),
        }).annotate({
          jsonSchemaExamples: [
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
