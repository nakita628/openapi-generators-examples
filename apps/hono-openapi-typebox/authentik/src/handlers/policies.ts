import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CacheSchema,
  DetailedCountrySchema,
  DummyPolicySchema,
  DummyPolicyRequestSchema,
  EventActionsSchema,
  EventMatcherPolicySchema,
  EventMatcherPolicyRequestSchema,
  ExpressionPolicySchema,
  ExpressionPolicyRequestSchema,
  GeoIPPolicySchema,
  GeoIPPolicyRequestSchema,
  PaginatedDummyPolicyListSchema,
  PaginatedEventMatcherPolicyListSchema,
  PaginatedExpressionPolicyListSchema,
  PaginatedGeoIPPolicyListSchema,
  PaginatedPasswordExpiryPolicyListSchema,
  PaginatedPasswordPolicyListSchema,
  PaginatedPolicyBindingListSchema,
  PaginatedPolicyListSchema,
  PaginatedReputationListSchema,
  PaginatedReputationPolicyListSchema,
  PaginatedUniquePasswordPolicyListSchema,
  PasswordExpiryPolicySchema,
  PasswordExpiryPolicyRequestSchema,
  PasswordPolicySchema,
  PasswordPolicyRequestSchema,
  PatchedDummyPolicyRequestSchema,
  PatchedEventMatcherPolicyRequestSchema,
  PatchedExpressionPolicyRequestSchema,
  PatchedGeoIPPolicyRequestSchema,
  PatchedPasswordExpiryPolicyRequestSchema,
  PatchedPasswordPolicyRequestSchema,
  PatchedPolicyBindingRequestSchema,
  PatchedReputationPolicyRequestSchema,
  PatchedUniquePasswordPolicyRequestSchema,
  PolicySchema,
  PolicyBindingSchema,
  PolicyBindingRequestSchema,
  PolicyTestRequestSchema,
  PolicyTestResultSchema,
  ReputationSchema,
  ReputationPolicySchema,
  ReputationPolicyRequestSchema,
  TypeCreateSchema,
  UniquePasswordPolicySchema,
  UniquePasswordPolicyRequestSchema,
  UsedBySchema,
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

