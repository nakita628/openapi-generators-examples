import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
  .get('/self-service/errors', sValidator('query', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get('/self-service/fed-cm/parameters', (c) => { throw new Error('Not implemented') })
  .post(
    '/self-service/fed-cm/token',
    sValidator('json', UpdateFedcmFlowBodySchema),
    sValidator('form', UpdateFedcmFlowBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/self-service/login',
    sValidator('query', v.object({ flow: v.string() })),
    sValidator(
      'header',
      v.partial(v.object({ 'x-session-token': v.string(), cookie: v.string() })),
    ),
    sValidator('json', UpdateLoginFlowBodySchema),
    sValidator('form', UpdateLoginFlowBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self-service/login/api',
    sValidator(
      'query',
      v.partial(
        v.object({
          refresh: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          aal: v.string(),
          return_session_token_exchange_code: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          return_to: v.string(),
          organization: v.string(),
          via: v.string(),
          identity_schema: v.string(),
        }),
      ),
    ),
    sValidator('header', v.partial(v.object({ 'x-session-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self-service/login/browser',
    sValidator(
      'query',
      v.partial(
        v.object({
          refresh: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          aal: v.string(),
          return_to: v.string(),
          login_challenge: v.string(),
          organization: v.string(),
          via: v.string(),
          identity_schema: v.string(),
        }),
      ),
    ),
    sValidator('header', v.partial(v.object({ cookie: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self-service/login/flows',
    sValidator('query', v.object({ id: v.string() })),
    sValidator('header', v.partial(v.object({ cookie: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/self-service/login/test',
    sValidator('query', v.object({ id: v.string() })),
    sValidator('header', v.partial(v.object({ cookie: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self-service/logout',
    sValidator('query', v.partial(v.object({ token: v.string(), return_to: v.string() }))),
    sValidator('header', v.partial(v.object({ cookie: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/self-service/logout/api', sValidator('json', PerformNativeLogoutBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/self-service/logout/browser',
    sValidator('query', v.partial(v.object({ return_to: v.string() }))),
    sValidator('header', v.partial(v.object({ cookie: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/self-service/recovery',
    sValidator('query', v.object({ flow: v.string(), token: v.optional(v.string()) })),
    sValidator('header', v.partial(v.object({ cookie: v.string() }))),
    sValidator('json', UpdateRecoveryFlowBodySchema),
    sValidator('form', UpdateRecoveryFlowBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/self-service/recovery/api', (c) => { throw new Error('Not implemented') })
  .get(
    '/self-service/recovery/browser',
    sValidator('query', v.partial(v.object({ return_to: v.string(), skip_settings: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self-service/recovery/flows',
    sValidator('query', v.object({ id: v.string() })),
    sValidator('header', v.partial(v.object({ cookie: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/self-service/registration',
    sValidator('query', v.object({ flow: v.string() })),
    sValidator('header', v.partial(v.object({ cookie: v.string() }))),
    sValidator('json', UpdateRegistrationFlowBodySchema),
    sValidator('form', UpdateRegistrationFlowBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self-service/registration/api',
    sValidator(
      'query',
      v.partial(
        v.object({
          return_session_token_exchange_code: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          return_to: v.string(),
          organization: v.string(),
          identity_schema: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self-service/registration/browser',
    sValidator(
      'query',
      v.partial(
        v.object({
          return_to: v.string(),
          login_challenge: v.string(),
          after_verification_return_to: v.string(),
          organization: v.string(),
          identity_schema: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self-service/registration/flows',
    sValidator('query', v.object({ id: v.string() })),
    sValidator('header', v.partial(v.object({ cookie: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/self-service/settings',
    sValidator('query', v.object({ flow: v.string() })),
    sValidator(
      'header',
      v.partial(v.object({ 'x-session-token': v.string(), cookie: v.string() })),
    ),
    sValidator('json', UpdateSettingsFlowBodySchema),
    sValidator(
      'form',
      v.pipe(
        v.union([
          v.intersect([
            UpdateSettingsFlowWithPasswordMethodSchema,
            v.object({ method: v.literal('password') }),
          ]),
          v.intersect([
            UpdateSettingsFlowWithProfileMethodSchema,
            v.object({ method: v.literal('profile') }),
          ]),
          v.intersect([
            UpdateSettingsFlowWithOidcMethodSchema,
            v.object({ method: v.literal('oidc') }),
          ]),
          v.intersect([
            UpdateSettingsFlowWithSamlMethodSchema,
            v.object({ method: v.literal('saml') }),
          ]),
          v.pipe(
            v.object({
              csrf_token: v.optional(
                v.pipe(v.string(), v.description('CSRFToken is the anti-CSRF token')),
              ),
              method: v.pipe(
                v.string(),
                v.description(
                  'Method\n\nShould be set to "totp" when trying to add, update, or remove a totp pairing.',
                ),
              ),
              totp_code: v.optional(
                v.pipe(
                  v.string(),
                  v.description('ValidationTOTP must contain a valid TOTP based on the'),
                ),
              ),
              totp_unlink: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description(
                    'UnlinkTOTP if true will remove the TOTP pairing,\neffectively removing the credential. This can be used\nto set up a new TOTP device.',
                  ),
                ),
              ),
              transient_payload: v.optional(
                v.pipe(v.object({}), v.description('Transient data to pass along to any webhooks')),
              ),
            }),
            v.description('Update Settings Flow with TOTP Method'),
          ),
          v.intersect([
            UpdateSettingsFlowWithWebAuthnMethodSchema,
            v.object({ method: v.literal('webauthn') }),
          ]),
          v.pipe(
            v.object({
              csrf_token: v.optional(
                v.pipe(v.string(), v.description('CSRFToken is the anti-CSRF token')),
              ),
              lookup_secret_confirm: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description('If set to true will save the regenerated lookup secrets'),
                ),
              ),
              lookup_secret_disable: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description('Disables this method if true.'),
                ),
              ),
              lookup_secret_regenerate: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description('If set to true will regenerate the lookup secrets'),
                ),
              ),
              lookup_secret_reveal: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description('If set to true will reveal the lookup secrets'),
                ),
              ),
              method: v.pipe(
                v.string(),
                v.description(
                  'Method\n\nShould be set to "lookup" when trying to add, update, or remove a lookup pairing.',
                ),
              ),
              transient_payload: v.optional(
                v.pipe(v.object({}), v.description('Transient data to pass along to any webhooks')),
              ),
            }),
            v.description('Update Settings Flow with Lookup Method'),
          ),
          v.intersect([
            UpdateSettingsFlowWithPasskeyMethodSchema,
            v.object({ method: v.literal('passkey') }),
          ]),
        ]),
        v.description('Update Settings Flow Request Body'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self-service/settings/api',
    sValidator('query', v.partial(v.object({ organization: v.string() }))),
    sValidator('header', v.partial(v.object({ 'x-session-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self-service/settings/browser',
    sValidator('query', v.partial(v.object({ return_to: v.string(), organization: v.string() }))),
    sValidator('header', v.partial(v.object({ cookie: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self-service/settings/flows',
    sValidator('query', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.partial(v.object({ 'x-session-token': v.string(), cookie: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/self-service/verification',
    sValidator('query', v.object({ flow: v.string(), token: v.optional(v.string()) })),
    sValidator('header', v.partial(v.object({ cookie: v.string() }))),
    sValidator('json', UpdateVerificationFlowBodySchema),
    sValidator('form', UpdateVerificationFlowBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self-service/verification/api',
    sValidator('query', v.partial(v.object({ return_to: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self-service/verification/browser',
    sValidator('query', v.partial(v.object({ return_to: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self-service/verification/flows',
    sValidator('query', v.object({ id: v.string() })),
    sValidator('header', v.partial(v.object({ cookie: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
