import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  UpdateFedcmFlowBodySchema,
  PerformNativeLogoutBodySchema,
  UpdateLoginFlowBodySchema,
  UpdateLoginFlowWithCodeMethodSchema,
  UpdateLoginFlowWithIdentifierFirstMethodSchema,
  UpdateLoginFlowWithLookupSecretMethodSchema,
  UpdateLoginFlowWithOidcMethodSchema,
  UpdateLoginFlowWithPasskeyMethodSchema,
  UpdateLoginFlowWithPasswordMethodSchema,
  UpdateLoginFlowWithSamlMethodSchema,
  UpdateLoginFlowWithTotpMethodSchema,
  UpdateLoginFlowWithWebAuthnMethodSchema,
  UpdateRecoveryFlowBodySchema,
  UpdateRecoveryFlowWithCodeMethodSchema,
  UpdateRecoveryFlowWithLinkMethodSchema,
  UpdateRegistrationFlowBodySchema,
  UpdateRegistrationFlowWithCodeMethodSchema,
  UpdateRegistrationFlowWithOidcMethodSchema,
  UpdateRegistrationFlowWithPasskeyMethodSchema,
  UpdateRegistrationFlowWithPasswordMethodSchema,
  UpdateRegistrationFlowWithProfileMethodSchema,
  UpdateRegistrationFlowWithSamlMethodSchema,
  UpdateRegistrationFlowWithWebAuthnMethodSchema,
  UpdateSettingsFlowBodySchema,
  UpdateSettingsFlowWithOidcMethodSchema,
  UpdateSettingsFlowWithPasskeyMethodSchema,
  UpdateSettingsFlowWithPasswordMethodSchema,
  UpdateSettingsFlowWithProfileMethodSchema,
  UpdateSettingsFlowWithSamlMethodSchema,
  UpdateSettingsFlowWithWebAuthnMethodSchema,
  UpdateVerificationFlowBodySchema,
  UpdateVerificationFlowWithCodeMethodSchema,
  UpdateVerificationFlowWithLinkMethodSchema,
} from '../components'

