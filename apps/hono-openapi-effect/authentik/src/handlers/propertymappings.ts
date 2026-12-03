import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  GoogleWorkspaceProviderMappingSchema,
  GoogleWorkspaceProviderMappingRequestSchema,
  KerberosSourcePropertyMappingSchema,
  KerberosSourcePropertyMappingRequestSchema,
  LDAPSourcePropertyMappingSchema,
  LDAPSourcePropertyMappingRequestSchema,
  MicrosoftEntraProviderMappingSchema,
  MicrosoftEntraProviderMappingRequestSchema,
  NotificationWebhookMappingSchema,
  NotificationWebhookMappingRequestSchema,
  OAuthSourcePropertyMappingSchema,
  OAuthSourcePropertyMappingRequestSchema,
  PaginatedGoogleWorkspaceProviderMappingListSchema,
  PaginatedKerberosSourcePropertyMappingListSchema,
  PaginatedLDAPSourcePropertyMappingListSchema,
  PaginatedMicrosoftEntraProviderMappingListSchema,
  PaginatedNotificationWebhookMappingListSchema,
  PaginatedOAuthSourcePropertyMappingListSchema,
  PaginatedPlexSourcePropertyMappingListSchema,
  PaginatedPropertyMappingListSchema,
  PaginatedRACPropertyMappingListSchema,
  PaginatedRadiusProviderPropertyMappingListSchema,
  PaginatedSAMLPropertyMappingListSchema,
  PaginatedSAMLSourcePropertyMappingListSchema,
  PaginatedSCIMMappingListSchema,
  PaginatedSCIMSourcePropertyMappingListSchema,
  PaginatedScopeMappingListSchema,
  PaginatedTelegramSourcePropertyMappingListSchema,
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
  PlexSourcePropertyMappingSchema,
  PlexSourcePropertyMappingRequestSchema,
  PropertyMappingSchema,
  PropertyMappingTestRequestSchema,
  PropertyMappingTestResultSchema,
  RACPropertyMappingSchema,
  RACPropertyMappingRequestSchema,
  RadiusProviderPropertyMappingSchema,
  RadiusProviderPropertyMappingRequestSchema,
  SAMLPropertyMappingSchema,
  SAMLPropertyMappingRequestSchema,
  SAMLSourcePropertyMappingSchema,
  SAMLSourcePropertyMappingRequestSchema,
  SCIMMappingSchema,
  SCIMMappingRequestSchema,
  SCIMSourcePropertyMappingSchema,
  SCIMSourcePropertyMappingRequestSchema,
  ScopeMappingSchema,
  ScopeMappingRequestSchema,
  TelegramSourcePropertyMappingSchema,
  TelegramSourcePropertyMappingRequestSchema,
  TypeCreateSchema,
  UsedBySchema,
  GenericErrorResponseResponse,
  ValidationErrorResponseResponse,
} from '../components'

