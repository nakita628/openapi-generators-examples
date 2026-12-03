import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
          content: { 'application/json': { schema: resolver(LifecycleIterationSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', LifecycleIterationRequestSchema),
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
            'application/json': { schema: resolver(type(LifecycleIterationSchema).array()) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      type({
        content_type: type('string').and(/^[^\/]+$/),
        object_id: type('string').and(/^[^\/]+$/),
      }),
    ),
    validator(
      'query',
      type({
        'ordering?': 'string',
        'search?': 'string',
        'user_is_reviewer?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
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
            'application/json': { schema: resolver(PaginatedLifecycleIterationListSchema) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      type({
        'ordering?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': 'string',
        'user_is_reviewer?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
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
          content: { 'application/json': { schema: resolver(ReviewSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', ReviewRequestSchema),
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
          content: { 'application/json': { schema: resolver(PaginatedLifecycleRuleListSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      type({
        'content_type__model?': 'string',
        'ordering?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': 'string',
      }),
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
          content: { 'application/json': { schema: resolver(LifecycleRuleSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', LifecycleRuleRequestSchema),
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
          content: { 'application/json': { schema: resolver(LifecycleRuleSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', type({ id: 'string.uuid' })),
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
          content: { 'application/json': { schema: resolver(LifecycleRuleSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', type({ id: 'string.uuid' })),
    validator('json', LifecycleRuleRequestSchema),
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
    validator('param', type({ id: 'string.uuid' })),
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
          content: { 'application/json': { schema: resolver(LifecycleRuleSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', type({ id: 'string.uuid' })),
    validator('json', PatchedLifecycleRuleRequestSchema),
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
            'application/json': { schema: resolver(PaginatedUserExpirationRuleListSchema) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      type({
        'action?': OffboardingActionEnumSchema,
        'enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'group?': 'string.uuid',
        'ordering?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pbm_uuid?': 'string.uuid',
        'search?': 'string',
      }),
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
          content: { 'application/json': { schema: resolver(UserExpirationRuleSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', UserExpirationRuleRequestSchema),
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
          content: { 'application/json': { schema: resolver(UserExpirationRuleSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', type({ id: 'string.uuid' })),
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
          content: { 'application/json': { schema: resolver(UserExpirationRuleSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', type({ id: 'string.uuid' })),
    validator('json', UserExpirationRuleRequestSchema),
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
    validator('param', type({ id: 'string.uuid' })),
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
          content: { 'application/json': { schema: resolver(UserExpirationRuleSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', type({ id: 'string.uuid' })),
    validator('json', PatchedUserExpirationRuleRequestSchema),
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
          content: { 'application/json': { schema: resolver(UserExpirationRulePreviewSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', type({ id: 'string.uuid' })),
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
          content: { 'application/json': { schema: resolver(UserExpirationRulePreviewSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', type({ id: 'string.uuid' })),
    validator('json', UserExpirationRuleRequestSchema),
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
          content: { 'application/json': { schema: resolver(type(UsedBySchema).array()) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', type({ id: 'string.uuid' })),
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
          content: { 'application/json': { schema: resolver(PaginatedUserOffboardingListSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      type({
        'action?': OffboardingActionEnumSchema,
        'generated?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'ordering?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'rule?': 'string.uuid',
        'rule__isnull?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'search?': 'string',
        'status?': OffboardingStatusEnumSchema,
        'user__uuid?': 'string.uuid',
      }),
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
          content: { 'application/json': { schema: resolver(UserOffboardingSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', UserOffboardingRequestSchema),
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
          content: { 'application/json': { schema: resolver(UserOffboardingSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', type({ id: 'string.uuid' })),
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
    validator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