export const policiesHandler = new Hono()
  .get(
    '/policies/all/',
    describeRoute({
      operationId: 'policies_all_list',
      description: 'Policy Viewset',
      tags: ['policies'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PaginatedPolicyListSchema)) },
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
          bindings__isnull: Type.Optional(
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
          promptstage__isnull: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          search: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/policies/all/:policy_uuid/',
    describeRoute({
      operationId: 'policies_all_retrieve',
      description: 'Policy Viewset',
      tags: ['policies'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(PolicySchema)) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ policy_uuid: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/policies/all/:policy_uuid/',
    describeRoute({
      operationId: 'policies_all_destroy',
      description: 'Policy Viewset',
      tags: ['policies'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ policy_uuid: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/policies/all/:policy_uuid/test/',
    describeRoute({
      operationId: 'policies_all_test_create',
      description: 'Test policy',
      tags: ['policies'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PolicyTestResultSchema)) },
          },
          description: '',
        },
        '400': { description: 'Invalid parameters' },
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ policy_uuid: Type.String({ format: 'uuid' }) })),
    ),
    validator('json', toStandardSchemaV1(PolicyTestRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/policies/all/:policy_uuid/used_by/',
    describeRoute({
      operationId: 'policies_all_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['policies'],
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
      toStandardSchemaV1(Type.Object({ policy_uuid: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/policies/all/cache_clear/',
    describeRoute({
      operationId: 'policies_all_cache_clear_create',
      description: 'Clear policy cache',
      tags: ['policies'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'Successfully cleared cache' },
        '400': { description: 'Bad request' },
        '403': GenericErrorResponseResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/policies/all/cache_info/',
    describeRoute({
      operationId: 'policies_all_cache_info_retrieve',
      description: 'Info about cached policies',
      tags: ['policies'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(CacheSchema)) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/policies/all/types/',
    describeRoute({
      operationId: 'policies_all_types_list',
      description: 'Get all creatable types',
      tags: ['policies'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(TypeCreateSchema))),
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
    '/policies/bindings/',
    describeRoute({
      operationId: 'policies_bindings_list',
      description: 'PolicyBinding Viewset',
      tags: ['policies'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaginatedPolicyBindingListSchema)),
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
          order: Type.Optional(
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
          policy: Type.Optional(Type.String({ format: 'uuid' })),
          policy__isnull: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          search: Type.Optional(Type.String()),
          target: Type.Optional(Type.String({ format: 'uuid' })),
          target_in: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
          timeout: Type.Optional(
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
  .post(
    '/policies/bindings/',
    describeRoute({
      operationId: 'policies_bindings_create',
      description: 'PolicyBinding Viewset',
      tags: ['policies'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PolicyBindingSchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', toStandardSchemaV1(PolicyBindingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/policies/bindings/:policy_binding_uuid/',
    describeRoute({
      operationId: 'policies_bindings_retrieve',
      description: 'PolicyBinding Viewset',
      tags: ['policies'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PolicyBindingSchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ policy_binding_uuid: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/policies/bindings/:policy_binding_uuid/',
    describeRoute({
      operationId: 'policies_bindings_update',
      description: 'PolicyBinding Viewset',
      tags: ['policies'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PolicyBindingSchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ policy_binding_uuid: Type.String({ format: 'uuid' }) })),
    ),
    validator('json', toStandardSchemaV1(PolicyBindingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/policies/bindings/:policy_binding_uuid/',
    describeRoute({
      operationId: 'policies_bindings_destroy',
      description: 'PolicyBinding Viewset',
      tags: ['policies'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ policy_binding_uuid: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/policies/bindings/:policy_binding_uuid/',
    describeRoute({
      operationId: 'policies_bindings_partial_update',
      description: 'PolicyBinding Viewset',
      tags: ['policies'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PolicyBindingSchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ policy_binding_uuid: Type.String({ format: 'uuid' }) })),
    ),
    validator('json', toStandardSchemaV1(PatchedPolicyBindingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/policies/bindings/:policy_binding_uuid/used_by/',
    describeRoute({
      operationId: 'policies_bindings_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['policies'],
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
      toStandardSchemaV1(Type.Object({ policy_binding_uuid: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/policies/dummy/',
    describeRoute({
      operationId: 'policies_dummy_list',
      description: 'Dummy Viewset',
      tags: ['policies'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaginatedDummyPolicyListSchema)),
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
          created: Type.Optional(Type.String({ format: 'date-time' })),
          execution_logging: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          last_updated: Type.Optional(Type.String({ format: 'date-time' })),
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
          policy_uuid: Type.Optional(Type.String({ format: 'uuid' })),
          result: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          search: Type.Optional(Type.String()),
          wait_max: Type.Optional(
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
          wait_min: Type.Optional(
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
  .post(
    '/policies/dummy/',
    describeRoute({
      operationId: 'policies_dummy_create',
      description: 'Dummy Viewset',
      tags: ['policies'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DummyPolicySchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', toStandardSchemaV1(DummyPolicyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/policies/dummy/:policy_uuid/',
    describeRoute({
      operationId: 'policies_dummy_retrieve',
      description: 'Dummy Viewset',
      tags: ['policies'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DummyPolicySchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ policy_uuid: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/policies/dummy/:policy_uuid/',
    describeRoute({
      operationId: 'policies_dummy_update',
      description: 'Dummy Viewset',
      tags: ['policies'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DummyPolicySchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ policy_uuid: Type.String({ format: 'uuid' }) })),
    ),
    validator('json', toStandardSchemaV1(DummyPolicyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/policies/dummy/:policy_uuid/',
    describeRoute({
      operationId: 'policies_dummy_destroy',
      description: 'Dummy Viewset',
      tags: ['policies'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ policy_uuid: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/policies/dummy/:policy_uuid/',
    describeRoute({
      operationId: 'policies_dummy_partial_update',
      description: 'Dummy Viewset',
      tags: ['policies'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DummyPolicySchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ policy_uuid: Type.String({ format: 'uuid' }) })),
    ),
    validator('json', toStandardSchemaV1(PatchedDummyPolicyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/policies/dummy/:policy_uuid/used_by/',
    describeRoute({
      operationId: 'policies_dummy_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['policies'],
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
      toStandardSchemaV1(Type.Object({ policy_uuid: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/policies/event_matcher/',
    describeRoute({
      operationId: 'policies_event_matcher_list',
      description: 'Event Matcher Policy Viewset',
      tags: ['policies'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaginatedEventMatcherPolicyListSchema)),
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
          action: Type.Optional(Type.Union([EventActionsSchema, Type.Null()])),
          app: Type.Optional(Type.String()),
          client_ip: Type.Optional(Type.String()),
          created: Type.Optional(Type.String({ format: 'date-time' })),
          execution_logging: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          last_updated: Type.Optional(Type.String({ format: 'date-time' })),
          model: Type.Optional(Type.String()),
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
          policy_uuid: Type.Optional(Type.String({ format: 'uuid' })),
          query: Type.Optional(Type.String()),
          search: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/policies/event_matcher/',
    describeRoute({
      operationId: 'policies_event_matcher_create',
      description: 'Event Matcher Policy Viewset',
      tags: ['policies'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EventMatcherPolicySchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', toStandardSchemaV1(EventMatcherPolicyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/policies/event_matcher/:policy_uuid/',
    describeRoute({
      operationId: 'policies_event_matcher_retrieve',
      description: 'Event Matcher Policy Viewset',
      tags: ['policies'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EventMatcherPolicySchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ policy_uuid: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/policies/event_matcher/:policy_uuid/',
    describeRoute({
      operationId: 'policies_event_matcher_update',
      description: 'Event Matcher Policy Viewset',
      tags: ['policies'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EventMatcherPolicySchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ policy_uuid: Type.String({ format: 'uuid' }) })),
    ),
    validator('json', toStandardSchemaV1(EventMatcherPolicyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/policies/event_matcher/:policy_uuid/',
    describeRoute({
      operationId: 'policies_event_matcher_destroy',
      description: 'Event Matcher Policy Viewset',
      tags: ['policies'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ policy_uuid: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/policies/event_matcher/:policy_uuid/',
    describeRoute({
      operationId: 'policies_event_matcher_partial_update',
      description: 'Event Matcher Policy Viewset',
      tags: ['policies'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EventMatcherPolicySchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ policy_uuid: Type.String({ format: 'uuid' }) })),
    ),
    validator('json', toStandardSchemaV1(PatchedEventMatcherPolicyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/policies/event_matcher/:policy_uuid/used_by/',
    describeRoute({
      operationId: 'policies_event_matcher_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['policies'],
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
      toStandardSchemaV1(Type.Object({ policy_uuid: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/policies/expression/',
    describeRoute({
      operationId: 'policies_expression_list',
      description: 'Source Viewset',
      tags: ['policies'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaginatedExpressionPolicyListSchema)),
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
          created: Type.Optional(Type.String({ format: 'date-time' })),
          execution_logging: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          expression: Type.Optional(Type.String()),
          last_updated: Type.Optional(Type.String({ format: 'date-time' })),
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
          policy_uuid: Type.Optional(Type.String({ format: 'uuid' })),
          search: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/policies/expression/',
    describeRoute({
      operationId: 'policies_expression_create',
      description: 'Source Viewset',
      tags: ['policies'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ExpressionPolicySchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', toStandardSchemaV1(ExpressionPolicyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/policies/expression/:policy_uuid/',
    describeRoute({
      operationId: 'policies_expression_retrieve',
      description: 'Source Viewset',
      tags: ['policies'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ExpressionPolicySchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ policy_uuid: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/policies/expression/:policy_uuid/',
    describeRoute({
      operationId: 'policies_expression_update',
      description: 'Source Viewset',
      tags: ['policies'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ExpressionPolicySchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ policy_uuid: Type.String({ format: 'uuid' }) })),
    ),
    validator('json', toStandardSchemaV1(ExpressionPolicyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/policies/expression/:policy_uuid/',
    describeRoute({
      operationId: 'policies_expression_destroy',
      description: 'Source Viewset',
      tags: ['policies'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ policy_uuid: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/policies/expression/:policy_uuid/',
    describeRoute({
      operationId: 'policies_expression_partial_update',
      description: 'Source Viewset',
      tags: ['policies'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ExpressionPolicySchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ policy_uuid: Type.String({ format: 'uuid' }) })),
    ),
    validator('json', toStandardSchemaV1(PatchedExpressionPolicyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/policies/expression/:policy_uuid/used_by/',
    describeRoute({
      operationId: 'policies_expression_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['policies'],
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
      toStandardSchemaV1(Type.Object({ policy_uuid: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/policies/geoip/',
    describeRoute({
      operationId: 'policies_geoip_list',
      description: 'GeoIP Viewset',
      tags: ['policies'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaginatedGeoIPPolicyListSchema)),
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
    '/policies/geoip/',
    describeRoute({
      operationId: 'policies_geoip_create',
      description: 'GeoIP Viewset',
      tags: ['policies'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GeoIPPolicySchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', toStandardSchemaV1(GeoIPPolicyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/policies/geoip/:policy_uuid/',
    describeRoute({
      operationId: 'policies_geoip_retrieve',
      description: 'GeoIP Viewset',
      tags: ['policies'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GeoIPPolicySchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ policy_uuid: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/policies/geoip/:policy_uuid/',
    describeRoute({
      operationId: 'policies_geoip_update',
      description: 'GeoIP Viewset',
      tags: ['policies'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GeoIPPolicySchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ policy_uuid: Type.String({ format: 'uuid' }) })),
    ),
    validator('json', toStandardSchemaV1(GeoIPPolicyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/policies/geoip/:policy_uuid/',
    describeRoute({
      operationId: 'policies_geoip_destroy',
      description: 'GeoIP Viewset',
      tags: ['policies'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ policy_uuid: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/policies/geoip/:policy_uuid/',
    describeRoute({
      operationId: 'policies_geoip_partial_update',
      description: 'GeoIP Viewset',
      tags: ['policies'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GeoIPPolicySchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ policy_uuid: Type.String({ format: 'uuid' }) })),
    ),
    validator('json', toStandardSchemaV1(PatchedGeoIPPolicyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/policies/geoip/:policy_uuid/used_by/',
    describeRoute({
      operationId: 'policies_geoip_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['policies'],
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
      toStandardSchemaV1(Type.Object({ policy_uuid: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/policies/geoip_iso3166/',
    describeRoute({
      operationId: 'policies_geoip_iso3166_list',
      description: 'Get all countries in ISO-3166-1',
      tags: ['policies'],
      security: [{ authentik: [] }, {}],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(DetailedCountrySchema))),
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
    '/policies/password/',
    describeRoute({
      operationId: 'policies_password_list',
      description: 'Password Policy Viewset',
      tags: ['policies'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaginatedPasswordPolicyListSchema)),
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
          amount_digits: Type.Optional(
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
          amount_lowercase: Type.Optional(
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
          amount_symbols: Type.Optional(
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
          amount_uppercase: Type.Optional(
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
          check_have_i_been_pwned: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          check_static_rules: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          check_zxcvbn: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          created: Type.Optional(Type.String({ format: 'date-time' })),
          error_message: Type.Optional(Type.String()),
          execution_logging: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          hibp_allowed_count: Type.Optional(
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
          last_updated: Type.Optional(Type.String({ format: 'date-time' })),
          length_min: Type.Optional(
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
          password_field: Type.Optional(Type.String()),
          policy_uuid: Type.Optional(Type.String({ format: 'uuid' })),
          search: Type.Optional(Type.String()),
          symbol_charset: Type.Optional(Type.String()),
          zxcvbn_score_threshold: Type.Optional(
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
  .post(
    '/policies/password/',
    describeRoute({
      operationId: 'policies_password_create',
      description: 'Password Policy Viewset',
      tags: ['policies'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PasswordPolicySchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', toStandardSchemaV1(PasswordPolicyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/policies/password/:policy_uuid/',
    describeRoute({
      operationId: 'policies_password_retrieve',
      description: 'Password Policy Viewset',
      tags: ['policies'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PasswordPolicySchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ policy_uuid: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/policies/password/:policy_uuid/',
    describeRoute({
      operationId: 'policies_password_update',
      description: 'Password Policy Viewset',
      tags: ['policies'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PasswordPolicySchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ policy_uuid: Type.String({ format: 'uuid' }) })),
    ),
    validator('json', toStandardSchemaV1(PasswordPolicyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/policies/password/:policy_uuid/',
    describeRoute({
      operationId: 'policies_password_destroy',
      description: 'Password Policy Viewset',
      tags: ['policies'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ policy_uuid: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/policies/password/:policy_uuid/',
    describeRoute({
      operationId: 'policies_password_partial_update',
      description: 'Password Policy Viewset',
      tags: ['policies'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PasswordPolicySchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ policy_uuid: Type.String({ format: 'uuid' }) })),
    ),
    validator('json', toStandardSchemaV1(PatchedPasswordPolicyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/policies/password/:policy_uuid/used_by/',
    describeRoute({
      operationId: 'policies_password_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['policies'],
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
      toStandardSchemaV1(Type.Object({ policy_uuid: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/policies/password_expiry/',
    describeRoute({
      operationId: 'policies_password_expiry_list',
      description: 'Password Expiry Viewset',
      tags: ['policies'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaginatedPasswordExpiryPolicyListSchema)),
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
          created: Type.Optional(Type.String({ format: 'date-time' })),
          days: Type.Optional(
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
          deny_only: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          execution_logging: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          last_updated: Type.Optional(Type.String({ format: 'date-time' })),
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
          policy_uuid: Type.Optional(Type.String({ format: 'uuid' })),
          search: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/policies/password_expiry/',
    describeRoute({
      operationId: 'policies_password_expiry_create',
      description: 'Password Expiry Viewset',
      tags: ['policies'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PasswordExpiryPolicySchema)),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', toStandardSchemaV1(PasswordExpiryPolicyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/policies/password_expiry/:policy_uuid/',
    describeRoute({
      operationId: 'policies_password_expiry_retrieve',
      description: 'Password Expiry Viewset',
      tags: ['policies'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PasswordExpiryPolicySchema)),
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
      toStandardSchemaV1(Type.Object({ policy_uuid: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/policies/password_expiry/:policy_uuid/',
    describeRoute({
      operationId: 'policies_password_expiry_update',
      description: 'Password Expiry Viewset',
      tags: ['policies'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PasswordExpiryPolicySchema)),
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
      toStandardSchemaV1(Type.Object({ policy_uuid: Type.String({ format: 'uuid' }) })),
    ),
    validator('json', toStandardSchemaV1(PasswordExpiryPolicyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/policies/password_expiry/:policy_uuid/',
    describeRoute({
      operationId: 'policies_password_expiry_destroy',
      description: 'Password Expiry Viewset',
      tags: ['policies'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ policy_uuid: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/policies/password_expiry/:policy_uuid/',
    describeRoute({
      operationId: 'policies_password_expiry_partial_update',
      description: 'Password Expiry Viewset',
      tags: ['policies'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PasswordExpiryPolicySchema)),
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
      toStandardSchemaV1(Type.Object({ policy_uuid: Type.String({ format: 'uuid' }) })),
    ),
    validator('json', toStandardSchemaV1(PatchedPasswordExpiryPolicyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/policies/password_expiry/:policy_uuid/used_by/',
    describeRoute({
      operationId: 'policies_password_expiry_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['policies'],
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
      toStandardSchemaV1(Type.Object({ policy_uuid: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/policies/reputation/',
    describeRoute({
      operationId: 'policies_reputation_list',
      description: 'Reputation Policy Viewset',
      tags: ['policies'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaginatedReputationPolicyListSchema)),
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
          check_ip: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          check_username: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          created: Type.Optional(Type.String({ format: 'date-time' })),
          execution_logging: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          last_updated: Type.Optional(Type.String({ format: 'date-time' })),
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
          policy_uuid: Type.Optional(Type.String({ format: 'uuid' })),
          search: Type.Optional(Type.String()),
          threshold: Type.Optional(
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
  .post(
    '/policies/reputation/',
    describeRoute({
      operationId: 'policies_reputation_create',
      description: 'Reputation Policy Viewset',
      tags: ['policies'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ReputationPolicySchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', toStandardSchemaV1(ReputationPolicyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/policies/reputation/:policy_uuid/',
    describeRoute({
      operationId: 'policies_reputation_retrieve',
      description: 'Reputation Policy Viewset',
      tags: ['policies'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ReputationPolicySchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ policy_uuid: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/policies/reputation/:policy_uuid/',
    describeRoute({
      operationId: 'policies_reputation_update',
      description: 'Reputation Policy Viewset',
      tags: ['policies'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ReputationPolicySchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ policy_uuid: Type.String({ format: 'uuid' }) })),
    ),
    validator('json', toStandardSchemaV1(ReputationPolicyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/policies/reputation/:policy_uuid/',
    describeRoute({
      operationId: 'policies_reputation_destroy',
      description: 'Reputation Policy Viewset',
      tags: ['policies'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ policy_uuid: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/policies/reputation/:policy_uuid/',
    describeRoute({
      operationId: 'policies_reputation_partial_update',
      description: 'Reputation Policy Viewset',
      tags: ['policies'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ReputationPolicySchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ policy_uuid: Type.String({ format: 'uuid' }) })),
    ),
    validator('json', toStandardSchemaV1(PatchedReputationPolicyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/policies/reputation/:policy_uuid/used_by/',
    describeRoute({
      operationId: 'policies_reputation_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['policies'],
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
      toStandardSchemaV1(Type.Object({ policy_uuid: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/policies/reputation/scores/',
    describeRoute({
      operationId: 'policies_reputation_scores_list',
      description: 'Reputation Viewset',
      tags: ['policies'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaginatedReputationListSchema)),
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
          identifier: Type.Optional(Type.String()),
          identifier_in: Type.Optional(Type.Array(Type.String())),
          ip: Type.Optional(Type.String()),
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
          score: Type.Optional(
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
  .get(
    '/policies/reputation/scores/:reputation_uuid/',
    describeRoute({
      operationId: 'policies_reputation_scores_retrieve',
      description: 'Reputation Viewset',
      tags: ['policies'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ReputationSchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ reputation_uuid: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/policies/reputation/scores/:reputation_uuid/',
    describeRoute({
      operationId: 'policies_reputation_scores_destroy',
      description: 'Reputation Viewset',
      tags: ['policies'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ reputation_uuid: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/policies/reputation/scores/:reputation_uuid/used_by/',
    describeRoute({
      operationId: 'policies_reputation_scores_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['policies'],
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
      toStandardSchemaV1(Type.Object({ reputation_uuid: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/policies/unique_password/',
    describeRoute({
      operationId: 'policies_unique_password_list',
      description: 'Password Uniqueness Policy Viewset',
      tags: ['policies'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaginatedUniquePasswordPolicyListSchema)),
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
          created: Type.Optional(Type.String({ format: 'date-time' })),
          execution_logging: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          last_updated: Type.Optional(Type.String({ format: 'date-time' })),
          name: Type.Optional(Type.String()),
          num_historical_passwords: Type.Optional(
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
          password_field: Type.Optional(Type.String()),
          policy_uuid: Type.Optional(Type.String({ format: 'uuid' })),
          search: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/policies/unique_password/',
    describeRoute({
      operationId: 'policies_unique_password_create',
      description: 'Password Uniqueness Policy Viewset',
      tags: ['policies'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UniquePasswordPolicySchema)),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', toStandardSchemaV1(UniquePasswordPolicyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/policies/unique_password/:policy_uuid/',
    describeRoute({
      operationId: 'policies_unique_password_retrieve',
      description: 'Password Uniqueness Policy Viewset',
      tags: ['policies'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UniquePasswordPolicySchema)),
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
      toStandardSchemaV1(Type.Object({ policy_uuid: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/policies/unique_password/:policy_uuid/',
    describeRoute({
      operationId: 'policies_unique_password_update',
      description: 'Password Uniqueness Policy Viewset',
      tags: ['policies'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UniquePasswordPolicySchema)),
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
      toStandardSchemaV1(Type.Object({ policy_uuid: Type.String({ format: 'uuid' }) })),
    ),
    validator('json', toStandardSchemaV1(UniquePasswordPolicyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/policies/unique_password/:policy_uuid/',
    describeRoute({
      operationId: 'policies_unique_password_destroy',
      description: 'Password Uniqueness Policy Viewset',
      tags: ['policies'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ policy_uuid: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/policies/unique_password/:policy_uuid/',
    describeRoute({
      operationId: 'policies_unique_password_partial_update',
      description: 'Password Uniqueness Policy Viewset',
      tags: ['policies'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UniquePasswordPolicySchema)),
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
      toStandardSchemaV1(Type.Object({ policy_uuid: Type.String({ format: 'uuid' }) })),
    ),
    validator('json', toStandardSchemaV1(PatchedUniquePasswordPolicyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/policies/unique_password/:policy_uuid/used_by/',
    describeRoute({
      operationId: 'policies_unique_password_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['policies'],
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
      toStandardSchemaV1(Type.Object({ policy_uuid: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
