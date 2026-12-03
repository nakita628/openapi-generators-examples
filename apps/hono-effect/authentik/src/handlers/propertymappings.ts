import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import {
  GoogleWorkspaceProviderMappingRequestSchema,
  KerberosSourcePropertyMappingRequestSchema,
  LDAPSourcePropertyMappingRequestSchema,
  MicrosoftEntraProviderMappingRequestSchema,
  NotificationWebhookMappingRequestSchema,
  OAuthSourcePropertyMappingRequestSchema,
  PatchedGoogleWorkspaceProviderMappingRequestSchema,
  PatchedKerberosSourcePropertyMappingRequestSchema,
  PatchedLDAPSourcePropertyMappingRequestSchema,
  PatchedMicrosoftEntraProviderMappingRequestSchema,
  PatchedNotificationWebhookMappingRequestSchema,
  PatchedOAuthSourcePropertyMappingRequestSchema,
  PatchedPlexSourcePropertyMappingRequestSchema,
  PatchedRACPropertyMappingRequestSchema,
  PatchedRadiusProviderPropertyMappingRequestSchema,
  PatchedSAMLPropertyMappingRequestSchema,
  PatchedSAMLSourcePropertyMappingRequestSchema,
  PatchedSCIMMappingRequestSchema,
  PatchedSCIMSourcePropertyMappingRequestSchema,
  PatchedScopeMappingRequestSchema,
  PatchedTelegramSourcePropertyMappingRequestSchema,
  PlexSourcePropertyMappingRequestSchema,
  PropertyMappingTestRequestSchema,
  RACPropertyMappingRequestSchema,
  RadiusProviderPropertyMappingRequestSchema,
  SAMLPropertyMappingRequestSchema,
  SAMLSourcePropertyMappingRequestSchema,
  SCIMMappingRequestSchema,
  SCIMSourcePropertyMappingRequestSchema,
  ScopeMappingRequestSchema,
  TelegramSourcePropertyMappingRequestSchema,
} from '../components'

