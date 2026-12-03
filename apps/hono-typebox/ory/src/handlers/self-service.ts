import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
  .get('/self-service/errors', tbValidator('query', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get('/self-service/fed-cm/parameters', (c) => { throw new Error('Not implemented') })
  .post(
    '/self-service/fed-cm/token',
    tbValidator('json', UpdateFedcmFlowBodySchema),
    tbValidator('form', UpdateFedcmFlowBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/self-service/login',
    tbValidator('query', Type.Object({ flow: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-session-token': Type.Optional(Type.String()),
        cookie: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', UpdateLoginFlowBodySchema),
    tbValidator('form', UpdateLoginFlowBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self-service/login/api',
    tbValidator(
      'query',
      Type.Object({
        refresh: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        aal: Type.Optional(Type.String()),
        return_session_token_exchange_code: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        return_to: Type.Optional(Type.String()),
        organization: Type.Optional(Type.String()),
        via: Type.Optional(Type.String()),
        identity_schema: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-session-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self-service/login/browser',
    tbValidator(
      'query',
      Type.Object({
        refresh: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        aal: Type.Optional(Type.String()),
        return_to: Type.Optional(Type.String()),
        login_challenge: Type.Optional(Type.String()),
        organization: Type.Optional(Type.String()),
        via: Type.Optional(Type.String()),
        identity_schema: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('header', Type.Object({ cookie: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self-service/login/flows',
    tbValidator('query', Type.Object({ id: Type.String() })),
    tbValidator('header', Type.Object({ cookie: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/self-service/login/test',
    tbValidator('query', Type.Object({ id: Type.String() })),
    tbValidator('header', Type.Object({ cookie: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self-service/logout',
    tbValidator(
      'query',
      Type.Object({ token: Type.Optional(Type.String()), return_to: Type.Optional(Type.String()) }),
    ),
    tbValidator('header', Type.Object({ cookie: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/self-service/logout/api', tbValidator('json', PerformNativeLogoutBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/self-service/logout/browser',
    tbValidator('query', Type.Object({ return_to: Type.Optional(Type.String()) })),
    tbValidator('header', Type.Object({ cookie: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/self-service/recovery',
    tbValidator('query', Type.Object({ flow: Type.String(), token: Type.Optional(Type.String()) })),
    tbValidator('header', Type.Object({ cookie: Type.Optional(Type.String()) })),
    tbValidator('json', UpdateRecoveryFlowBodySchema),
    tbValidator('form', UpdateRecoveryFlowBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/self-service/recovery/api', (c) => { throw new Error('Not implemented') })
  .get(
    '/self-service/recovery/browser',
    tbValidator(
      'query',
      Type.Object({
        return_to: Type.Optional(Type.String()),
        skip_settings: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self-service/recovery/flows',
    tbValidator('query', Type.Object({ id: Type.String() })),
    tbValidator('header', Type.Object({ cookie: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/self-service/registration',
    tbValidator('query', Type.Object({ flow: Type.String() })),
    tbValidator('header', Type.Object({ cookie: Type.Optional(Type.String()) })),
    tbValidator('json', UpdateRegistrationFlowBodySchema),
    tbValidator('form', UpdateRegistrationFlowBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self-service/registration/api',
    tbValidator(
      'query',
      Type.Object({
        return_session_token_exchange_code: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        return_to: Type.Optional(Type.String()),
        organization: Type.Optional(Type.String()),
        identity_schema: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self-service/registration/browser',
    tbValidator(
      'query',
      Type.Object({
        return_to: Type.Optional(Type.String()),
        login_challenge: Type.Optional(Type.String()),
        after_verification_return_to: Type.Optional(Type.String()),
        organization: Type.Optional(Type.String()),
        identity_schema: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self-service/registration/flows',
    tbValidator('query', Type.Object({ id: Type.String() })),
    tbValidator('header', Type.Object({ cookie: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/self-service/settings',
    tbValidator('query', Type.Object({ flow: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-session-token': Type.Optional(Type.String()),
        cookie: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', UpdateSettingsFlowBodySchema),
    tbValidator(
      'form',
      Type.Union(
        [
          Type.Intersect([
            UpdateSettingsFlowWithPasswordMethodSchema,
            Type.Object({ method: Type.Literal('password') }),
          ]),
          Type.Intersect([
            UpdateSettingsFlowWithProfileMethodSchema,
            Type.Object({ method: Type.Literal('profile') }),
          ]),
          Type.Intersect([
            UpdateSettingsFlowWithOidcMethodSchema,
            Type.Object({ method: Type.Literal('oidc') }),
          ]),
          Type.Intersect([
            UpdateSettingsFlowWithSamlMethodSchema,
            Type.Object({ method: Type.Literal('saml') }),
          ]),
          Type.Object(
            {
              csrf_token: Type.Optional(
                Type.String({ description: 'CSRFToken is the anti-CSRF token' }),
              ),
              method: Type.String({
                description:
                  'Method\n\nShould be set to "totp" when trying to add, update, or remove a totp pairing.',
              }),
              totp_code: Type.Optional(
                Type.String({
                  description: 'ValidationTOTP must contain a valid TOTP based on the',
                }),
              ),
              totp_unlink: Type.Optional(
                Codec(
                  Type.String({
                    pattern:
                      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                  }),
                )
                  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                  .Encode((value) => (value ? 'true' : 'false')),
              ),
              transient_payload: Type.Optional(
                Type.Object({}, { description: 'Transient data to pass along to any webhooks' }),
              ),
            },
            { description: 'Update Settings Flow with TOTP Method' },
          ),
          Type.Intersect([
            UpdateSettingsFlowWithWebAuthnMethodSchema,
            Type.Object({ method: Type.Literal('webauthn') }),
          ]),
          Type.Object(
            {
              csrf_token: Type.Optional(
                Type.String({ description: 'CSRFToken is the anti-CSRF token' }),
              ),
              lookup_secret_confirm: Type.Optional(
                Codec(
                  Type.String({
                    pattern:
                      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                  }),
                )
                  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                  .Encode((value) => (value ? 'true' : 'false')),
              ),
              lookup_secret_disable: Type.Optional(
                Codec(
                  Type.String({
                    pattern:
                      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                  }),
                )
                  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                  .Encode((value) => (value ? 'true' : 'false')),
              ),
              lookup_secret_regenerate: Type.Optional(
                Codec(
                  Type.String({
                    pattern:
                      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                  }),
                )
                  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                  .Encode((value) => (value ? 'true' : 'false')),
              ),
              lookup_secret_reveal: Type.Optional(
                Codec(
                  Type.String({
                    pattern:
                      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                  }),
                )
                  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                  .Encode((value) => (value ? 'true' : 'false')),
              ),
              method: Type.String({
                description:
                  'Method\n\nShould be set to "lookup" when trying to add, update, or remove a lookup pairing.',
              }),
              transient_payload: Type.Optional(
                Type.Object({}, { description: 'Transient data to pass along to any webhooks' }),
              ),
            },
            { description: 'Update Settings Flow with Lookup Method' },
          ),
          Type.Intersect([
            UpdateSettingsFlowWithPasskeyMethodSchema,
            Type.Object({ method: Type.Literal('passkey') }),
          ]),
        ],
        { description: 'Update Settings Flow Request Body' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self-service/settings/api',
    tbValidator('query', Type.Object({ organization: Type.Optional(Type.String()) })),
    tbValidator('header', Type.Object({ 'x-session-token': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self-service/settings/browser',
    tbValidator(
      'query',
      Type.Object({
        return_to: Type.Optional(Type.String()),
        organization: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('header', Type.Object({ cookie: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self-service/settings/flows',
    tbValidator('query', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-session-token': Type.Optional(Type.String()),
        cookie: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/self-service/verification',
    tbValidator('query', Type.Object({ flow: Type.String(), token: Type.Optional(Type.String()) })),
    tbValidator('header', Type.Object({ cookie: Type.Optional(Type.String()) })),
    tbValidator('json', UpdateVerificationFlowBodySchema),
    tbValidator('form', UpdateVerificationFlowBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self-service/verification/api',
    tbValidator('query', Type.Object({ return_to: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self-service/verification/browser',
    tbValidator('query', Type.Object({ return_to: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/self-service/verification/flows',
    tbValidator('query', Type.Object({ id: Type.String() })),
    tbValidator('header', Type.Object({ cookie: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
