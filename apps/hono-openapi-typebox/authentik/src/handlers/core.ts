import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ApplicationSchema,
  ApplicationEntitlementSchema,
  ApplicationEntitlementRequestSchema,
  ApplicationRequestSchema,
  AuthenticatedSessionSchema,
  BrandSchema,
  BrandRequestSchema,
  BulkDeleteSessionResponseSchema,
  CurrentBrandSchema,
  DataExportSchema,
  GroupSchema,
  GroupRequestSchema,
  ImpersonationRequestSchema,
  IntentEnumSchema,
  LinkSchema,
  ObjectAttributeSchema,
  ObjectAttributeRequestSchema,
  PaginatedApplicationEntitlementListSchema,
  PaginatedApplicationListSchema,
  PaginatedAuthenticatedSessionListSchema,
  PaginatedBrandListSchema,
  PaginatedGroupListSchema,
  PaginatedObjectAttributeListSchema,
  PaginatedRequestableTargetListSchema,
  PaginatedTokenListSchema,
  PaginatedUserConsentListSchema,
  PaginatedUserListSchema,
  PatchedApplicationEntitlementRequestSchema,
  PatchedApplicationRequestSchema,
  PatchedBrandRequestSchema,
  PatchedGroupRequestSchema,
  PatchedObjectAttributeRequestSchema,
  PatchedTokenRequestSchema,
  PatchedUserRequestSchema,
  PolicyTestResultSchema,
  SessionUserSchema,
  TokenSchema,
  TokenRequestSchema,
  TokenSetKeyRequestSchema,
  TokenViewSchema,
  TransactionApplicationRequestSchema,
  TransactionApplicationResponseSchema,
  UsedBySchema,
  UserSchema,
  UserAccountLockdownRequestSchema,
  UserAccountRequestSchema,
  UserConsentSchema,
  UserPasswordHashSetRequestSchema,
  UserPasswordSetRequestSchema,
  UserPathSchema,
  UserRecoveryEmailRequestSchema,
  UserRecoveryLinkRequestSchema,
  UserRequestSchema,
  UserServiceAccountRequestSchema,
  UserServiceAccountResponseSchema,
  UserSwitchRequestSchema,
  UserSwitchResponseSchema,
  UserTypeEnumSchema,
  GenericErrorResponseResponse,
  ValidationErrorResponseResponse,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const coreHandler = new Hono()
  .get(
    '/core/application_entitlements/',
    describeRoute({
      operationId: 'core_application_entitlements_list',
      description: 'ApplicationEntitlement Viewset',
      tags: ['core'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaginatedApplicationEntitlementListSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          app: Type.Optional(Type.String({ format: 'uuid' })),
          for_user: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          name: Type.Optional(Type.String()),
          ordering: Type.Optional(Type.String()),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pbm_uuid: Type.Optional(Type.String({ format: 'uuid' })),
          search: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/core/application_entitlements/',
    describeRoute({
      operationId: 'core_application_entitlements_create',
      description: 'ApplicationEntitlement Viewset',
      tags: ['core'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ApplicationEntitlementSchema)),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', toStandardSchemaV1(ApplicationEntitlementRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/core/application_entitlements/:pbm_uuid/',
    describeRoute({
      operationId: 'core_application_entitlements_retrieve',
      description: 'ApplicationEntitlement Viewset',
      tags: ['core'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ApplicationEntitlementSchema)),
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
      toStandardSchemaV1(Type.Object({ pbm_uuid: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/core/application_entitlements/:pbm_uuid/',
    describeRoute({
      operationId: 'core_application_entitlements_update',
      description: 'ApplicationEntitlement Viewset',
      tags: ['core'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ApplicationEntitlementSchema)),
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
      toStandardSchemaV1(Type.Object({ pbm_uuid: Type.String({ format: 'uuid' }) })),
    ),
    validator('json', toStandardSchemaV1(ApplicationEntitlementRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/core/application_entitlements/:pbm_uuid/',
    describeRoute({
      operationId: 'core_application_entitlements_destroy',
      description: 'ApplicationEntitlement Viewset',
      tags: ['core'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ pbm_uuid: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/core/application_entitlements/:pbm_uuid/',
    describeRoute({
      operationId: 'core_application_entitlements_partial_update',
      description: 'ApplicationEntitlement Viewset',
      tags: ['core'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ApplicationEntitlementSchema)),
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
      toStandardSchemaV1(Type.Object({ pbm_uuid: Type.String({ format: 'uuid' }) })),
    ),
    validator('json', toStandardSchemaV1(PatchedApplicationEntitlementRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/core/application_entitlements/:pbm_uuid/used_by/',
    describeRoute({
      operationId: 'core_application_entitlements_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['core'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(UsedBySchema))) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ pbm_uuid: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/core/application_entitlements/requestable/',
    describeRoute({
      operationId: 'core_application_entitlements_requestable_list',
      description: 'List application entitlements which the current user can request access to',
      tags: ['core'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaginatedRequestableTargetListSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          app: Type.Optional(Type.String({ format: 'uuid' })),
          for_user: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          name: Type.Optional(Type.String()),
          ordering: Type.Optional(Type.String()),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pbm_uuid: Type.Optional(Type.String({ format: 'uuid' })),
          search: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/core/applications/',
    describeRoute({
      operationId: 'core_applications_list',
      description: 'Application Viewset',
      tags: ['core'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaginatedApplicationListSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          group: Type.Optional(Type.String()),
          meta_description: Type.Optional(Type.String()),
          meta_launch_url: Type.Optional(Type.String()),
          meta_publisher: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          ordering: Type.Optional(Type.String()),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          search: Type.Optional(Type.String()),
          slug: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/core/applications/',
    describeRoute({
      operationId: 'core_applications_create',
      description: 'Application Viewset',
      tags: ['core'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApplicationSchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', toStandardSchemaV1(ApplicationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/core/applications/:slug/',
    describeRoute({
      operationId: 'core_applications_retrieve',
      description: 'Application Viewset',
      tags: ['core'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApplicationSchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          slug: Type.String({ description: 'Internal application name, used in URLs.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/core/applications/:slug/',
    describeRoute({
      operationId: 'core_applications_update',
      description: 'Application Viewset',
      tags: ['core'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApplicationSchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          slug: Type.String({ description: 'Internal application name, used in URLs.' }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ApplicationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/core/applications/:slug/',
    describeRoute({
      operationId: 'core_applications_destroy',
      description: 'Application Viewset',
      tags: ['core'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          slug: Type.String({ description: 'Internal application name, used in URLs.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/core/applications/:slug/',
    describeRoute({
      operationId: 'core_applications_partial_update',
      description: 'Application Viewset',
      tags: ['core'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApplicationSchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          slug: Type.String({ description: 'Internal application name, used in URLs.' }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(PatchedApplicationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/core/applications/:slug/check_access/',
    describeRoute({
      operationId: 'core_applications_check_access_retrieve',
      description: 'Check access to a single application by slug',
      tags: ['core'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PolicyTestResultSchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          slug: Type.String({ description: 'Internal application name, used in URLs.' }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          for_user: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/core/applications/:slug/used_by/',
    describeRoute({
      operationId: 'core_applications_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['core'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(UsedBySchema))) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          slug: Type.String({ description: 'Internal application name, used in URLs.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/core/applications/@accessible/',
    describeRoute({
      operationId: 'core_applications_accessible_list',
      description: 'List applications the user passes policies for, regardless of RBAC permissions',
      tags: ['core'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaginatedApplicationListSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          for_user: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          group: Type.Optional(Type.String()),
          meta_description: Type.Optional(Type.String()),
          meta_launch_url: Type.Optional(Type.String()),
          meta_publisher: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          only_with_launch_url: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          ordering: Type.Optional(Type.String()),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          search: Type.Optional(Type.String()),
          slug: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/core/applications/requestable/',
    describeRoute({
      operationId: 'core_applications_requestable_list',
      description: 'List applications which the current user can request access to',
      tags: ['core'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaginatedApplicationListSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          group: Type.Optional(Type.String()),
          meta_description: Type.Optional(Type.String()),
          meta_launch_url: Type.Optional(Type.String()),
          meta_publisher: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          ordering: Type.Optional(Type.String()),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          search: Type.Optional(Type.String()),
          slug: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/core/authenticated_sessions/',
    describeRoute({
      operationId: 'core_authenticated_sessions_list',
      description: 'AuthenticatedSession Viewset',
      tags: ['core'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaginatedAuthenticatedSessionListSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          ordering: Type.Optional(Type.String()),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          search: Type.Optional(Type.String()),
          session__last_ip: Type.Optional(Type.String()),
          session__last_user_agent: Type.Optional(Type.String()),
          user__username: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/core/authenticated_sessions/:uuid/',
    describeRoute({
      operationId: 'core_authenticated_sessions_retrieve',
      description: 'AuthenticatedSession Viewset',
      tags: ['core'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AuthenticatedSessionSchema)),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ uuid: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/core/authenticated_sessions/:uuid/',
    describeRoute({
      operationId: 'core_authenticated_sessions_destroy',
      description: 'AuthenticatedSession Viewset',
      tags: ['core'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ uuid: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/core/authenticated_sessions/:uuid/used_by/',
    describeRoute({
      operationId: 'core_authenticated_sessions_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['core'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(UsedBySchema))) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ uuid: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/core/authenticated_sessions/bulk_delete/',
    describeRoute({
      operationId: 'core_authenticated_sessions_bulk_delete_destroy',
      description: 'Bulk revoke all sessions for multiple users',
      tags: ['core'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BulkDeleteSessionResponseSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          user_pks: Type.Array(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/core/brands/',
    describeRoute({
      operationId: 'core_brands_list',
      description: 'Brand Viewset',
      tags: ['core'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PaginatedBrandListSchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          brand_uuid: Type.Optional(Type.String({ format: 'uuid' })),
          branding_default_flow_background: Type.Optional(Type.String()),
          branding_favicon: Type.Optional(Type.String()),
          branding_logo: Type.Optional(Type.String()),
          branding_title: Type.Optional(Type.String()),
          client_certificates: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
          default: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          domain: Type.Optional(Type.String()),
          flow_authentication: Type.Optional(Type.String({ format: 'uuid' })),
          flow_device_code: Type.Optional(Type.String({ format: 'uuid' })),
          flow_invalidation: Type.Optional(Type.String({ format: 'uuid' })),
          flow_lockdown: Type.Optional(Type.String({ format: 'uuid' })),
          flow_recovery: Type.Optional(Type.String({ format: 'uuid' })),
          flow_request: Type.Optional(Type.String({ format: 'uuid' })),
          flow_unenrollment: Type.Optional(Type.String({ format: 'uuid' })),
          flow_user_settings: Type.Optional(Type.String({ format: 'uuid' })),
          flow_user_switch: Type.Optional(Type.String({ format: 'uuid' })),
          ordering: Type.Optional(Type.String()),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          search: Type.Optional(Type.String()),
          web_certificate: Type.Optional(Type.String({ format: 'uuid' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/core/brands/',
    describeRoute({
      operationId: 'core_brands_create',
      description: 'Brand Viewset',
      tags: ['core'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(BrandSchema)) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', toStandardSchemaV1(BrandRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/core/brands/:brand_uuid/',
    describeRoute({
      operationId: 'core_brands_retrieve',
      description: 'Brand Viewset',
      tags: ['core'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(BrandSchema)) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ brand_uuid: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/core/brands/:brand_uuid/',
    describeRoute({
      operationId: 'core_brands_update',
      description: 'Brand Viewset',
      tags: ['core'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(BrandSchema)) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ brand_uuid: Type.String({ format: 'uuid' }) })),
    ),
    validator('json', toStandardSchemaV1(BrandRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/core/brands/:brand_uuid/',
    describeRoute({
      operationId: 'core_brands_destroy',
      description: 'Brand Viewset',
      tags: ['core'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ brand_uuid: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/core/brands/:brand_uuid/',
    describeRoute({
      operationId: 'core_brands_partial_update',
      description: 'Brand Viewset',
      tags: ['core'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(BrandSchema)) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ brand_uuid: Type.String({ format: 'uuid' }) })),
    ),
    validator('json', toStandardSchemaV1(PatchedBrandRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/core/brands/:brand_uuid/used_by/',
    describeRoute({
      operationId: 'core_brands_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['core'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(UsedBySchema))) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ brand_uuid: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/core/brands/current/',
    describeRoute({
      operationId: 'core_brands_current_retrieve',
      description: 'Get current brand',
      tags: ['core'],
      security: [{ authentik: [] }, {}],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CurrentBrandSchema)) },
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
    '/core/groups/',
    describeRoute({
      operationId: 'core_groups_list',
      description: 'Group Viewset',
      tags: ['core'],
      security: [{ authentik: [] }, { authentik_device_auth: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PaginatedGroupListSchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          include_children: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          include_inherited_roles: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          include_parents: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          include_users: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          is_superuser: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          members_by_pk: Type.Optional(
            Type.Array(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
          ),
          members_by_username: Type.Optional(Type.Array(Type.String())),
          name: Type.Optional(Type.String()),
          ordering: Type.Optional(Type.String()),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          search: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/core/groups/',
    describeRoute({
      operationId: 'core_groups_create',
      description: 'Group Viewset',
      tags: ['core'],
      security: [{ authentik: [] }, { authentik_device_auth: [] }],
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(GroupSchema)) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', toStandardSchemaV1(GroupRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/core/groups/:group_uuid/',
    describeRoute({
      operationId: 'core_groups_retrieve',
      description: 'Group Viewset',
      tags: ['core'],
      security: [{ authentik: [] }, { authentik_device_auth: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(GroupSchema)) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ group_uuid: Type.String({ format: 'uuid' }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          include_children: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          include_inherited_roles: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          include_parents: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          include_users: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/core/groups/:group_uuid/',
    describeRoute({
      operationId: 'core_groups_update',
      description: 'Group Viewset',
      tags: ['core'],
      security: [{ authentik: [] }, { authentik_device_auth: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(GroupSchema)) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ group_uuid: Type.String({ format: 'uuid' }) })),
    ),
    validator('json', toStandardSchemaV1(GroupRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/core/groups/:group_uuid/',
    describeRoute({
      operationId: 'core_groups_destroy',
      description: 'Group Viewset',
      tags: ['core'],
      security: [{ authentik: [] }, { authentik_device_auth: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ group_uuid: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/core/groups/:group_uuid/',
    describeRoute({
      operationId: 'core_groups_partial_update',
      description: 'Group Viewset',
      tags: ['core'],
      security: [{ authentik: [] }, { authentik_device_auth: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(GroupSchema)) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ group_uuid: Type.String({ format: 'uuid' }) })),
    ),
    validator('json', toStandardSchemaV1(PatchedGroupRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/core/groups/:group_uuid/add_user/',
    describeRoute({
      operationId: 'core_groups_add_user_create',
      description: 'Add user to group',
      tags: ['core'],
      security: [{ authentik: [] }, { authentik_device_auth: [] }],
      responses: {
        '204': { description: 'User added' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
        '404': { description: 'User not found' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ group_uuid: Type.String({ format: 'uuid' }) })),
    ),
    validator('json', toStandardSchemaV1(UserAccountRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/core/groups/:group_uuid/remove_user/',
    describeRoute({
      operationId: 'core_groups_remove_user_create',
      description: 'Remove user from group',
      tags: ['core'],
      security: [{ authentik: [] }, { authentik_device_auth: [] }],
      responses: {
        '204': { description: 'User removed' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
        '404': { description: 'User not found' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ group_uuid: Type.String({ format: 'uuid' }) })),
    ),
    validator('json', toStandardSchemaV1(UserAccountRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/core/groups/:group_uuid/used_by/',
    describeRoute({
      operationId: 'core_groups_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['core'],
      security: [{ authentik: [] }, { authentik_device_auth: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(UsedBySchema))) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ group_uuid: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/core/object_attributes/',
    describeRoute({
      operationId: 'core_object_attributes_list',
      tags: ['core'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaginatedObjectAttributeListSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          enabled: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          object_type__app_label: Type.Optional(Type.String()),
          object_type__model: Type.Optional(Type.String()),
          ordering: Type.Optional(Type.String()),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          search: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/core/object_attributes/',
    describeRoute({
      operationId: 'core_object_attributes_create',
      tags: ['core'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ObjectAttributeSchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', toStandardSchemaV1(ObjectAttributeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/core/object_attributes/:attribute_id/',
    describeRoute({
      operationId: 'core_object_attributes_retrieve',
      tags: ['core'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ObjectAttributeSchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ attribute_id: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/core/object_attributes/:attribute_id/',
    describeRoute({
      operationId: 'core_object_attributes_update',
      tags: ['core'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ObjectAttributeSchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ attribute_id: Type.String({ format: 'uuid' }) })),
    ),
    validator('json', toStandardSchemaV1(ObjectAttributeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/core/object_attributes/:attribute_id/',
    describeRoute({
      operationId: 'core_object_attributes_destroy',
      tags: ['core'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ attribute_id: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/core/object_attributes/:attribute_id/',
    describeRoute({
      operationId: 'core_object_attributes_partial_update',
      tags: ['core'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ObjectAttributeSchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ attribute_id: Type.String({ format: 'uuid' }) })),
    ),
    validator('json', toStandardSchemaV1(PatchedObjectAttributeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/core/tokens/',
    describeRoute({
      operationId: 'core_tokens_list',
      description: 'Token Viewset',
      tags: ['core'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PaginatedTokenListSchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          description: Type.Optional(Type.String()),
          expires: Type.Optional(Type.String({ format: 'date-time' })),
          expiring: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          identifier: Type.Optional(Type.String()),
          intent: Type.Optional(IntentEnumSchema),
          managed: Type.Optional(Type.String()),
          ordering: Type.Optional(Type.String()),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          search: Type.Optional(Type.String()),
          user__username: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/core/tokens/',
    describeRoute({
      operationId: 'core_tokens_create',
      description: 'Token Viewset',
      tags: ['core'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(TokenSchema)) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', toStandardSchemaV1(TokenRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/core/tokens/:identifier/',
    describeRoute({
      operationId: 'core_tokens_retrieve',
      description: 'Token Viewset',
      tags: ['core'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(TokenSchema)) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ identifier: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/core/tokens/:identifier/',
    describeRoute({
      operationId: 'core_tokens_update',
      description: 'Token Viewset',
      tags: ['core'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(TokenSchema)) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ identifier: Type.String() }))),
    validator('json', toStandardSchemaV1(TokenRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/core/tokens/:identifier/',
    describeRoute({
      operationId: 'core_tokens_destroy',
      description: 'Token Viewset',
      tags: ['core'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ identifier: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/core/tokens/:identifier/',
    describeRoute({
      operationId: 'core_tokens_partial_update',
      description: 'Token Viewset',
      tags: ['core'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(TokenSchema)) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ identifier: Type.String() }))),
    validator('json', toStandardSchemaV1(PatchedTokenRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/core/tokens/:identifier/set_key/',
    describeRoute({
      operationId: 'core_tokens_set_key_create',
      description:
        'Set token key. Action is logged as event. `authentik_core.set_token_key` permission\nis required.',
      tags: ['core'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'Successfully changed key' },
        '400': { description: 'Missing key' },
        '403': GenericErrorResponseResponse,
        '404': { description: 'Token not found or expired' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ identifier: Type.String() }))),
    validator('json', toStandardSchemaV1(TokenSetKeyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/core/tokens/:identifier/used_by/',
    describeRoute({
      operationId: 'core_tokens_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['core'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(UsedBySchema))) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ identifier: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/core/tokens/:identifier/view_key/',
    describeRoute({
      operationId: 'core_tokens_view_key_retrieve',
      description: 'Return token key and log access',
      tags: ['core'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TokenViewSchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
        '404': { description: 'Token not found or expired' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ identifier: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/core/transactional/applications/',
    describeRoute({
      operationId: 'core_transactional_applications_update',
      description: 'Convert data into a blueprint, validate it and apply it',
      tags: ['core'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TransactionApplicationResponseSchema)),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', toStandardSchemaV1(TransactionApplicationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/core/user_consent/',
    describeRoute({
      operationId: 'core_user_consent_list',
      description: 'UserConsent Viewset',
      tags: ['core'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaginatedUserConsentListSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          application: Type.Optional(Type.String({ format: 'uuid' })),
          ordering: Type.Optional(Type.String()),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          search: Type.Optional(Type.String()),
          user: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/core/user_consent/:id/',
    describeRoute({
      operationId: 'core_user_consent_retrieve',
      description: 'UserConsent Viewset',
      tags: ['core'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UserConsentSchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/core/user_consent/:id/',
    describeRoute({
      operationId: 'core_user_consent_destroy',
      description: 'UserConsent Viewset',
      tags: ['core'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/core/user_consent/:id/used_by/',
    describeRoute({
      operationId: 'core_user_consent_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['core'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(UsedBySchema))) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/core/users/',
    describeRoute({
      operationId: 'core_users_list',
      description: 'User Viewset',
      tags: ['core'],
      security: [{ authentik: [] }, { authentik_device_auth: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PaginatedUserListSchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          date_joined: Type.Optional(Type.String({ format: 'date-time' })),
          date_joined__gt: Type.Optional(Type.String({ format: 'date-time' })),
          date_joined__lt: Type.Optional(Type.String({ format: 'date-time' })),
          email: Type.Optional(Type.String()),
          groups_by_name: Type.Optional(Type.Array(Type.String())),
          groups_by_pk: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
          include_groups: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          include_roles: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          is_active: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          is_superuser: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          last_login: Type.Optional(Type.String({ format: 'date-time' })),
          last_login__gt: Type.Optional(Type.String({ format: 'date-time' })),
          last_login__isnull: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          last_login__lt: Type.Optional(Type.String({ format: 'date-time' })),
          last_updated: Type.Optional(Type.String({ format: 'date-time' })),
          last_updated__gt: Type.Optional(Type.String({ format: 'date-time' })),
          last_updated__lt: Type.Optional(Type.String({ format: 'date-time' })),
          name: Type.Optional(Type.String()),
          ordering: Type.Optional(Type.String()),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          path: Type.Optional(Type.String()),
          path_startswith: Type.Optional(Type.String()),
          roles_by_name: Type.Optional(Type.Array(Type.String())),
          roles_by_pk: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
          search: Type.Optional(Type.String()),
          type: Type.Optional(Type.Array(UserTypeEnumSchema)),
          username: Type.Optional(Type.String()),
          uuid: Type.Optional(Type.String({ format: 'uuid' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/core/users/',
    describeRoute({
      operationId: 'core_users_create',
      description: 'User Viewset',
      tags: ['core'],
      security: [{ authentik: [] }, { authentik_device_auth: [] }],
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(UserSchema)) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', toStandardSchemaV1(UserRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/core/users/:id/',
    describeRoute({
      operationId: 'core_users_retrieve',
      description: 'User Viewset',
      tags: ['core'],
      security: [{ authentik: [] }, { authentik_device_auth: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(UserSchema)) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/core/users/:id/',
    describeRoute({
      operationId: 'core_users_update',
      description: 'User Viewset',
      tags: ['core'],
      security: [{ authentik: [] }, { authentik_device_auth: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(UserSchema)) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(UserRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/core/users/:id/',
    describeRoute({
      operationId: 'core_users_destroy',
      description: 'User Viewset',
      tags: ['core'],
      security: [{ authentik: [] }, { authentik_device_auth: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/core/users/:id/',
    describeRoute({
      operationId: 'core_users_partial_update',
      description: 'User Viewset',
      tags: ['core'],
      security: [{ authentik: [] }, { authentik_device_auth: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(UserSchema)) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(PatchedUserRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/core/users/:id/impersonate/',
    describeRoute({
      operationId: 'core_users_impersonate_create',
      description: 'Impersonate a user',
      tags: ['core'],
      security: [{ authentik: [] }, { authentik_device_auth: [] }],
      responses: {
        '204': { description: 'Successfully started impersonation' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ImpersonationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/core/users/:id/recovery/',
    describeRoute({
      operationId: 'core_users_recovery_create',
      description: 'Create a temporary link that a user can use to recover their account',
      tags: ['core'],
      security: [{ authentik: [] }, { authentik_device_auth: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(LinkSchema)) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(UserRecoveryLinkRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/core/users/:id/recovery_email/',
    describeRoute({
      operationId: 'core_users_recovery_email_create',
      description:
        'Send an email with a temporary link that a user can use to recover their account',
      tags: ['core'],
      security: [{ authentik: [] }, { authentik_device_auth: [] }],
      responses: {
        '204': { description: 'Successfully sent recover email' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(UserRecoveryEmailRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/core/users/:id/set_password/',
    describeRoute({
      operationId: 'core_users_set_password_create',
      description: 'Set password for user',
      tags: ['core'],
      security: [{ authentik: [] }, { authentik_device_auth: [] }],
      responses: {
        '204': { description: 'Successfully changed password' },
        '400': { description: 'Bad request' },
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(UserPasswordSetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/core/users/:id/set_password_hash/',
    describeRoute({
      operationId: 'core_users_set_password_hash_create',
      description:
        "Set a user's password from a pre-hashed Django password value.\n\nSubmit the Django password hash in the shared ``password`` request field.\n\nThis updates authentik's local password verifier only. It does not attempt\nto propagate the password change to LDAP or Kerberos because no raw password\nis available from the request payload.",
      tags: ['core'],
      security: [{ authentik: [] }, { authentik_device_auth: [] }],
      responses: {
        '204': { description: 'Successfully changed password' },
        '400': { description: 'Bad request' },
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(UserPasswordHashSetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/core/users/:id/used_by/',
    describeRoute({
      operationId: 'core_users_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['core'],
      security: [{ authentik: [] }, { authentik_device_auth: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(UsedBySchema))) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/core/users/account_lockdown/',
    describeRoute({
      operationId: 'core_users_account_lockdown_create',
      description: 'Choose the target account, then return a flow link.',
      tags: ['core'],
      security: [{ authentik: [] }, { authentik_device_auth: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LinkSchema)),
              examples: {
                LockdownFlowURL: {
                  value: { link: 'https://example.invalid/if/flow/default-account-lockdown/' },
                  summary: 'Lockdown flow URL',
                },
              },
            },
          },
          description: '',
        },
        '400': { description: 'No lockdown flow configured or the flow is not applicable' },
        '403': { description: 'Permission denied (when targeting another user)' },
      },
    }),
    validator('json', toStandardSchemaV1(UserAccountLockdownRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/core/users/export/',
    describeRoute({
      operationId: 'core_users_export_create',
      description:
        'Create a data export for this data type. Note that the export is generated asynchronously:\nthis method returns a `DataExport` object that will initially have `completed=false` as well\nas the permanent URL to that object in the `Location` header.\nYou can poll that URL until `completed=true`, at which point the `file_url` property will\ncontain a URL to download',
      tags: ['core'],
      security: [{ authentik: [] }, { authentik_device_auth: [] }],
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DataExportSchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          date_joined: Type.Optional(Type.String({ format: 'date-time' })),
          date_joined__gt: Type.Optional(Type.String({ format: 'date-time' })),
          date_joined__lt: Type.Optional(Type.String({ format: 'date-time' })),
          email: Type.Optional(Type.String()),
          groups_by_name: Type.Optional(Type.Array(Type.String())),
          groups_by_pk: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
          is_active: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          is_superuser: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          last_login: Type.Optional(Type.String({ format: 'date-time' })),
          last_login__gt: Type.Optional(Type.String({ format: 'date-time' })),
          last_login__isnull: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          last_login__lt: Type.Optional(Type.String({ format: 'date-time' })),
          last_updated: Type.Optional(Type.String({ format: 'date-time' })),
          last_updated__gt: Type.Optional(Type.String({ format: 'date-time' })),
          last_updated__lt: Type.Optional(Type.String({ format: 'date-time' })),
          name: Type.Optional(Type.String()),
          ordering: Type.Optional(Type.String()),
          path: Type.Optional(Type.String()),
          path_startswith: Type.Optional(Type.String()),
          roles_by_name: Type.Optional(Type.Array(Type.String())),
          roles_by_pk: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
          search: Type.Optional(Type.String()),
          type: Type.Optional(Type.Array(UserTypeEnumSchema)),
          username: Type.Optional(Type.String()),
          uuid: Type.Optional(Type.String({ format: 'uuid' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/core/users/impersonate_end/',
    describeRoute({
      operationId: 'core_users_impersonate_end_retrieve',
      description: 'End Impersonation a user',
      tags: ['core'],
      security: [{ authentik: [] }, { authentik_device_auth: [] }],
      responses: {
        '204': { description: 'Successfully ended impersonation' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/core/users/me/',
    describeRoute({
      operationId: 'core_users_me_retrieve',
      description: 'Get information about current user',
      tags: ['core'],
      security: [{ authentik: [] }, { authentik_device_auth: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SessionUserSchema)) },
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
    '/core/users/paths/',
    describeRoute({
      operationId: 'core_users_paths_retrieve',
      description: 'Get all user paths',
      tags: ['core'],
      security: [{ authentik: [] }, { authentik_device_auth: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(UserPathSchema)) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('query', toStandardSchemaV1(Type.Object({ search: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/core/users/service_account/',
    describeRoute({
      operationId: 'core_users_service_account_create',
      description: 'Create a new user account that is marked as a service account',
      tags: ['core'],
      security: [{ authentik: [] }, { authentik_device_auth: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UserServiceAccountResponseSchema)),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', toStandardSchemaV1(UserServiceAccountRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/core/users/switch/',
    describeRoute({
      operationId: 'core_users_switch_create',
      description: 'Start browser user switching.',
      tags: ['core'],
      security: [{ authentik: [] }, { authentik_device_auth: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UserSwitchResponseSchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('query', toStandardSchemaV1(Type.Object({ next: Type.Optional(Type.String()) }))),
    validator('json', toStandardSchemaV1(UserSwitchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
