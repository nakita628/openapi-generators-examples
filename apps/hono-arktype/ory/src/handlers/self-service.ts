import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  UpdateFedcmFlowBodySchema,
  PerformNativeLogoutBodySchema,
  UpdateLoginFlowBodySchema,
  UpdateRecoveryFlowBodySchema,
  UpdateRegistrationFlowBodySchema,
  UpdateSettingsFlowBodySchema,
  UpdateSettingsFlowWithOidcMethodSchema,
  UpdateSettingsFlowWithPasskeyMethodSchema,
  UpdateSettingsFlowWithPasswordMethodSchema,
  UpdateSettingsFlowWithProfileMethodSchema,
  UpdateSettingsFlowWithSamlMethodSchema,
  UpdateSettingsFlowWithWebAuthnMethodSchema,
  UpdateVerificationFlowBodySchema,
} from '../components'

export const selfServiceHandler = new Hono()
  .get('/self-service/errors', sValidator('query', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/self-service/fed-cm/parameters', (c) => { throw new Error('Not implemented') })
  .post(
    '/self-service/fed-cm/token',
    sValidator('json', UpdateFedcmFlowBodySchema),
    sValidator('form', UpdateFedcmFlowBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/self-service/login',
    sValidator('query', type({ flow: 'string' })),
    sValidator('header', type({ 'x-session-token?': 'string', 'cookie?': 'string' })),
    sValidator('json', UpdateLoginFlowBodySchema),
    sValidator('form', UpdateLoginFlowBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self-service/login/api',
    sValidator(
      'query',
      type({
        'refresh?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'aal?': 'string',
        'return_session_token_exchange_code?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'return_to?': 'string',
        'organization?': 'string',
        'via?': 'string',
        'identity_schema?': 'string',
      }),
    ),
    sValidator('header', type({ 'x-session-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self-service/login/browser',
    sValidator(
      'query',
      type({
        'refresh?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'aal?': 'string',
        'return_to?': 'string',
        'login_challenge?': 'string',
        'organization?': 'string',
        'via?': 'string',
        'identity_schema?': 'string',
      }),
    ),
    sValidator('header', type({ 'cookie?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self-service/login/flows',
    sValidator('query', type({ id: 'string' })),
    sValidator('header', type({ 'cookie?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/self-service/login/test',
    sValidator('query', type({ id: 'string' })),
    sValidator('header', type({ 'cookie?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self-service/logout',
    sValidator('query', type({ 'token?': 'string', 'return_to?': 'string' })),
    sValidator('header', type({ 'cookie?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/self-service/logout/api', sValidator('json', PerformNativeLogoutBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/self-service/logout/browser',
    sValidator('query', type({ 'return_to?': 'string' })),
    sValidator('header', type({ 'cookie?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/self-service/recovery',
    sValidator('query', type({ flow: 'string', 'token?': 'string' })),
    sValidator('header', type({ 'cookie?': 'string' })),
    sValidator('json', UpdateRecoveryFlowBodySchema),
    sValidator('form', UpdateRecoveryFlowBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/self-service/recovery/api', (c) => { throw new Error('Not implemented') })
  .get(
    '/self-service/recovery/browser',
    sValidator('query', type({ 'return_to?': 'string', 'skip_settings?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self-service/recovery/flows',
    sValidator('query', type({ id: 'string' })),
    sValidator('header', type({ 'cookie?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/self-service/registration',
    sValidator('query', type({ flow: 'string' })),
    sValidator('header', type({ 'cookie?': 'string' })),
    sValidator('json', UpdateRegistrationFlowBodySchema),
    sValidator('form', UpdateRegistrationFlowBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self-service/registration/api',
    sValidator(
      'query',
      type({
        'return_session_token_exchange_code?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'return_to?': 'string',
        'organization?': 'string',
        'identity_schema?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self-service/registration/browser',
    sValidator(
      'query',
      type({
        'return_to?': 'string',
        'login_challenge?': 'string',
        'after_verification_return_to?': 'string',
        'organization?': 'string',
        'identity_schema?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self-service/registration/flows',
    sValidator('query', type({ id: 'string' })),
    sValidator('header', type({ 'cookie?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/self-service/settings',
    sValidator('query', type({ flow: 'string' })),
    sValidator('header', type({ 'x-session-token?': 'string', 'cookie?': 'string' })),
    sValidator('json', UpdateSettingsFlowBodySchema),
    sValidator(
      'form',
      type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type(UpdateSettingsFlowWithPasswordMethodSchema).and({ method: "'password'" }),
            type(UpdateSettingsFlowWithProfileMethodSchema).and({ method: "'profile'" }),
            type(UpdateSettingsFlowWithOidcMethodSchema).and({ method: "'oidc'" }),
            type(UpdateSettingsFlowWithSamlMethodSchema).and({ method: "'saml'" }),
            type({
              'csrf_token?': type('string').describe('CSRFToken is the anti-CSRF token'),
              method: type('string').describe(
                'Method\n\nShould be set to "totp" when trying to add, update, or remove a totp pairing.',
              ),
              'totp_code?': type('string').describe(
                'ValidationTOTP must contain a valid TOTP based on the',
              ),
              'totp_unlink?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'UnlinkTOTP if true will remove the TOTP pairing,\neffectively removing the credential. This can be used\nto set up a new TOTP device.',
                ),
              'transient_payload?': type({}).describe(
                'Transient data to pass along to any webhooks',
              ),
            }).describe('Update Settings Flow with TOTP Method'),
            type(UpdateSettingsFlowWithWebAuthnMethodSchema).and({ method: "'webauthn'" }),
            type({
              'csrf_token?': type('string').describe('CSRFToken is the anti-CSRF token'),
              'lookup_secret_confirm?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('If set to true will save the regenerated lookup secrets'),
              'lookup_secret_disable?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('Disables this method if true.'),
              'lookup_secret_regenerate?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('If set to true will regenerate the lookup secrets'),
              'lookup_secret_reveal?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe('If set to true will reveal the lookup secrets'),
              method: type('string').describe(
                'Method\n\nShould be set to "lookup" when trying to add, update, or remove a lookup pairing.',
              ),
              'transient_payload?': type({}).describe(
                'Transient data to pass along to any webhooks',
              ),
            }).describe('Update Settings Flow with Lookup Method'),
            type(UpdateSettingsFlowWithPasskeyMethodSchema).and({ method: "'passkey'" }),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Update Settings Flow Request Body'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self-service/settings/api',
    sValidator('query', type({ 'organization?': 'string' })),
    sValidator('header', type({ 'x-session-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self-service/settings/browser',
    sValidator('query', type({ 'return_to?': 'string', 'organization?': 'string' })),
    sValidator('header', type({ 'cookie?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self-service/settings/flows',
    sValidator('query', type({ id: 'string' })),
    sValidator('header', type({ 'x-session-token?': 'string', 'cookie?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/self-service/verification',
    sValidator('query', type({ flow: 'string', 'token?': 'string' })),
    sValidator('header', type({ 'cookie?': 'string' })),
    sValidator('json', UpdateVerificationFlowBodySchema),
    sValidator('form', UpdateVerificationFlowBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self-service/verification/api',
    sValidator('query', type({ 'return_to?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self-service/verification/browser',
    sValidator('query', type({ 'return_to?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self-service/verification/flows',
    sValidator('query', type({ id: 'string' })),
    sValidator('header', type({ 'cookie?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
