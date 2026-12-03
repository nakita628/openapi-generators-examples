import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateIntegrationRequestSchema, SsoTeammateRequestSchema } from '../components'

export const ssoHandler = new Hono()
  .post(
    '/sso/certificates',
    sValidator(
      'json',
      type({
        'enabled?': type('boolean').describe('Indicates if the certificate is enabled.'),
        integration_id: type('string').describe(
          'An ID that matches a certificate to a specific IdP integration. This is the `id` returned by the "Get All SSO Integrations" endpoint.',
        ),
        public_certificate: type('string').describe(
          'This public certificate allows SendGrid to verify that SAML requests it receives are signed by an IdP that it recognizes.',
        ),
      }).describe(''),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/sso/certificates/:cert_id', sValidator('param', type({ cert_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/sso/certificates/:cert_id', sValidator('param', type({ cert_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/sso/certificates/:cert_id',
    sValidator('param', type({ cert_id: 'string' })),
    sValidator(
      'json',
      type({
        'enabled?': type('boolean').describe(
          'Indicates whether or not the certificate is enabled.',
        ),
        'integration_id?': type('string').describe(
          'An ID that matches a certificate to a specific IdP integration.',
        ),
        'public_certificate?': type('string').describe(
          'This public certificate allows SendGrid to verify that SAML requests it receives are signed by an IdP that it recognizes.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sso/integrations',
    sValidator(
      'query',
      type({
        'si?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/sso/integrations', sValidator('json', CreateIntegrationRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/sso/integrations/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'si?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/sso/integrations/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/sso/integrations/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'si?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', CreateIntegrationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sso/integrations/:integration_id/certificates',
    sValidator('param', type({ integration_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/sso/teammates', sValidator('json', SsoTeammateRequestSchema), (c) => { throw new Error('Not implemented') })
  .patch(
    '/sso/teammates/:username',
    sValidator('param', type({ username: 'string.email' })),
    sValidator(
      'json',
      type({
        'first_name?': 'string',
        'is_admin?': 'boolean',
        'last_name?': 'string',
        'scopes?': 'string[]',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