export const propertymappingsHandler = new Hono()
  .get(
    '/propertymappings/all/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          managed: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          managed__isnull: Schema.optionalKey(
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
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/all/:pm_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/propertymappings/all/:pm_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/propertymappings/all/:pm_uuid/test/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format_result: Schema.optionalKey(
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
    sValidator('json', Schema.toStandardSchemaV1(PropertyMappingTestRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/all/:pm_uuid/used_by/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/propertymappings/all/types/', (c) => { throw new Error('Not implemented') })
  .get(
    '/propertymappings/notification/',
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
    '/propertymappings/notification/',
    sValidator('json', Schema.toStandardSchemaV1(NotificationWebhookMappingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/notification/:pm_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/propertymappings/notification/:pm_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NotificationWebhookMappingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/propertymappings/notification/:pm_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/propertymappings/notification/:pm_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PatchedNotificationWebhookMappingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/notification/:pm_uuid/used_by/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/provider/google_workspace/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expression: Schema.optionalKey(Schema.String),
          managed: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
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
          pm_uuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/propertymappings/provider/google_workspace/',
    sValidator('json', Schema.toStandardSchemaV1(GoogleWorkspaceProviderMappingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/provider/google_workspace/:pm_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/propertymappings/provider/google_workspace/:pm_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GoogleWorkspaceProviderMappingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/propertymappings/provider/google_workspace/:pm_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/propertymappings/provider/google_workspace/:pm_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(PatchedGoogleWorkspaceProviderMappingRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/provider/google_workspace/:pm_uuid/used_by/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/provider/microsoft_entra/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expression: Schema.optionalKey(Schema.String),
          managed: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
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
          pm_uuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/propertymappings/provider/microsoft_entra/',
    sValidator('json', Schema.toStandardSchemaV1(MicrosoftEntraProviderMappingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/provider/microsoft_entra/:pm_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/propertymappings/provider/microsoft_entra/:pm_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(MicrosoftEntraProviderMappingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/propertymappings/provider/microsoft_entra/:pm_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/propertymappings/provider/microsoft_entra/:pm_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(PatchedMicrosoftEntraProviderMappingRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/provider/microsoft_entra/:pm_uuid/used_by/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/provider/rac/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          managed: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/propertymappings/provider/rac/',
    sValidator('json', Schema.toStandardSchemaV1(RACPropertyMappingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/provider/rac/:pm_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/propertymappings/provider/rac/:pm_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(RACPropertyMappingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/propertymappings/provider/rac/:pm_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/propertymappings/provider/rac/:pm_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PatchedRACPropertyMappingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/provider/rac/:pm_uuid/used_by/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/provider/radius/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          managed: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          managed__isnull: Schema.optionalKey(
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
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/propertymappings/provider/radius/',
    sValidator('json', Schema.toStandardSchemaV1(RadiusProviderPropertyMappingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/provider/radius/:pm_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/propertymappings/provider/radius/:pm_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(RadiusProviderPropertyMappingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/propertymappings/provider/radius/:pm_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/propertymappings/provider/radius/:pm_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(PatchedRadiusProviderPropertyMappingRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/provider/radius/:pm_uuid/used_by/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/provider/saml/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          friendly_name: Schema.optionalKey(Schema.String),
          managed: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          managed__isnull: Schema.optionalKey(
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
          saml_name: Schema.optionalKey(Schema.String),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/propertymappings/provider/saml/',
    sValidator('json', Schema.toStandardSchemaV1(SAMLPropertyMappingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/provider/saml/:pm_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/propertymappings/provider/saml/:pm_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SAMLPropertyMappingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/propertymappings/provider/saml/:pm_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/propertymappings/provider/saml/:pm_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PatchedSAMLPropertyMappingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/provider/saml/:pm_uuid/used_by/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/provider/scim/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          managed: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          managed__isnull: Schema.optionalKey(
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
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/propertymappings/provider/scim/',
    sValidator('json', Schema.toStandardSchemaV1(SCIMMappingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/provider/scim/:pm_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/propertymappings/provider/scim/:pm_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SCIMMappingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/propertymappings/provider/scim/:pm_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/propertymappings/provider/scim/:pm_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PatchedSCIMMappingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/provider/scim/:pm_uuid/used_by/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/provider/scope/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          managed: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          managed__isnull: Schema.optionalKey(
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
          scope_name: Schema.optionalKey(Schema.String),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/propertymappings/provider/scope/',
    sValidator('json', Schema.toStandardSchemaV1(ScopeMappingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/provider/scope/:pm_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/propertymappings/provider/scope/:pm_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ScopeMappingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/propertymappings/provider/scope/:pm_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/propertymappings/provider/scope/:pm_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PatchedScopeMappingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/provider/scope/:pm_uuid/used_by/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/source/kerberos/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          managed: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          managed__isnull: Schema.optionalKey(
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
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/propertymappings/source/kerberos/',
    sValidator('json', Schema.toStandardSchemaV1(KerberosSourcePropertyMappingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/source/kerberos/:pm_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/propertymappings/source/kerberos/:pm_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(KerberosSourcePropertyMappingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/propertymappings/source/kerberos/:pm_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/propertymappings/source/kerberos/:pm_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(PatchedKerberosSourcePropertyMappingRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/source/kerberos/:pm_uuid/used_by/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/source/ldap/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          managed: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          managed__isnull: Schema.optionalKey(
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
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/propertymappings/source/ldap/',
    sValidator('json', Schema.toStandardSchemaV1(LDAPSourcePropertyMappingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/source/ldap/:pm_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/propertymappings/source/ldap/:pm_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(LDAPSourcePropertyMappingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/propertymappings/source/ldap/:pm_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/propertymappings/source/ldap/:pm_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PatchedLDAPSourcePropertyMappingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/source/ldap/:pm_uuid/used_by/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/source/oauth/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          managed: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          managed__isnull: Schema.optionalKey(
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
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/propertymappings/source/oauth/',
    sValidator('json', Schema.toStandardSchemaV1(OAuthSourcePropertyMappingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/source/oauth/:pm_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/propertymappings/source/oauth/:pm_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(OAuthSourcePropertyMappingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/propertymappings/source/oauth/:pm_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/propertymappings/source/oauth/:pm_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PatchedOAuthSourcePropertyMappingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/source/oauth/:pm_uuid/used_by/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/source/plex/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          managed: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          managed__isnull: Schema.optionalKey(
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
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/propertymappings/source/plex/',
    sValidator('json', Schema.toStandardSchemaV1(PlexSourcePropertyMappingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/source/plex/:pm_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/propertymappings/source/plex/:pm_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PlexSourcePropertyMappingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/propertymappings/source/plex/:pm_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/propertymappings/source/plex/:pm_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PatchedPlexSourcePropertyMappingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/source/plex/:pm_uuid/used_by/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/source/saml/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          managed: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          managed__isnull: Schema.optionalKey(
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
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/propertymappings/source/saml/',
    sValidator('json', Schema.toStandardSchemaV1(SAMLSourcePropertyMappingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/source/saml/:pm_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/propertymappings/source/saml/:pm_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SAMLSourcePropertyMappingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/propertymappings/source/saml/:pm_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/propertymappings/source/saml/:pm_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PatchedSAMLSourcePropertyMappingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/source/saml/:pm_uuid/used_by/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/source/scim/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          managed: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          managed__isnull: Schema.optionalKey(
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
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/propertymappings/source/scim/',
    sValidator('json', Schema.toStandardSchemaV1(SCIMSourcePropertyMappingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/source/scim/:pm_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/propertymappings/source/scim/:pm_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SCIMSourcePropertyMappingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/propertymappings/source/scim/:pm_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/propertymappings/source/scim/:pm_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PatchedSCIMSourcePropertyMappingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/source/scim/:pm_uuid/used_by/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/source/telegram/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          managed: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          managed__isnull: Schema.optionalKey(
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
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/propertymappings/source/telegram/',
    sValidator('json', Schema.toStandardSchemaV1(TelegramSourcePropertyMappingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/source/telegram/:pm_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/propertymappings/source/telegram/:pm_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TelegramSourcePropertyMappingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/propertymappings/source/telegram/:pm_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/propertymappings/source/telegram/:pm_uuid/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(PatchedTelegramSourcePropertyMappingRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/source/telegram/:pm_uuid/used_by/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
