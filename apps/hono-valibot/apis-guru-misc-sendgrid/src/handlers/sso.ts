import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { CreateIntegrationRequestSchema, SsoTeammateRequestSchema } from '../components'

export const ssoHandler = new Hono()
  .post(
    '/sso/certificates',
    sValidator(
      'json',
      v.pipe(
        v.object({
          enabled: v.optional(
            v.pipe(v.boolean(), v.description('Indicates if the certificate is enabled.')),
          ),
          integration_id: v.pipe(
            v.string(),
            v.description(
              'An ID that matches a certificate to a specific IdP integration. This is the `id` returned by the "Get All SSO Integrations" endpoint.',
            ),
          ),
          public_certificate: v.pipe(
            v.string(),
            v.description(
              'This public certificate allows SendGrid to verify that SAML requests it receives are signed by an IdP that it recognizes.',
            ),
          ),
        }),
        v.description(''),
        v.metadata({
          examples: [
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
    sValidator('param', v.object({ cert_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sso/certificates/:cert_id',
    sValidator('param', v.object({ cert_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sso/certificates/:cert_id',
    sValidator('param', v.object({ cert_id: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            enabled: v.pipe(
              v.boolean(),
              v.description('Indicates whether or not the certificate is enabled.'),
            ),
            integration_id: v.pipe(
              v.string(),
              v.description('An ID that matches a certificate to a specific IdP integration.'),
            ),
            public_certificate: v.pipe(
              v.string(),
              v.description(
                'This public certificate allows SendGrid to verify that SAML requests it receives are signed by an IdP that it recognizes.',
              ),
            ),
          }),
        ),
        v.metadata({
          examples: [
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
      v.partial(
        v.object({
          si: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/sso/integrations', sValidator('json', CreateIntegrationRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/sso/integrations/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          si: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/sso/integrations/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/sso/integrations/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          si: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    sValidator('json', CreateIntegrationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sso/integrations/:integration_id/certificates',
    sValidator('param', v.object({ integration_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/sso/teammates', sValidator('json', SsoTeammateRequestSchema), (c) => { throw new Error('Not implemented') })
  .patch(
    '/sso/teammates/:username',
    sValidator('param', v.object({ username: v.pipe(v.string(), v.email()) })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            first_name: v.string(),
            is_admin: v.boolean(),
            last_name: v.string(),
            scopes: v.array(v.string()),
          }),
        ),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