export const propertymappingsHandler = new Hono()
  .get(
    '/propertymappings/all/',
    describeRoute({
      operationId: 'propertymappings_all_list',
      description: 'PropertyMapping Viewset',
      tags: ['propertymappings'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedPropertyMappingListSchema)),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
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
    describeRoute({
      operationId: 'propertymappings_all_retrieve',
      description: 'PropertyMapping Viewset',
      tags: ['propertymappings'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PropertyMappingSchema)),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/propertymappings/all/:pm_uuid/',
    describeRoute({
      operationId: 'propertymappings_all_destroy',
      description: 'PropertyMapping Viewset',
      tags: ['propertymappings'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/propertymappings/all/:pm_uuid/test/',
    describeRoute({
      operationId: 'propertymappings_all_test_create',
      description: 'Test Property Mapping',
      tags: ['propertymappings'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PropertyMappingTestResultSchema)),
            },
          },
          description: '',
        },
        '400': { description: 'Invalid parameters' },
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(PropertyMappingTestRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/all/:pm_uuid/used_by/',
    describeRoute({
      operationId: 'propertymappings_all_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['propertymappings'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema))),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/all/types/',
    describeRoute({
      operationId: 'propertymappings_all_types_list',
      description: 'Get all creatable types',
      tags: ['propertymappings'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TypeCreateSchema))),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/notification/',
    describeRoute({
      operationId: 'propertymappings_notification_list',
      description: 'NotificationWebhookMapping Viewset',
      tags: ['propertymappings'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(PaginatedNotificationWebhookMappingListSchema),
              ),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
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
    describeRoute({
      operationId: 'propertymappings_notification_create',
      description: 'NotificationWebhookMapping Viewset',
      tags: ['propertymappings'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(NotificationWebhookMappingSchema)),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(NotificationWebhookMappingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/notification/:pm_uuid/',
    describeRoute({
      operationId: 'propertymappings_notification_retrieve',
      description: 'NotificationWebhookMapping Viewset',
      tags: ['propertymappings'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(NotificationWebhookMappingSchema)),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/propertymappings/notification/:pm_uuid/',
    describeRoute({
      operationId: 'propertymappings_notification_update',
      description: 'NotificationWebhookMapping Viewset',
      tags: ['propertymappings'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(NotificationWebhookMappingSchema)),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(NotificationWebhookMappingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/propertymappings/notification/:pm_uuid/',
    describeRoute({
      operationId: 'propertymappings_notification_destroy',
      description: 'NotificationWebhookMapping Viewset',
      tags: ['propertymappings'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/propertymappings/notification/:pm_uuid/',
    describeRoute({
      operationId: 'propertymappings_notification_partial_update',
      description: 'NotificationWebhookMapping Viewset',
      tags: ['propertymappings'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(NotificationWebhookMappingSchema)),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(PatchedNotificationWebhookMappingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/notification/:pm_uuid/used_by/',
    describeRoute({
      operationId: 'propertymappings_notification_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['propertymappings'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema))),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/provider/google_workspace/',
    describeRoute({
      operationId: 'propertymappings_provider_google_workspace_list',
      description: 'GoogleWorkspaceProviderMapping Viewset',
      tags: ['propertymappings'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(PaginatedGoogleWorkspaceProviderMappingListSchema),
              ),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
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
    describeRoute({
      operationId: 'propertymappings_provider_google_workspace_create',
      description: 'GoogleWorkspaceProviderMapping Viewset',
      tags: ['propertymappings'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GoogleWorkspaceProviderMappingSchema)),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(GoogleWorkspaceProviderMappingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/provider/google_workspace/:pm_uuid/',
    describeRoute({
      operationId: 'propertymappings_provider_google_workspace_retrieve',
      description: 'GoogleWorkspaceProviderMapping Viewset',
      tags: ['propertymappings'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GoogleWorkspaceProviderMappingSchema)),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/propertymappings/provider/google_workspace/:pm_uuid/',
    describeRoute({
      operationId: 'propertymappings_provider_google_workspace_update',
      description: 'GoogleWorkspaceProviderMapping Viewset',
      tags: ['propertymappings'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GoogleWorkspaceProviderMappingSchema)),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(GoogleWorkspaceProviderMappingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/propertymappings/provider/google_workspace/:pm_uuid/',
    describeRoute({
      operationId: 'propertymappings_provider_google_workspace_destroy',
      description: 'GoogleWorkspaceProviderMapping Viewset',
      tags: ['propertymappings'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/propertymappings/provider/google_workspace/:pm_uuid/',
    describeRoute({
      operationId: 'propertymappings_provider_google_workspace_partial_update',
      description: 'GoogleWorkspaceProviderMapping Viewset',
      tags: ['propertymappings'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GoogleWorkspaceProviderMappingSchema)),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(PatchedGoogleWorkspaceProviderMappingRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/provider/google_workspace/:pm_uuid/used_by/',
    describeRoute({
      operationId: 'propertymappings_provider_google_workspace_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['propertymappings'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema))),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/provider/microsoft_entra/',
    describeRoute({
      operationId: 'propertymappings_provider_microsoft_entra_list',
      description: 'MicrosoftEntraProviderMapping Viewset',
      tags: ['propertymappings'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(PaginatedMicrosoftEntraProviderMappingListSchema),
              ),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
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
    describeRoute({
      operationId: 'propertymappings_provider_microsoft_entra_create',
      description: 'MicrosoftEntraProviderMapping Viewset',
      tags: ['propertymappings'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MicrosoftEntraProviderMappingSchema)),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(MicrosoftEntraProviderMappingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/provider/microsoft_entra/:pm_uuid/',
    describeRoute({
      operationId: 'propertymappings_provider_microsoft_entra_retrieve',
      description: 'MicrosoftEntraProviderMapping Viewset',
      tags: ['propertymappings'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MicrosoftEntraProviderMappingSchema)),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/propertymappings/provider/microsoft_entra/:pm_uuid/',
    describeRoute({
      operationId: 'propertymappings_provider_microsoft_entra_update',
      description: 'MicrosoftEntraProviderMapping Viewset',
      tags: ['propertymappings'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MicrosoftEntraProviderMappingSchema)),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(MicrosoftEntraProviderMappingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/propertymappings/provider/microsoft_entra/:pm_uuid/',
    describeRoute({
      operationId: 'propertymappings_provider_microsoft_entra_destroy',
      description: 'MicrosoftEntraProviderMapping Viewset',
      tags: ['propertymappings'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/propertymappings/provider/microsoft_entra/:pm_uuid/',
    describeRoute({
      operationId: 'propertymappings_provider_microsoft_entra_partial_update',
      description: 'MicrosoftEntraProviderMapping Viewset',
      tags: ['propertymappings'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MicrosoftEntraProviderMappingSchema)),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(PatchedMicrosoftEntraProviderMappingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/provider/microsoft_entra/:pm_uuid/used_by/',
    describeRoute({
      operationId: 'propertymappings_provider_microsoft_entra_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['propertymappings'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema))),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/provider/rac/',
    describeRoute({
      operationId: 'propertymappings_provider_rac_list',
      description: 'RACPropertyMapping Viewset',
      tags: ['propertymappings'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedRACPropertyMappingListSchema)),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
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
    describeRoute({
      operationId: 'propertymappings_provider_rac_create',
      description: 'RACPropertyMapping Viewset',
      tags: ['propertymappings'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RACPropertyMappingSchema)),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(RACPropertyMappingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/provider/rac/:pm_uuid/',
    describeRoute({
      operationId: 'propertymappings_provider_rac_retrieve',
      description: 'RACPropertyMapping Viewset',
      tags: ['propertymappings'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RACPropertyMappingSchema)),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/propertymappings/provider/rac/:pm_uuid/',
    describeRoute({
      operationId: 'propertymappings_provider_rac_update',
      description: 'RACPropertyMapping Viewset',
      tags: ['propertymappings'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RACPropertyMappingSchema)),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(RACPropertyMappingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/propertymappings/provider/rac/:pm_uuid/',
    describeRoute({
      operationId: 'propertymappings_provider_rac_destroy',
      description: 'RACPropertyMapping Viewset',
      tags: ['propertymappings'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/propertymappings/provider/rac/:pm_uuid/',
    describeRoute({
      operationId: 'propertymappings_provider_rac_partial_update',
      description: 'RACPropertyMapping Viewset',
      tags: ['propertymappings'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RACPropertyMappingSchema)),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(PatchedRACPropertyMappingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/provider/rac/:pm_uuid/used_by/',
    describeRoute({
      operationId: 'propertymappings_provider_rac_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['propertymappings'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema))),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/provider/radius/',
    describeRoute({
      operationId: 'propertymappings_provider_radius_list',
      description: 'RadiusProviderPropertyMapping Viewset',
      tags: ['propertymappings'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(PaginatedRadiusProviderPropertyMappingListSchema),
              ),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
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
    describeRoute({
      operationId: 'propertymappings_provider_radius_create',
      description: 'RadiusProviderPropertyMapping Viewset',
      tags: ['propertymappings'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RadiusProviderPropertyMappingSchema)),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(RadiusProviderPropertyMappingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/provider/radius/:pm_uuid/',
    describeRoute({
      operationId: 'propertymappings_provider_radius_retrieve',
      description: 'RadiusProviderPropertyMapping Viewset',
      tags: ['propertymappings'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RadiusProviderPropertyMappingSchema)),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/propertymappings/provider/radius/:pm_uuid/',
    describeRoute({
      operationId: 'propertymappings_provider_radius_update',
      description: 'RadiusProviderPropertyMapping Viewset',
      tags: ['propertymappings'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RadiusProviderPropertyMappingSchema)),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(RadiusProviderPropertyMappingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/propertymappings/provider/radius/:pm_uuid/',
    describeRoute({
      operationId: 'propertymappings_provider_radius_destroy',
      description: 'RadiusProviderPropertyMapping Viewset',
      tags: ['propertymappings'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/propertymappings/provider/radius/:pm_uuid/',
    describeRoute({
      operationId: 'propertymappings_provider_radius_partial_update',
      description: 'RadiusProviderPropertyMapping Viewset',
      tags: ['propertymappings'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RadiusProviderPropertyMappingSchema)),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(PatchedRadiusProviderPropertyMappingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/provider/radius/:pm_uuid/used_by/',
    describeRoute({
      operationId: 'propertymappings_provider_radius_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['propertymappings'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema))),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/provider/saml/',
    describeRoute({
      operationId: 'propertymappings_provider_saml_list',
      description: 'SAMLPropertyMapping Viewset',
      tags: ['propertymappings'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedSAMLPropertyMappingListSchema)),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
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
    describeRoute({
      operationId: 'propertymappings_provider_saml_create',
      description: 'SAMLPropertyMapping Viewset',
      tags: ['propertymappings'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SAMLPropertyMappingSchema)),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(SAMLPropertyMappingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/provider/saml/:pm_uuid/',
    describeRoute({
      operationId: 'propertymappings_provider_saml_retrieve',
      description: 'SAMLPropertyMapping Viewset',
      tags: ['propertymappings'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SAMLPropertyMappingSchema)),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/propertymappings/provider/saml/:pm_uuid/',
    describeRoute({
      operationId: 'propertymappings_provider_saml_update',
      description: 'SAMLPropertyMapping Viewset',
      tags: ['propertymappings'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SAMLPropertyMappingSchema)),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(SAMLPropertyMappingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/propertymappings/provider/saml/:pm_uuid/',
    describeRoute({
      operationId: 'propertymappings_provider_saml_destroy',
      description: 'SAMLPropertyMapping Viewset',
      tags: ['propertymappings'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/propertymappings/provider/saml/:pm_uuid/',
    describeRoute({
      operationId: 'propertymappings_provider_saml_partial_update',
      description: 'SAMLPropertyMapping Viewset',
      tags: ['propertymappings'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SAMLPropertyMappingSchema)),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(PatchedSAMLPropertyMappingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/provider/saml/:pm_uuid/used_by/',
    describeRoute({
      operationId: 'propertymappings_provider_saml_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['propertymappings'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema))),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/provider/scim/',
    describeRoute({
      operationId: 'propertymappings_provider_scim_list',
      description: 'SCIMMapping Viewset',
      tags: ['propertymappings'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedSCIMMappingListSchema)),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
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
    describeRoute({
      operationId: 'propertymappings_provider_scim_create',
      description: 'SCIMMapping Viewset',
      tags: ['propertymappings'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SCIMMappingSchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(SCIMMappingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/provider/scim/:pm_uuid/',
    describeRoute({
      operationId: 'propertymappings_provider_scim_retrieve',
      description: 'SCIMMapping Viewset',
      tags: ['propertymappings'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SCIMMappingSchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/propertymappings/provider/scim/:pm_uuid/',
    describeRoute({
      operationId: 'propertymappings_provider_scim_update',
      description: 'SCIMMapping Viewset',
      tags: ['propertymappings'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SCIMMappingSchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(SCIMMappingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/propertymappings/provider/scim/:pm_uuid/',
    describeRoute({
      operationId: 'propertymappings_provider_scim_destroy',
      description: 'SCIMMapping Viewset',
      tags: ['propertymappings'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/propertymappings/provider/scim/:pm_uuid/',
    describeRoute({
      operationId: 'propertymappings_provider_scim_partial_update',
      description: 'SCIMMapping Viewset',
      tags: ['propertymappings'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SCIMMappingSchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(PatchedSCIMMappingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/provider/scim/:pm_uuid/used_by/',
    describeRoute({
      operationId: 'propertymappings_provider_scim_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['propertymappings'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema))),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/provider/scope/',
    describeRoute({
      operationId: 'propertymappings_provider_scope_list',
      description: 'ScopeMapping Viewset',
      tags: ['propertymappings'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedScopeMappingListSchema)),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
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
    describeRoute({
      operationId: 'propertymappings_provider_scope_create',
      description: 'ScopeMapping Viewset',
      tags: ['propertymappings'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ScopeMappingSchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ScopeMappingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/provider/scope/:pm_uuid/',
    describeRoute({
      operationId: 'propertymappings_provider_scope_retrieve',
      description: 'ScopeMapping Viewset',
      tags: ['propertymappings'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ScopeMappingSchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/propertymappings/provider/scope/:pm_uuid/',
    describeRoute({
      operationId: 'propertymappings_provider_scope_update',
      description: 'ScopeMapping Viewset',
      tags: ['propertymappings'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ScopeMappingSchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(ScopeMappingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/propertymappings/provider/scope/:pm_uuid/',
    describeRoute({
      operationId: 'propertymappings_provider_scope_destroy',
      description: 'ScopeMapping Viewset',
      tags: ['propertymappings'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/propertymappings/provider/scope/:pm_uuid/',
    describeRoute({
      operationId: 'propertymappings_provider_scope_partial_update',
      description: 'ScopeMapping Viewset',
      tags: ['propertymappings'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ScopeMappingSchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(PatchedScopeMappingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/provider/scope/:pm_uuid/used_by/',
    describeRoute({
      operationId: 'propertymappings_provider_scope_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['propertymappings'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema))),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/source/kerberos/',
    describeRoute({
      operationId: 'propertymappings_source_kerberos_list',
      description: 'KerberosSource PropertyMapping Viewset',
      tags: ['propertymappings'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(PaginatedKerberosSourcePropertyMappingListSchema),
              ),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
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
    describeRoute({
      operationId: 'propertymappings_source_kerberos_create',
      description: 'KerberosSource PropertyMapping Viewset',
      tags: ['propertymappings'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(KerberosSourcePropertyMappingSchema)),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(KerberosSourcePropertyMappingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/source/kerberos/:pm_uuid/',
    describeRoute({
      operationId: 'propertymappings_source_kerberos_retrieve',
      description: 'KerberosSource PropertyMapping Viewset',
      tags: ['propertymappings'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(KerberosSourcePropertyMappingSchema)),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/propertymappings/source/kerberos/:pm_uuid/',
    describeRoute({
      operationId: 'propertymappings_source_kerberos_update',
      description: 'KerberosSource PropertyMapping Viewset',
      tags: ['propertymappings'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(KerberosSourcePropertyMappingSchema)),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(KerberosSourcePropertyMappingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/propertymappings/source/kerberos/:pm_uuid/',
    describeRoute({
      operationId: 'propertymappings_source_kerberos_destroy',
      description: 'KerberosSource PropertyMapping Viewset',
      tags: ['propertymappings'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/propertymappings/source/kerberos/:pm_uuid/',
    describeRoute({
      operationId: 'propertymappings_source_kerberos_partial_update',
      description: 'KerberosSource PropertyMapping Viewset',
      tags: ['propertymappings'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(KerberosSourcePropertyMappingSchema)),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(PatchedKerberosSourcePropertyMappingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/source/kerberos/:pm_uuid/used_by/',
    describeRoute({
      operationId: 'propertymappings_source_kerberos_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['propertymappings'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema))),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/source/ldap/',
    describeRoute({
      operationId: 'propertymappings_source_ldap_list',
      description: 'LDAP PropertyMapping Viewset',
      tags: ['propertymappings'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(PaginatedLDAPSourcePropertyMappingListSchema),
              ),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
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
    describeRoute({
      operationId: 'propertymappings_source_ldap_create',
      description: 'LDAP PropertyMapping Viewset',
      tags: ['propertymappings'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LDAPSourcePropertyMappingSchema)),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(LDAPSourcePropertyMappingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/source/ldap/:pm_uuid/',
    describeRoute({
      operationId: 'propertymappings_source_ldap_retrieve',
      description: 'LDAP PropertyMapping Viewset',
      tags: ['propertymappings'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LDAPSourcePropertyMappingSchema)),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/propertymappings/source/ldap/:pm_uuid/',
    describeRoute({
      operationId: 'propertymappings_source_ldap_update',
      description: 'LDAP PropertyMapping Viewset',
      tags: ['propertymappings'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LDAPSourcePropertyMappingSchema)),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(LDAPSourcePropertyMappingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/propertymappings/source/ldap/:pm_uuid/',
    describeRoute({
      operationId: 'propertymappings_source_ldap_destroy',
      description: 'LDAP PropertyMapping Viewset',
      tags: ['propertymappings'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/propertymappings/source/ldap/:pm_uuid/',
    describeRoute({
      operationId: 'propertymappings_source_ldap_partial_update',
      description: 'LDAP PropertyMapping Viewset',
      tags: ['propertymappings'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LDAPSourcePropertyMappingSchema)),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(PatchedLDAPSourcePropertyMappingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/source/ldap/:pm_uuid/used_by/',
    describeRoute({
      operationId: 'propertymappings_source_ldap_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['propertymappings'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema))),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/source/oauth/',
    describeRoute({
      operationId: 'propertymappings_source_oauth_list',
      description: 'OAuthSourcePropertyMapping Viewset',
      tags: ['propertymappings'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(PaginatedOAuthSourcePropertyMappingListSchema),
              ),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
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
    describeRoute({
      operationId: 'propertymappings_source_oauth_create',
      description: 'OAuthSourcePropertyMapping Viewset',
      tags: ['propertymappings'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OAuthSourcePropertyMappingSchema)),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(OAuthSourcePropertyMappingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/source/oauth/:pm_uuid/',
    describeRoute({
      operationId: 'propertymappings_source_oauth_retrieve',
      description: 'OAuthSourcePropertyMapping Viewset',
      tags: ['propertymappings'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OAuthSourcePropertyMappingSchema)),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/propertymappings/source/oauth/:pm_uuid/',
    describeRoute({
      operationId: 'propertymappings_source_oauth_update',
      description: 'OAuthSourcePropertyMapping Viewset',
      tags: ['propertymappings'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OAuthSourcePropertyMappingSchema)),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(OAuthSourcePropertyMappingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/propertymappings/source/oauth/:pm_uuid/',
    describeRoute({
      operationId: 'propertymappings_source_oauth_destroy',
      description: 'OAuthSourcePropertyMapping Viewset',
      tags: ['propertymappings'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/propertymappings/source/oauth/:pm_uuid/',
    describeRoute({
      operationId: 'propertymappings_source_oauth_partial_update',
      description: 'OAuthSourcePropertyMapping Viewset',
      tags: ['propertymappings'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OAuthSourcePropertyMappingSchema)),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(PatchedOAuthSourcePropertyMappingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/source/oauth/:pm_uuid/used_by/',
    describeRoute({
      operationId: 'propertymappings_source_oauth_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['propertymappings'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema))),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/source/plex/',
    describeRoute({
      operationId: 'propertymappings_source_plex_list',
      description: 'PlexSourcePropertyMapping Viewset',
      tags: ['propertymappings'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(PaginatedPlexSourcePropertyMappingListSchema),
              ),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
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
    describeRoute({
      operationId: 'propertymappings_source_plex_create',
      description: 'PlexSourcePropertyMapping Viewset',
      tags: ['propertymappings'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PlexSourcePropertyMappingSchema)),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(PlexSourcePropertyMappingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/source/plex/:pm_uuid/',
    describeRoute({
      operationId: 'propertymappings_source_plex_retrieve',
      description: 'PlexSourcePropertyMapping Viewset',
      tags: ['propertymappings'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PlexSourcePropertyMappingSchema)),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/propertymappings/source/plex/:pm_uuid/',
    describeRoute({
      operationId: 'propertymappings_source_plex_update',
      description: 'PlexSourcePropertyMapping Viewset',
      tags: ['propertymappings'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PlexSourcePropertyMappingSchema)),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(PlexSourcePropertyMappingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/propertymappings/source/plex/:pm_uuid/',
    describeRoute({
      operationId: 'propertymappings_source_plex_destroy',
      description: 'PlexSourcePropertyMapping Viewset',
      tags: ['propertymappings'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/propertymappings/source/plex/:pm_uuid/',
    describeRoute({
      operationId: 'propertymappings_source_plex_partial_update',
      description: 'PlexSourcePropertyMapping Viewset',
      tags: ['propertymappings'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PlexSourcePropertyMappingSchema)),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(PatchedPlexSourcePropertyMappingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/source/plex/:pm_uuid/used_by/',
    describeRoute({
      operationId: 'propertymappings_source_plex_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['propertymappings'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema))),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/source/saml/',
    describeRoute({
      operationId: 'propertymappings_source_saml_list',
      description: 'SAMLSourcePropertyMapping Viewset',
      tags: ['propertymappings'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(PaginatedSAMLSourcePropertyMappingListSchema),
              ),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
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
    describeRoute({
      operationId: 'propertymappings_source_saml_create',
      description: 'SAMLSourcePropertyMapping Viewset',
      tags: ['propertymappings'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SAMLSourcePropertyMappingSchema)),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(SAMLSourcePropertyMappingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/source/saml/:pm_uuid/',
    describeRoute({
      operationId: 'propertymappings_source_saml_retrieve',
      description: 'SAMLSourcePropertyMapping Viewset',
      tags: ['propertymappings'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SAMLSourcePropertyMappingSchema)),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/propertymappings/source/saml/:pm_uuid/',
    describeRoute({
      operationId: 'propertymappings_source_saml_update',
      description: 'SAMLSourcePropertyMapping Viewset',
      tags: ['propertymappings'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SAMLSourcePropertyMappingSchema)),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(SAMLSourcePropertyMappingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/propertymappings/source/saml/:pm_uuid/',
    describeRoute({
      operationId: 'propertymappings_source_saml_destroy',
      description: 'SAMLSourcePropertyMapping Viewset',
      tags: ['propertymappings'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/propertymappings/source/saml/:pm_uuid/',
    describeRoute({
      operationId: 'propertymappings_source_saml_partial_update',
      description: 'SAMLSourcePropertyMapping Viewset',
      tags: ['propertymappings'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SAMLSourcePropertyMappingSchema)),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(PatchedSAMLSourcePropertyMappingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/source/saml/:pm_uuid/used_by/',
    describeRoute({
      operationId: 'propertymappings_source_saml_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['propertymappings'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema))),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/source/scim/',
    describeRoute({
      operationId: 'propertymappings_source_scim_list',
      description: 'SCIMSourcePropertyMapping Viewset',
      tags: ['propertymappings'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(PaginatedSCIMSourcePropertyMappingListSchema),
              ),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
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
    describeRoute({
      operationId: 'propertymappings_source_scim_create',
      description: 'SCIMSourcePropertyMapping Viewset',
      tags: ['propertymappings'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SCIMSourcePropertyMappingSchema)),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(SCIMSourcePropertyMappingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/source/scim/:pm_uuid/',
    describeRoute({
      operationId: 'propertymappings_source_scim_retrieve',
      description: 'SCIMSourcePropertyMapping Viewset',
      tags: ['propertymappings'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SCIMSourcePropertyMappingSchema)),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/propertymappings/source/scim/:pm_uuid/',
    describeRoute({
      operationId: 'propertymappings_source_scim_update',
      description: 'SCIMSourcePropertyMapping Viewset',
      tags: ['propertymappings'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SCIMSourcePropertyMappingSchema)),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(SCIMSourcePropertyMappingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/propertymappings/source/scim/:pm_uuid/',
    describeRoute({
      operationId: 'propertymappings_source_scim_destroy',
      description: 'SCIMSourcePropertyMapping Viewset',
      tags: ['propertymappings'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/propertymappings/source/scim/:pm_uuid/',
    describeRoute({
      operationId: 'propertymappings_source_scim_partial_update',
      description: 'SCIMSourcePropertyMapping Viewset',
      tags: ['propertymappings'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SCIMSourcePropertyMappingSchema)),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(PatchedSCIMSourcePropertyMappingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/source/scim/:pm_uuid/used_by/',
    describeRoute({
      operationId: 'propertymappings_source_scim_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['propertymappings'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema))),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/source/telegram/',
    describeRoute({
      operationId: 'propertymappings_source_telegram_list',
      description: 'TelegramSourcePropertyMapping Viewset',
      tags: ['propertymappings'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(PaginatedTelegramSourcePropertyMappingListSchema),
              ),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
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
    describeRoute({
      operationId: 'propertymappings_source_telegram_create',
      description: 'TelegramSourcePropertyMapping Viewset',
      tags: ['propertymappings'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TelegramSourcePropertyMappingSchema)),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(TelegramSourcePropertyMappingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/source/telegram/:pm_uuid/',
    describeRoute({
      operationId: 'propertymappings_source_telegram_retrieve',
      description: 'TelegramSourcePropertyMapping Viewset',
      tags: ['propertymappings'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TelegramSourcePropertyMappingSchema)),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/propertymappings/source/telegram/:pm_uuid/',
    describeRoute({
      operationId: 'propertymappings_source_telegram_update',
      description: 'TelegramSourcePropertyMapping Viewset',
      tags: ['propertymappings'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TelegramSourcePropertyMappingSchema)),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(TelegramSourcePropertyMappingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/propertymappings/source/telegram/:pm_uuid/',
    describeRoute({
      operationId: 'propertymappings_source_telegram_destroy',
      description: 'TelegramSourcePropertyMapping Viewset',
      tags: ['propertymappings'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/propertymappings/source/telegram/:pm_uuid/',
    describeRoute({
      operationId: 'propertymappings_source_telegram_partial_update',
      description: 'TelegramSourcePropertyMapping Viewset',
      tags: ['propertymappings'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TelegramSourcePropertyMappingSchema)),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(PatchedTelegramSourcePropertyMappingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/propertymappings/source/telegram/:pm_uuid/used_by/',
    describeRoute({
      operationId: 'propertymappings_source_telegram_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['propertymappings'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema))),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pm_uuid: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
