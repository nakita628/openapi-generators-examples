import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CreateIntegrationRequestSchema, SsoTeammateRequestSchema } from '../components'

export const ssoHandler = new Hono()
  .post(
    '/sso/certificates',
    sValidator(
      'json',
      z
        .object({
          enabled: z
            .boolean()
            .meta({ description: 'Indicates if the certificate is enabled.' })
            .exactOptional(),
          integration_id: z
            .string()
            .meta({
              description:
                'An ID that matches a certificate to a specific IdP integration. This is the `id` returned by the "Get All SSO Integrations" endpoint.',
            }),
          public_certificate: z
            .string()
            .meta({
              description:
                'This public certificate allows SendGrid to verify that SAML requests it receives are signed by an IdP that it recognizes.',
            }),
        })
        .meta({
          description: '',
          examples: [
            {
              enabled: false,
              integration_id: 'b0b98502-9408-4b24-9e3d-31ed7cb15312',
              public_certificate: '<your x509 certificate>',
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sso/certificates/:cert_id',
    sValidator('param', z.object({ cert_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sso/certificates/:cert_id',
    sValidator('param', z.object({ cert_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sso/certificates/:cert_id',
    sValidator('param', z.object({ cert_id: z.string() })),
    sValidator(
      'json',
      z
        .object({
          enabled: z
            .boolean()
            .meta({ description: 'Indicates whether or not the certificate is enabled.' })
            .exactOptional(),
          integration_id: z
            .string()
            .meta({
              description: 'An ID that matches a certificate to a specific IdP integration.',
            })
            .exactOptional(),
          public_certificate: z
            .string()
            .meta({
              description:
                'This public certificate allows SendGrid to verify that SAML requests it receives are signed by an IdP that it recognizes.',
            })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              enabled: false,
              intergration_id: 'b0b98502-9408-4b24-9e3d-31ed7cb15312',
              public_certificate: '<your x509 certificate>',
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sso/integrations',
    sValidator('query', z.object({ si: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/sso/integrations', sValidator('json', CreateIntegrationRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/sso/integrations/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ si: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/sso/integrations/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/sso/integrations/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ si: z.stringbool().exactOptional() })),
    sValidator('json', CreateIntegrationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sso/integrations/:integration_id/certificates',
    sValidator('param', z.object({ integration_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/sso/teammates', sValidator('json', SsoTeammateRequestSchema), (c) => { throw new Error('Not implemented') })
  .patch(
    '/sso/teammates/:username',
    sValidator('param', z.object({ username: z.email() })),
    sValidator(
      'json',
      z
        .object({
          first_name: z.string().exactOptional(),
          is_admin: z.boolean().exactOptional(),
          last_name: z.string().exactOptional(),
          scopes: z.array(z.string()).exactOptional(),
        })
        .meta({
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
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