export const selfServiceHandler = new Hono()
  .get('/self-service/errors', sValidator('query', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/self-service/fed-cm/parameters', (c) => { throw new Error('Not implemented') })
  .post(
    '/self-service/fed-cm/token',
    sValidator('json', UpdateFedcmFlowBodySchema),
    sValidator('form', UpdateFedcmFlowBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/self-service/login',
    sValidator('query', z.object({ flow: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-session-token': z.string().exactOptional(),
        cookie: z.string().exactOptional(),
      }),
    ),
    sValidator('json', UpdateLoginFlowBodySchema),
    sValidator(
      'form',
      z.union([
        z.intersection(
          UpdateLoginFlowWithPasswordMethodSchema,
          z.object({ method: z.literal('password') }),
        ),
        z.intersection(
          UpdateLoginFlowWithOidcMethodSchema,
          z.object({ method: z.literal('oidc') }),
        ),
        z.intersection(
          UpdateLoginFlowWithSamlMethodSchema,
          z.object({ method: z.literal('saml') }),
        ),
        z.intersection(
          UpdateLoginFlowWithTotpMethodSchema,
          z.object({ method: z.literal('totp') }),
        ),
        z.intersection(
          UpdateLoginFlowWithWebAuthnMethodSchema,
          z.object({ method: z.literal('webauthn') }),
        ),
        z.intersection(
          UpdateLoginFlowWithLookupSecretMethodSchema,
          z.object({ method: z.literal('lookup_secret') }),
        ),
        z.intersection(
          UpdateLoginFlowWithCodeMethodSchema,
          z.object({ method: z.literal('code') }),
        ),
        z.intersection(
          UpdateLoginFlowWithPasskeyMethodSchema,
          z.object({ method: z.literal('passkey') }),
        ),
        z.intersection(
          UpdateLoginFlowWithIdentifierFirstMethodSchema,
          z.object({ method: z.literal('identifier_first') }),
        ),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self-service/login/api',
    sValidator(
      'query',
      z.object({
        refresh: z.stringbool().exactOptional(),
        aal: z.string().exactOptional(),
        return_session_token_exchange_code: z.stringbool().exactOptional(),
        return_to: z.string().exactOptional(),
        organization: z.string().exactOptional(),
        via: z.string().exactOptional(),
        identity_schema: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-session-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self-service/login/browser',
    sValidator(
      'query',
      z.object({
        refresh: z.stringbool().exactOptional(),
        aal: z.string().exactOptional(),
        return_to: z.string().exactOptional(),
        login_challenge: z.string().exactOptional(),
        organization: z.string().exactOptional(),
        via: z.string().exactOptional(),
        identity_schema: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ cookie: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self-service/login/flows',
    sValidator('query', z.object({ id: z.string() })),
    sValidator('header', z.object({ cookie: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/self-service/login/test',
    sValidator('query', z.object({ id: z.string() })),
    sValidator('header', z.object({ cookie: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self-service/logout',
    sValidator(
      'query',
      z.object({ token: z.string().exactOptional(), return_to: z.string().exactOptional() }),
    ),
    sValidator('header', z.object({ cookie: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/self-service/logout/api', sValidator('json', PerformNativeLogoutBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/self-service/logout/browser',
    sValidator('query', z.object({ return_to: z.string().exactOptional() })),
    sValidator('header', z.object({ cookie: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/self-service/recovery',
    sValidator('query', z.object({ flow: z.string(), token: z.string().exactOptional() })),
    sValidator('header', z.object({ cookie: z.string().exactOptional() })),
    sValidator('json', UpdateRecoveryFlowBodySchema),
    sValidator(
      'form',
      z
        .union([
          z.intersection(
            UpdateRecoveryFlowWithLinkMethodSchema,
            z.object({ method: z.literal('link') }),
          ),
          z.intersection(
            UpdateRecoveryFlowWithCodeMethodSchema,
            z.object({ method: z.literal('code') }),
          ),
        ])
        .meta({ description: 'Update Recovery Flow Request Body' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/self-service/recovery/api', (c) => { throw new Error('Not implemented') })
  .get(
    '/self-service/recovery/browser',
    sValidator(
      'query',
      z.object({
        return_to: z.string().exactOptional(),
        skip_settings: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self-service/recovery/flows',
    sValidator('query', z.object({ id: z.string() })),
    sValidator('header', z.object({ cookie: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/self-service/registration',
    sValidator('query', z.object({ flow: z.string() })),
    sValidator('header', z.object({ cookie: z.string().exactOptional() })),
    sValidator('json', UpdateRegistrationFlowBodySchema),
    sValidator(
      'form',
      z
        .union([
          z.intersection(
            UpdateRegistrationFlowWithPasswordMethodSchema,
            z.object({ method: z.literal('password') }),
          ),
          z.intersection(
            UpdateRegistrationFlowWithOidcMethodSchema,
            z.object({ method: z.literal('oidc') }),
          ),
          z.intersection(
            UpdateRegistrationFlowWithSamlMethodSchema,
            z.object({ method: z.literal('saml') }),
          ),
          z.intersection(
            UpdateRegistrationFlowWithWebAuthnMethodSchema,
            z.object({ method: z.literal('webauthn') }),
          ),
          z.intersection(
            UpdateRegistrationFlowWithCodeMethodSchema,
            z.object({ method: z.literal('code') }),
          ),
          z.intersection(
            UpdateRegistrationFlowWithPasskeyMethodSchema,
            z.object({ method: z.literal('passkey') }),
          ),
          z.intersection(
            UpdateRegistrationFlowWithProfileMethodSchema,
            z.object({ method: z.literal('profile') }),
          ),
        ])
        .meta({ description: 'Update Registration Request Body' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self-service/registration/api',
    sValidator(
      'query',
      z.object({
        return_session_token_exchange_code: z.stringbool().exactOptional(),
        return_to: z.string().exactOptional(),
        organization: z.string().exactOptional(),
        identity_schema: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self-service/registration/browser',
    sValidator(
      'query',
      z.object({
        return_to: z.string().exactOptional(),
        login_challenge: z.string().exactOptional(),
        after_verification_return_to: z.string().exactOptional(),
        organization: z.string().exactOptional(),
        identity_schema: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self-service/registration/flows',
    sValidator('query', z.object({ id: z.string() })),
    sValidator('header', z.object({ cookie: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/self-service/settings',
    sValidator('query', z.object({ flow: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-session-token': z.string().exactOptional(),
        cookie: z.string().exactOptional(),
      }),
    ),
    sValidator('json', UpdateSettingsFlowBodySchema),
    sValidator(
      'form',
      z
        .union([
          z.intersection(
            UpdateSettingsFlowWithPasswordMethodSchema,
            z.object({ method: z.literal('password') }),
          ),
          z.intersection(
            UpdateSettingsFlowWithProfileMethodSchema,
            z.object({ method: z.literal('profile') }),
          ),
          z.intersection(
            UpdateSettingsFlowWithOidcMethodSchema,
            z.object({ method: z.literal('oidc') }),
          ),
          z.intersection(
            UpdateSettingsFlowWithSamlMethodSchema,
            z.object({ method: z.literal('saml') }),
          ),
          z
            .object({
              csrf_token: z
                .string()
                .meta({ description: 'CSRFToken is the anti-CSRF token' })
                .exactOptional(),
              method: z
                .string()
                .meta({
                  description:
                    'Method\n\nShould be set to "totp" when trying to add, update, or remove a totp pairing.',
                }),
              totp_code: z
                .string()
                .meta({ description: 'ValidationTOTP must contain a valid TOTP based on the' })
                .exactOptional(),
              totp_unlink: z
                .stringbool()
                .meta({
                  description:
                    'UnlinkTOTP if true will remove the TOTP pairing,\neffectively removing the credential. This can be used\nto set up a new TOTP device.',
                })
                .exactOptional(),
              transient_payload: z
                .object({})
                .meta({ description: 'Transient data to pass along to any webhooks' })
                .exactOptional(),
            })
            .meta({ description: 'Update Settings Flow with TOTP Method' }),
          z.intersection(
            UpdateSettingsFlowWithWebAuthnMethodSchema,
            z.object({ method: z.literal('webauthn') }),
          ),
          z
            .object({
              csrf_token: z
                .string()
                .meta({ description: 'CSRFToken is the anti-CSRF token' })
                .exactOptional(),
              lookup_secret_confirm: z
                .stringbool()
                .meta({ description: 'If set to true will save the regenerated lookup secrets' })
                .exactOptional(),
              lookup_secret_disable: z
                .stringbool()
                .meta({ description: 'Disables this method if true.' })
                .exactOptional(),
              lookup_secret_regenerate: z
                .stringbool()
                .meta({ description: 'If set to true will regenerate the lookup secrets' })
                .exactOptional(),
              lookup_secret_reveal: z
                .stringbool()
                .meta({ description: 'If set to true will reveal the lookup secrets' })
                .exactOptional(),
              method: z
                .string()
                .meta({
                  description:
                    'Method\n\nShould be set to "lookup" when trying to add, update, or remove a lookup pairing.',
                }),
              transient_payload: z
                .object({})
                .meta({ description: 'Transient data to pass along to any webhooks' })
                .exactOptional(),
            })
            .meta({ description: 'Update Settings Flow with Lookup Method' }),
          z.intersection(
            UpdateSettingsFlowWithPasskeyMethodSchema,
            z.object({ method: z.literal('passkey') }),
          ),
        ])
        .meta({ description: 'Update Settings Flow Request Body' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self-service/settings/api',
    sValidator('query', z.object({ organization: z.string().exactOptional() })),
    sValidator('header', z.object({ 'x-session-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self-service/settings/browser',
    sValidator(
      'query',
      z.object({ return_to: z.string().exactOptional(), organization: z.string().exactOptional() }),
    ),
    sValidator('header', z.object({ cookie: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self-service/settings/flows',
    sValidator('query', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-session-token': z.string().exactOptional(),
        cookie: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/self-service/verification',
    sValidator('query', z.object({ flow: z.string(), token: z.string().exactOptional() })),
    sValidator('header', z.object({ cookie: z.string().exactOptional() })),
    sValidator('json', UpdateVerificationFlowBodySchema),
    sValidator(
      'form',
      z
        .union([
          z.intersection(
            UpdateVerificationFlowWithLinkMethodSchema,
            z.object({ method: z.literal('link') }),
          ),
          z.intersection(
            UpdateVerificationFlowWithCodeMethodSchema,
            z.object({ method: z.literal('code') }),
          ),
        ])
        .meta({ description: 'Update Verification Flow Request Body' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self-service/verification/api',
    sValidator('query', z.object({ return_to: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self-service/verification/browser',
    sValidator('query', z.object({ return_to: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self-service/verification/flows',
    sValidator('query', z.object({ id: z.string() })),
    sValidator('header', z.object({ cookie: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
