import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  LifecycleIterationSchema,
  LifecycleIterationRequestSchema,
  LifecycleRuleSchema,
  LifecycleRuleRequestSchema,
  OffboardingActionEnumSchema,
  OffboardingStatusEnumSchema,
  PaginatedLifecycleIterationListSchema,
  PaginatedLifecycleRuleListSchema,
  PaginatedUserExpirationRuleListSchema,
  PaginatedUserOffboardingListSchema,
  PatchedLifecycleRuleRequestSchema,
  PatchedUserExpirationRuleRequestSchema,
  ReviewSchema,
  ReviewRequestSchema,
  UsedBySchema,
  UserExpirationRuleSchema,
  UserExpirationRulePreviewSchema,
  UserExpirationRuleRequestSchema,
  UserOffboardingSchema,
  UserOffboardingRequestSchema,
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

export const lifecycleHandler = new Hono()
  .post(
    '/lifecycle/iterations/',
    describeRoute({
      operationId: 'lifecycle_iterations_create',
      description:
        'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
      tags: ['lifecycle'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LifecycleIterationSchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', toStandardSchemaV1(LifecycleIterationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lifecycle/iterations/latest/:content_type/:object_id/',
    describeRoute({
      operationId: 'lifecycle_iterations_list_latest',
      description:
        'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
      tags: ['lifecycle'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(LifecycleIterationSchema))),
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
      toStandardSchemaV1(
        Type.Object({
          content_type: Type.String({ pattern: '^[^/]+$' }),
          object_id: Type.String({ pattern: '^[^/]+$' }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ordering: Type.Optional(Type.String()),
          search: Type.Optional(Type.String()),
          user_is_reviewer: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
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
  .get(
    '/lifecycle/iterations/open/',
    describeRoute({
      operationId: 'lifecycle_iterations_list_open',
      description:
        'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
      tags: ['lifecycle'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaginatedLifecycleIterationListSchema)),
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
          user_is_reviewer: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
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
  .post(
    '/lifecycle/reviews/',
    describeRoute({
      operationId: 'lifecycle_reviews_create',
      description:
        'Mixin to validate that a valid enterprise license\nexists before allowing to save the object',
      tags: ['lifecycle'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ReviewSchema)) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', toStandardSchemaV1(ReviewRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lifecycle/rules/',
    describeRoute({
      operationId: 'lifecycle_rules_list',
      tags: ['lifecycle'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaginatedLifecycleRuleListSchema)),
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
          content_type__model: Type.Optional(Type.String()),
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
    '/lifecycle/rules/',
    describeRoute({
      operationId: 'lifecycle_rules_create',
      tags: ['lifecycle'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LifecycleRuleSchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', toStandardSchemaV1(LifecycleRuleRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lifecycle/rules/:id/',
    describeRoute({
      operationId: 'lifecycle_rules_retrieve',
      tags: ['lifecycle'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LifecycleRuleSchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/lifecycle/rules/:id/',
    describeRoute({
      operationId: 'lifecycle_rules_update',
      tags: ['lifecycle'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LifecycleRuleSchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator('json', toStandardSchemaV1(LifecycleRuleRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/lifecycle/rules/:id/',
    describeRoute({
      operationId: 'lifecycle_rules_destroy',
      tags: ['lifecycle'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/lifecycle/rules/:id/',
    describeRoute({
      operationId: 'lifecycle_rules_partial_update',
      tags: ['lifecycle'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LifecycleRuleSchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator('json', toStandardSchemaV1(PatchedLifecycleRuleRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lifecycle/user_expiration_rules/',
    describeRoute({
      operationId: 'lifecycle_user_expiration_rules_list',
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      tags: ['lifecycle'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaginatedUserExpirationRuleListSchema)),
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
          action: Type.Optional(OffboardingActionEnumSchema),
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
          group: Type.Optional(Type.String({ format: 'uuid' })),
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
    '/lifecycle/user_expiration_rules/',
    describeRoute({
      operationId: 'lifecycle_user_expiration_rules_create',
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      tags: ['lifecycle'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UserExpirationRuleSchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', toStandardSchemaV1(UserExpirationRuleRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lifecycle/user_expiration_rules/:id/',
    describeRoute({
      operationId: 'lifecycle_user_expiration_rules_retrieve',
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      tags: ['lifecycle'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UserExpirationRuleSchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/lifecycle/user_expiration_rules/:id/',
    describeRoute({
      operationId: 'lifecycle_user_expiration_rules_update',
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      tags: ['lifecycle'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UserExpirationRuleSchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator('json', toStandardSchemaV1(UserExpirationRuleRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/lifecycle/user_expiration_rules/:id/',
    describeRoute({
      operationId: 'lifecycle_user_expiration_rules_destroy',
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      tags: ['lifecycle'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/lifecycle/user_expiration_rules/:id/',
    describeRoute({
      operationId: 'lifecycle_user_expiration_rules_partial_update',
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      tags: ['lifecycle'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UserExpirationRuleSchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator('json', toStandardSchemaV1(PatchedUserExpirationRuleRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lifecycle/user_expiration_rules/:id/preview/',
    describeRoute({
      operationId: 'lifecycle_user_expiration_rules_preview_retrieve',
      description:
        'Preview new offboardings and changes to pending rows if this rule is enabled.\n\nPOST accepts unsaved edits to the rule. Neither method saves the rule, changes\noffboardings, or sends warnings. Existing policy bindings still apply.',
      tags: ['lifecycle'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UserExpirationRulePreviewSchema)),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/lifecycle/user_expiration_rules/:id/preview/',
    describeRoute({
      operationId: 'lifecycle_user_expiration_rules_preview_create',
      description:
        'Preview new offboardings and changes to pending rows if this rule is enabled.\n\nPOST accepts unsaved edits to the rule. Neither method saves the rule, changes\noffboardings, or sends warnings. Existing policy bindings still apply.',
      tags: ['lifecycle'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UserExpirationRulePreviewSchema)),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator('json', toStandardSchemaV1(UserExpirationRuleRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lifecycle/user_expiration_rules/:id/used_by/',
    describeRoute({
      operationId: 'lifecycle_user_expiration_rules_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['lifecycle'],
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lifecycle/user_offboarding/',
    describeRoute({
      operationId: 'lifecycle_user_offboarding_list',
      tags: ['lifecycle'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaginatedUserOffboardingListSchema)),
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
          action: Type.Optional(OffboardingActionEnumSchema),
          generated: Type.Optional(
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
          rule: Type.Optional(Type.String({ format: 'uuid' })),
          rule__isnull: Type.Optional(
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
          status: Type.Optional(OffboardingStatusEnumSchema),
          user__uuid: Type.Optional(Type.String({ format: 'uuid' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/lifecycle/user_offboarding/',
    describeRoute({
      operationId: 'lifecycle_user_offboarding_create',
      tags: ['lifecycle'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UserOffboardingSchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', toStandardSchemaV1(UserOffboardingRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lifecycle/user_offboarding/:id/',
    describeRoute({
      operationId: 'lifecycle_user_offboarding_retrieve',
      tags: ['lifecycle'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(UserOffboardingSchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/lifecycle/user_offboarding/:id/',
    describeRoute({
      operationId: 'lifecycle_user_offboarding_destroy',
      description:
        'Cancel a pending offboarding instead of deleting the record.\n\nThe row is retained (as `CANCELED`) so the offboarding stays visible in\nthe audit history; deletion would erase who scheduled and cancelled it.\nYou cannot cancel an offboarding that targets you.',
      tags: ['lifecycle'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
