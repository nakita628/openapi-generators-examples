import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import {
  AccountLockdownStageRequestSchema,
  AuthTypeEnumSchema,
  AuthenticatorAttachmentEnumSchema,
  AuthenticatorDuoStageManualDeviceImportRequestSchema,
  AuthenticatorDuoStageRequestSchema,
  AuthenticatorEmailStageRequestSchema,
  AuthenticatorEndpointGDTCStageRequestSchema,
  AuthenticatorSMSStageRequestSchema,
  AuthenticatorStaticStageRequestSchema,
  AuthenticatorTOTPStageRequestSchema,
  AuthenticatorValidateStageRequestSchema,
  AuthenticatorWebAuthnStageRequestSchema,
  CaptchaStageRequestSchema,
  CertAttributeEnumSchema,
  ConsentModeEnumSchema,
  ConsentStageRequestSchema,
  DenyStageRequestSchema,
  DigitsEnumSchema,
  DummyStageRequestSchema,
  EmailStageRequestSchema,
  EndpointStageRequestSchema,
  GeoipBindingEnumSchema,
  IdentificationStageRequestSchema,
  InvitationRequestSchema,
  InvitationSendEmailRequestSchema,
  InvitationStageRequestSchema,
  MutualTLSStageRequestSchema,
  NetworkBindingEnumSchema,
  NotConfiguredActionEnumSchema,
  PasswordStageRequestSchema,
  PatchedAccountLockdownStageRequestSchema,
  PatchedAuthenticatorDuoStageRequestSchema,
  PatchedAuthenticatorEmailStageRequestSchema,
  PatchedAuthenticatorEndpointGDTCStageRequestSchema,
  PatchedAuthenticatorSMSStageRequestSchema,
  PatchedAuthenticatorStaticStageRequestSchema,
  PatchedAuthenticatorTOTPStageRequestSchema,
  PatchedAuthenticatorValidateStageRequestSchema,
  PatchedAuthenticatorWebAuthnStageRequestSchema,
  PatchedCaptchaStageRequestSchema,
  PatchedConsentStageRequestSchema,
  PatchedDenyStageRequestSchema,
  PatchedDummyStageRequestSchema,
  PatchedEmailStageRequestSchema,
  PatchedEndpointStageRequestSchema,
  PatchedIdentificationStageRequestSchema,
  PatchedInvitationRequestSchema,
  PatchedInvitationStageRequestSchema,
  PatchedMutualTLSStageRequestSchema,
  PatchedPasswordStageRequestSchema,
  PatchedPromptRequestSchema,
  PatchedPromptStageRequestSchema,
  PatchedRedirectStageRequestSchema,
  PatchedSourceStageRequestSchema,
  PatchedUserDeleteStageRequestSchema,
  PatchedUserLoginStageRequestSchema,
  PatchedUserLogoutStageRequestSchema,
  PatchedUserWriteStageRequestSchema,
  PromptRequestSchema,
  PromptStageRequestSchema,
  PromptTypeEnumSchema,
  ProviderEnumSchema,
  RedirectStageRequestSchema,
  SourceStageRequestSchema,
  StageModeEnumSchema,
  UserAttributeEnumSchema,
  UserCreationModeEnumSchema,
  UserDeleteStageRequestSchema,
  UserLoginStageRequestSchema,
  UserLogoutStageRequestSchema,
  UserTypeEnumSchema,
  UserVerificationEnumSchema,
  UserWriteStageRequestSchema,
} from '../components'

export const stagesHandler = new Hono()
  .get(
    '/stages/account_lockdown/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          deactivate_user: Schema.optionalKey(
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
          delete_sessions: Schema.optionalKey(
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
          name: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          page_size: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          revoke_tokens: Schema.optionalKey(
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
          search: Schema.optionalKey(Schema.String),
          self_service_completion_flow: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          set_unusable_password: Schema.optionalKey(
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
          stage_uuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stages/account_lockdown/',
    sValidator('json', Schema.toStandardSchemaV1(AccountLockdownStageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/account_lockdown/:stage_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/stages/account_lockdown/:stage_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AccountLockdownStageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stages/account_lockdown/:stage_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/stages/account_lockdown/:stage_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PatchedAccountLockdownStageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/account_lockdown/:stage_uuid/used_by/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/all/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          page_size: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/all/:stage_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stages/all/:stage_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/all/:stage_uuid/used_by/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/stages/all/types/', (c) => { throw new Error('Not implemented') })
  .get('/stages/all/user_settings/', (c) => { throw new Error('Not implemented') })
  .get(
    '/stages/authenticator/duo/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_hostname: Schema.optionalKey(Schema.String),
          client_id: Schema.optionalKey(Schema.String),
          configure_flow: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          name: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          page_size: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stages/authenticator/duo/',
    sValidator('json', Schema.toStandardSchemaV1(AuthenticatorDuoStageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/authenticator/duo/:stage_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/stages/authenticator/duo/:stage_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AuthenticatorDuoStageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stages/authenticator/duo/:stage_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/stages/authenticator/duo/:stage_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PatchedAuthenticatorDuoStageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stages/authenticator/duo/:stage_uuid/enrollment_status/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stages/authenticator/duo/:stage_uuid/import_device_manual/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(AuthenticatorDuoStageManualDeviceImportRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stages/authenticator/duo/:stage_uuid/import_devices_automatic/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/authenticator/duo/:stage_uuid/used_by/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/authenticator/email/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          configure_flow: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          friendly_name: Schema.optionalKey(Schema.String),
          from_address: Schema.optionalKey(Schema.String),
          host: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          page_size: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          password: Schema.optionalKey(Schema.String),
          port: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          search: Schema.optionalKey(Schema.String),
          stage_uuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          subject: Schema.optionalKey(Schema.String),
          template: Schema.optionalKey(Schema.String),
          timeout: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          token_expiry: Schema.optionalKey(Schema.String),
          use_global_settings: Schema.optionalKey(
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
          use_ssl: Schema.optionalKey(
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
          use_tls: Schema.optionalKey(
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
          username: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stages/authenticator/email/',
    sValidator('json', Schema.toStandardSchemaV1(AuthenticatorEmailStageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/authenticator/email/:stage_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/stages/authenticator/email/:stage_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AuthenticatorEmailStageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stages/authenticator/email/:stage_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/stages/authenticator/email/:stage_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PatchedAuthenticatorEmailStageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/authenticator/email/:stage_uuid/used_by/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/authenticator/endpoint_gdtc/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          configure_flow: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          name: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          page_size: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stages/authenticator/endpoint_gdtc/',
    sValidator('json', Schema.toStandardSchemaV1(AuthenticatorEndpointGDTCStageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/authenticator/endpoint_gdtc/:stage_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/stages/authenticator/endpoint_gdtc/:stage_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AuthenticatorEndpointGDTCStageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stages/authenticator/endpoint_gdtc/:stage_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/stages/authenticator/endpoint_gdtc/:stage_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(PatchedAuthenticatorEndpointGDTCStageRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/authenticator/endpoint_gdtc/:stage_uuid/used_by/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/authenticator/sms/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_sid: Schema.optionalKey(Schema.String),
          auth: Schema.optionalKey(Schema.String),
          auth_password: Schema.optionalKey(Schema.String),
          auth_type: Schema.optionalKey(AuthTypeEnumSchema),
          configure_flow: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          friendly_name: Schema.optionalKey(Schema.String),
          from_number: Schema.optionalKey(Schema.String),
          mapping: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          name: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          page_size: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          provider: Schema.optionalKey(ProviderEnumSchema),
          search: Schema.optionalKey(Schema.String),
          stage_uuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          verify_only: Schema.optionalKey(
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
    '/stages/authenticator/sms/',
    sValidator('json', Schema.toStandardSchemaV1(AuthenticatorSMSStageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/authenticator/sms/:stage_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/stages/authenticator/sms/:stage_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AuthenticatorSMSStageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stages/authenticator/sms/:stage_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/stages/authenticator/sms/:stage_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PatchedAuthenticatorSMSStageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/authenticator/sms/:stage_uuid/used_by/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/authenticator/static/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          configure_flow: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          friendly_name: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          page_size: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          search: Schema.optionalKey(Schema.String),
          stage_uuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          token_count: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          token_length: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stages/authenticator/static/',
    sValidator('json', Schema.toStandardSchemaV1(AuthenticatorStaticStageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/authenticator/static/:stage_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/stages/authenticator/static/:stage_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AuthenticatorStaticStageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stages/authenticator/static/:stage_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/stages/authenticator/static/:stage_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PatchedAuthenticatorStaticStageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/authenticator/static/:stage_uuid/used_by/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/authenticator/totp/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          configure_flow: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          digits: Schema.optionalKey(DigitsEnumSchema),
          friendly_name: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          page_size: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          search: Schema.optionalKey(Schema.String),
          stage_uuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stages/authenticator/totp/',
    sValidator('json', Schema.toStandardSchemaV1(AuthenticatorTOTPStageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/authenticator/totp/:stage_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/stages/authenticator/totp/:stage_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AuthenticatorTOTPStageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stages/authenticator/totp/:stage_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/stages/authenticator/totp/:stage_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PatchedAuthenticatorTOTPStageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/authenticator/totp/:stage_uuid/used_by/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/authenticator/validate/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          configuration_stages: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String.check(Schema.isUUID()))),
            ),
          ),
          name: Schema.optionalKey(Schema.String),
          not_configured_action: Schema.optionalKey(NotConfiguredActionEnumSchema),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          page_size: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stages/authenticator/validate/',
    sValidator('json', Schema.toStandardSchemaV1(AuthenticatorValidateStageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/authenticator/validate/:stage_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/stages/authenticator/validate/:stage_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AuthenticatorValidateStageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stages/authenticator/validate/:stage_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/stages/authenticator/validate/:stage_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PatchedAuthenticatorValidateStageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/authenticator/validate/:stage_uuid/used_by/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/authenticator/webauthn/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authenticator_attachment: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.NullOr(AuthenticatorAttachmentEnumSchema)),
            ),
          ),
          configure_flow: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          device_type_restrictions: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String.check(Schema.isUUID()))),
            ),
          ),
          max_attempts: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          name: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          page_size: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          resident_key_requirement: Schema.optionalKey(UserVerificationEnumSchema),
          search: Schema.optionalKey(Schema.String),
          user_verification: Schema.optionalKey(UserVerificationEnumSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stages/authenticator/webauthn/',
    sValidator('json', Schema.toStandardSchemaV1(AuthenticatorWebAuthnStageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/authenticator/webauthn/:stage_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/stages/authenticator/webauthn/:stage_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AuthenticatorWebAuthnStageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stages/authenticator/webauthn/:stage_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/stages/authenticator/webauthn/:stage_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PatchedAuthenticatorWebAuthnStageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/authenticator/webauthn/:stage_uuid/used_by/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/authenticator/webauthn_device_types/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          aaguid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          description: Schema.optionalKey(Schema.String),
          icon: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          page_size: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/authenticator/webauthn_device_types/:aaguid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ aaguid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/captcha/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          page_size: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          public_key: Schema.optionalKey(Schema.String),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stages/captcha/',
    sValidator('json', Schema.toStandardSchemaV1(CaptchaStageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/captcha/:stage_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/stages/captcha/:stage_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CaptchaStageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stages/captcha/:stage_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/stages/captcha/:stage_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PatchedCaptchaStageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/captcha/:stage_uuid/used_by/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/consent/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          consent_expire_in: Schema.optionalKey(Schema.String),
          mode: Schema.optionalKey(ConsentModeEnumSchema),
          name: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          page_size: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          search: Schema.optionalKey(Schema.String),
          stage_uuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stages/consent/',
    sValidator('json', Schema.toStandardSchemaV1(ConsentStageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/consent/:stage_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/stages/consent/:stage_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ConsentStageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stages/consent/:stage_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/stages/consent/:stage_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PatchedConsentStageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/consent/:stage_uuid/used_by/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/deny/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          deny_message: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          page_size: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          search: Schema.optionalKey(Schema.String),
          stage_uuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stages/deny/',
    sValidator('json', Schema.toStandardSchemaV1(DenyStageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/deny/:stage_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/stages/deny/:stage_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DenyStageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stages/deny/:stage_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/stages/deny/:stage_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PatchedDenyStageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/deny/:stage_uuid/used_by/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/dummy/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          page_size: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          search: Schema.optionalKey(Schema.String),
          stage_uuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          throw_error: Schema.optionalKey(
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
    '/stages/dummy/',
    sValidator('json', Schema.toStandardSchemaV1(DummyStageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/dummy/:stage_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/stages/dummy/:stage_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DummyStageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stages/dummy/:stage_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/stages/dummy/:stage_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PatchedDummyStageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/dummy/:stage_uuid/used_by/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/email/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          activate_user_on_success: Schema.optionalKey(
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
          from_address: Schema.optionalKey(Schema.String),
          host: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          page_size: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          port: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          search: Schema.optionalKey(Schema.String),
          subject: Schema.optionalKey(Schema.String),
          template: Schema.optionalKey(Schema.String),
          timeout: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          token_expiry: Schema.optionalKey(Schema.String),
          use_global_settings: Schema.optionalKey(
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
          use_ssl: Schema.optionalKey(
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
          use_tls: Schema.optionalKey(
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
          username: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stages/email/',
    sValidator('json', Schema.toStandardSchemaV1(EmailStageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/email/:stage_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/stages/email/:stage_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(EmailStageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stages/email/:stage_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/stages/email/:stage_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PatchedEmailStageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/email/:stage_uuid/used_by/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/stages/email/templates/', (c) => { throw new Error('Not implemented') })
  .get(
    '/stages/endpoints/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          page_size: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stages/endpoints/',
    sValidator('json', Schema.toStandardSchemaV1(EndpointStageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/endpoints/:stage_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/stages/endpoints/:stage_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(EndpointStageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stages/endpoints/:stage_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/stages/endpoints/:stage_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PatchedEndpointStageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/endpoints/:stage_uuid/used_by/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/identification/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          captcha_stage: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          case_insensitive_matching: Schema.optionalKey(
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
          enrollment_flow: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          name: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          page_size: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          password_stage: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          passwordless_flow: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          recovery_flow: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          search: Schema.optionalKey(Schema.String),
          show_matched_user: Schema.optionalKey(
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
          show_source_labels: Schema.optionalKey(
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
          webauthn_stage: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stages/identification/',
    sValidator('json', Schema.toStandardSchemaV1(IdentificationStageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/identification/:stage_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/stages/identification/:stage_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(IdentificationStageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stages/identification/:stage_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/stages/identification/:stage_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PatchedIdentificationStageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/identification/:stage_uuid/used_by/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/invitation/invitations/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          created_by__username: Schema.optionalKey(Schema.String),
          expires: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          flow__slug: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          page_size: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stages/invitation/invitations/',
    sValidator('json', Schema.toStandardSchemaV1(InvitationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/invitation/invitations/:invite_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ invite_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/stages/invitation/invitations/:invite_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ invite_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(InvitationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stages/invitation/invitations/:invite_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ invite_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/stages/invitation/invitations/:invite_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ invite_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PatchedInvitationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stages/invitation/invitations/:invite_uuid/send_email/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ invite_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(InvitationSendEmailRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/invitation/invitations/:invite_uuid/used_by/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ invite_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/invitation/stages/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          continue_flow_without_invitation: Schema.optionalKey(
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
          name: Schema.optionalKey(Schema.String),
          no_flows: Schema.optionalKey(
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
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          page_size: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          search: Schema.optionalKey(Schema.String),
          stage_uuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stages/invitation/stages/',
    sValidator('json', Schema.toStandardSchemaV1(InvitationStageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/invitation/stages/:stage_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/stages/invitation/stages/:stage_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(InvitationStageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stages/invitation/stages/:stage_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/stages/invitation/stages/:stage_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PatchedInvitationStageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/invitation/stages/:stage_uuid/used_by/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/mtls/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cert_attribute: Schema.optionalKey(CertAttributeEnumSchema),
          certificate_authorities: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String.check(Schema.isUUID()))),
            ),
          ),
          mode: Schema.optionalKey(StageModeEnumSchema),
          name: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          page_size: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          search: Schema.optionalKey(Schema.String),
          stage_uuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          user_attribute: Schema.optionalKey(UserAttributeEnumSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stages/mtls/',
    sValidator('json', Schema.toStandardSchemaV1(MutualTLSStageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/mtls/:stage_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/stages/mtls/:stage_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(MutualTLSStageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stages/mtls/:stage_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/stages/mtls/:stage_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PatchedMutualTLSStageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/mtls/:stage_uuid/used_by/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/password/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allow_show_password: Schema.optionalKey(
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
          configure_flow: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          failed_attempts_before_cancel: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          failed_attempts_before_lockout: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          name: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          page_size: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stages/password/',
    sValidator('json', Schema.toStandardSchemaV1(PasswordStageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/password/:stage_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/stages/password/:stage_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PasswordStageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stages/password/:stage_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/stages/password/:stage_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PatchedPasswordStageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/password/:stage_uuid/used_by/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/prompt/prompts/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          field_key: Schema.optionalKey(Schema.String),
          label: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          page_size: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          placeholder: Schema.optionalKey(Schema.String),
          search: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(PromptTypeEnumSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stages/prompt/prompts/',
    sValidator('json', Schema.toStandardSchemaV1(PromptRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/prompt/prompts/:prompt_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ prompt_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/stages/prompt/prompts/:prompt_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ prompt_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PromptRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stages/prompt/prompts/:prompt_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ prompt_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/stages/prompt/prompts/:prompt_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ prompt_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PatchedPromptRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/prompt/prompts/:prompt_uuid/used_by/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ prompt_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stages/prompt/prompts/preview/',
    sValidator('json', Schema.toStandardSchemaV1(PromptRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/prompt/stages/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String.check(Schema.isUUID()))),
            ),
          ),
          name: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          page_size: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          search: Schema.optionalKey(Schema.String),
          stage_uuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          validation_policies: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String.check(Schema.isUUID()))),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stages/prompt/stages/',
    sValidator('json', Schema.toStandardSchemaV1(PromptStageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/prompt/stages/:stage_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/stages/prompt/stages/:stage_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PromptStageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stages/prompt/stages/:stage_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/stages/prompt/stages/:stage_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PatchedPromptStageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/prompt/stages/:stage_uuid/used_by/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/redirect/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          page_size: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stages/redirect/',
    sValidator('json', Schema.toStandardSchemaV1(RedirectStageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/redirect/:stage_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/stages/redirect/:stage_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(RedirectStageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stages/redirect/:stage_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/stages/redirect/:stage_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PatchedRedirectStageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/redirect/:stage_uuid/used_by/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/source/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          page_size: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          resume_timeout: Schema.optionalKey(Schema.String),
          search: Schema.optionalKey(Schema.String),
          source: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          stage_uuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stages/source/',
    sValidator('json', Schema.toStandardSchemaV1(SourceStageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/source/:stage_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/stages/source/:stage_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SourceStageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stages/source/:stage_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/stages/source/:stage_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PatchedSourceStageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/source/:stage_uuid/used_by/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/user_delete/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          page_size: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          search: Schema.optionalKey(Schema.String),
          stage_uuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stages/user_delete/',
    sValidator('json', Schema.toStandardSchemaV1(UserDeleteStageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/user_delete/:stage_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/stages/user_delete/:stage_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UserDeleteStageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stages/user_delete/:stage_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/stages/user_delete/:stage_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PatchedUserDeleteStageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/user_delete/:stage_uuid/used_by/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/user_login/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          geoip_binding: Schema.optionalKey(
            GeoipBindingEnumSchema.annotate({
              description:
                'Bind sessions created by this stage to the configured GeoIP location\n\n',
            }),
          ),
          name: Schema.optionalKey(Schema.String),
          network_binding: Schema.optionalKey(
            NetworkBindingEnumSchema.annotate({
              description: 'Bind sessions created by this stage to the configured network\n\n',
            }),
          ),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          page_size: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          remember_device: Schema.optionalKey(Schema.String),
          remember_me_offset: Schema.optionalKey(Schema.String),
          search: Schema.optionalKey(Schema.String),
          session_duration: Schema.optionalKey(Schema.String),
          stage_uuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          terminate_other_sessions: Schema.optionalKey(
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
    '/stages/user_login/',
    sValidator('json', Schema.toStandardSchemaV1(UserLoginStageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/user_login/:stage_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/stages/user_login/:stage_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UserLoginStageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stages/user_login/:stage_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/stages/user_login/:stage_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PatchedUserLoginStageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/user_login/:stage_uuid/used_by/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/user_logout/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          page_size: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          search: Schema.optionalKey(Schema.String),
          stage_uuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stages/user_logout/',
    sValidator('json', Schema.toStandardSchemaV1(UserLogoutStageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/user_logout/:stage_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/stages/user_logout/:stage_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UserLogoutStageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stages/user_logout/:stage_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/stages/user_logout/:stage_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PatchedUserLogoutStageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/user_logout/:stage_uuid/used_by/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/user_write/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          create_users_as_inactive: Schema.optionalKey(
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
          create_users_group: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          name: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          page_size: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          search: Schema.optionalKey(Schema.String),
          stage_uuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          user_creation_mode: Schema.optionalKey(UserCreationModeEnumSchema),
          user_path_template: Schema.optionalKey(Schema.String),
          user_type: Schema.optionalKey(UserTypeEnumSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stages/user_write/',
    sValidator('json', Schema.toStandardSchemaV1(UserWriteStageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/user_write/:stage_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/stages/user_write/:stage_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UserWriteStageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stages/user_write/:stage_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/stages/user_write/:stage_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PatchedUserWriteStageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stages/user_write/:stage_uuid/used_by/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ stage_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
