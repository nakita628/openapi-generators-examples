import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
          content: { 'application/json': { schema: resolver(PaginatedPolicyListSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      type({
        'bindings__isnull?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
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
        'promptstage__isnull?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'search?': 'string',
      }),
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
          content: { 'application/json': { schema: resolver(PolicySchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', type({ policy_uuid: 'string.uuid' })),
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
    validator('param', type({ policy_uuid: 'string.uuid' })),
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
          content: { 'application/json': { schema: resolver(PolicyTestResultSchema) } },
          description: '',
        },
        '400': { description: 'Invalid parameters' },
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', type({ policy_uuid: 'string.uuid' })),
    validator('json', PolicyTestRequestSchema),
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
          content: { 'application/json': { schema: resolver(type(UsedBySchema).array()) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', type({ policy_uuid: 'string.uuid' })),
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
          content: { 'application/json': { schema: resolver(CacheSchema) } },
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
          content: { 'application/json': { schema: resolver(type(TypeCreateSchema).array()) } },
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
          content: { 'application/json': { schema: resolver(PaginatedPolicyBindingListSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      type({
        'enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'order?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'ordering?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'policy?': 'string.uuid',
        'policy__isnull?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'search?': 'string',
        'target?': 'string.uuid',
        'target_in?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
        'timeout?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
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
          content: { 'application/json': { schema: resolver(PolicyBindingSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', PolicyBindingRequestSchema),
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
          content: { 'application/json': { schema: resolver(PolicyBindingSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', type({ policy_binding_uuid: 'string.uuid' })),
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
          content: { 'application/json': { schema: resolver(PolicyBindingSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', type({ policy_binding_uuid: 'string.uuid' })),
    validator('json', PolicyBindingRequestSchema),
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
    validator('param', type({ policy_binding_uuid: 'string.uuid' })),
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
          content: { 'application/json': { schema: resolver(PolicyBindingSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', type({ policy_binding_uuid: 'string.uuid' })),
    validator('json', PatchedPolicyBindingRequestSchema),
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
          content: { 'application/json': { schema: resolver(type(UsedBySchema).array()) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', type({ policy_binding_uuid: 'string.uuid' })),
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
          content: { 'application/json': { schema: resolver(PaginatedDummyPolicyListSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      type({
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'execution_logging?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'last_updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'name?': 'string',
        'ordering?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'policy_uuid?': 'string.uuid',
        'result?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'search?': 'string',
        'wait_max?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'wait_min?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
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
          content: { 'application/json': { schema: resolver(DummyPolicySchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', DummyPolicyRequestSchema),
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
          content: { 'application/json': { schema: resolver(DummyPolicySchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', type({ policy_uuid: 'string.uuid' })),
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
          content: { 'application/json': { schema: resolver(DummyPolicySchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', type({ policy_uuid: 'string.uuid' })),
    validator('json', DummyPolicyRequestSchema),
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
    validator('param', type({ policy_uuid: 'string.uuid' })),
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
          content: { 'application/json': { schema: resolver(DummyPolicySchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', type({ policy_uuid: 'string.uuid' })),
    validator('json', PatchedDummyPolicyRequestSchema),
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
          content: { 'application/json': { schema: resolver(type(UsedBySchema).array()) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', type({ policy_uuid: 'string.uuid' })),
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
            'application/json': { schema: resolver(PaginatedEventMatcherPolicyListSchema) },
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
        'action?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(EventActionsSchema)
            .or('null')
            .describe(
              'Match created events with this action type. When left empty, all action types will be matched.\n\n',
            ),
        ),
        'app?': 'string',
        'client_ip?': 'string',
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'execution_logging?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'last_updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'model?': 'string',
        'name?': 'string',
        'ordering?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'policy_uuid?': 'string.uuid',
        'query?': 'string',
        'search?': 'string',
      }),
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
          content: { 'application/json': { schema: resolver(EventMatcherPolicySchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', EventMatcherPolicyRequestSchema),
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
          content: { 'application/json': { schema: resolver(EventMatcherPolicySchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', type({ policy_uuid: 'string.uuid' })),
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
          content: { 'application/json': { schema: resolver(EventMatcherPolicySchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', type({ policy_uuid: 'string.uuid' })),
    validator('json', EventMatcherPolicyRequestSchema),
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
    validator('param', type({ policy_uuid: 'string.uuid' })),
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
          content: { 'application/json': { schema: resolver(EventMatcherPolicySchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', type({ policy_uuid: 'string.uuid' })),
    validator('json', PatchedEventMatcherPolicyRequestSchema),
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
          content: { 'application/json': { schema: resolver(type(UsedBySchema).array()) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', type({ policy_uuid: 'string.uuid' })),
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
            'application/json': { schema: resolver(PaginatedExpressionPolicyListSchema) },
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
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'execution_logging?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'expression?': 'string',
        'last_updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'name?': 'string',
        'ordering?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'policy_uuid?': 'string.uuid',
        'search?': 'string',
      }),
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
          content: { 'application/json': { schema: resolver(ExpressionPolicySchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', ExpressionPolicyRequestSchema),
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
          content: { 'application/json': { schema: resolver(ExpressionPolicySchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', type({ policy_uuid: 'string.uuid' })),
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
          content: { 'application/json': { schema: resolver(ExpressionPolicySchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', type({ policy_uuid: 'string.uuid' })),
    validator('json', ExpressionPolicyRequestSchema),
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
    validator('param', type({ policy_uuid: 'string.uuid' })),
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
          content: { 'application/json': { schema: resolver(ExpressionPolicySchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', type({ policy_uuid: 'string.uuid' })),
    validator('json', PatchedExpressionPolicyRequestSchema),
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
          content: { 'application/json': { schema: resolver(type(UsedBySchema).array()) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', type({ policy_uuid: 'string.uuid' })),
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
          content: { 'application/json': { schema: resolver(PaginatedGeoIPPolicyListSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      type({
        'name?': 'string',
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
    '/policies/geoip/',
    describeRoute({
      operationId: 'policies_geoip_create',
      description: 'GeoIP Viewset',
      tags: ['policies'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(GeoIPPolicySchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', GeoIPPolicyRequestSchema),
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
          content: { 'application/json': { schema: resolver(GeoIPPolicySchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', type({ policy_uuid: 'string.uuid' })),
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
          content: { 'application/json': { schema: resolver(GeoIPPolicySchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', type({ policy_uuid: 'string.uuid' })),
    validator('json', GeoIPPolicyRequestSchema),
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
    validator('param', type({ policy_uuid: 'string.uuid' })),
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
          content: { 'application/json': { schema: resolver(GeoIPPolicySchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', type({ policy_uuid: 'string.uuid' })),
    validator('json', PatchedGeoIPPolicyRequestSchema),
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
          content: { 'application/json': { schema: resolver(type(UsedBySchema).array()) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', type({ policy_uuid: 'string.uuid' })),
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
            'application/json': { schema: resolver(type(DetailedCountrySchema).array()) },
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
          content: { 'application/json': { schema: resolver(PaginatedPasswordPolicyListSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      type({
        'amount_digits?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'amount_lowercase?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'amount_symbols?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'amount_uppercase?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'check_have_i_been_pwned?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'check_static_rules?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'check_zxcvbn?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'error_message?': 'string',
        'execution_logging?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'hibp_allowed_count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'last_updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'length_min?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'name?': 'string',
        'ordering?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'password_field?': 'string',
        'policy_uuid?': 'string.uuid',
        'search?': 'string',
        'symbol_charset?': 'string',
        'zxcvbn_score_threshold?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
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
          content: { 'application/json': { schema: resolver(PasswordPolicySchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', PasswordPolicyRequestSchema),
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
          content: { 'application/json': { schema: resolver(PasswordPolicySchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', type({ policy_uuid: 'string.uuid' })),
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
          content: { 'application/json': { schema: resolver(PasswordPolicySchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', type({ policy_uuid: 'string.uuid' })),
    validator('json', PasswordPolicyRequestSchema),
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
    validator('param', type({ policy_uuid: 'string.uuid' })),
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
          content: { 'application/json': { schema: resolver(PasswordPolicySchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', type({ policy_uuid: 'string.uuid' })),
    validator('json', PatchedPasswordPolicyRequestSchema),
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
          content: { 'application/json': { schema: resolver(type(UsedBySchema).array()) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', type({ policy_uuid: 'string.uuid' })),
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
            'application/json': { schema: resolver(PaginatedPasswordExpiryPolicyListSchema) },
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
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'days?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'deny_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'execution_logging?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'last_updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'name?': 'string',
        'ordering?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'policy_uuid?': 'string.uuid',
        'search?': 'string',
      }),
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
          content: { 'application/json': { schema: resolver(PasswordExpiryPolicySchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', PasswordExpiryPolicyRequestSchema),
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
          content: { 'application/json': { schema: resolver(PasswordExpiryPolicySchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', type({ policy_uuid: 'string.uuid' })),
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
          content: { 'application/json': { schema: resolver(PasswordExpiryPolicySchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', type({ policy_uuid: 'string.uuid' })),
    validator('json', PasswordExpiryPolicyRequestSchema),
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
    validator('param', type({ policy_uuid: 'string.uuid' })),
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
          content: { 'application/json': { schema: resolver(PasswordExpiryPolicySchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', type({ policy_uuid: 'string.uuid' })),
    validator('json', PatchedPasswordExpiryPolicyRequestSchema),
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
          content: { 'application/json': { schema: resolver(type(UsedBySchema).array()) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', type({ policy_uuid: 'string.uuid' })),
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
            'application/json': { schema: resolver(PaginatedReputationPolicyListSchema) },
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
        'check_ip?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'check_username?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'execution_logging?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'last_updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'name?': 'string',
        'ordering?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'policy_uuid?': 'string.uuid',
        'search?': 'string',
        'threshold?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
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
          content: { 'application/json': { schema: resolver(ReputationPolicySchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', ReputationPolicyRequestSchema),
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
          content: { 'application/json': { schema: resolver(ReputationPolicySchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', type({ policy_uuid: 'string.uuid' })),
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
          content: { 'application/json': { schema: resolver(ReputationPolicySchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', type({ policy_uuid: 'string.uuid' })),
    validator('json', ReputationPolicyRequestSchema),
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
    validator('param', type({ policy_uuid: 'string.uuid' })),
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
          content: { 'application/json': { schema: resolver(ReputationPolicySchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', type({ policy_uuid: 'string.uuid' })),
    validator('json', PatchedReputationPolicyRequestSchema),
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
          content: { 'application/json': { schema: resolver(type(UsedBySchema).array()) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', type({ policy_uuid: 'string.uuid' })),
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
          content: { 'application/json': { schema: resolver(PaginatedReputationListSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      type({
        'identifier?': 'string',
        'identifier_in?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'ip?': 'string',
        'ordering?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'score?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': 'string',
      }),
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
          content: { 'application/json': { schema: resolver(ReputationSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', type({ reputation_uuid: 'string.uuid' })),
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
    validator('param', type({ reputation_uuid: 'string.uuid' })),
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
          content: { 'application/json': { schema: resolver(type(UsedBySchema).array()) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', type({ reputation_uuid: 'string.uuid' })),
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
            'application/json': { schema: resolver(PaginatedUniquePasswordPolicyListSchema) },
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
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'execution_logging?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'last_updated?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'name?': 'string',
        'num_historical_passwords?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'ordering?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'password_field?': 'string',
        'policy_uuid?': 'string.uuid',
        'search?': 'string',
      }),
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
          content: { 'application/json': { schema: resolver(UniquePasswordPolicySchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', UniquePasswordPolicyRequestSchema),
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
          content: { 'application/json': { schema: resolver(UniquePasswordPolicySchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', type({ policy_uuid: 'string.uuid' })),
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
          content: { 'application/json': { schema: resolver(UniquePasswordPolicySchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', type({ policy_uuid: 'string.uuid' })),
    validator('json', UniquePasswordPolicyRequestSchema),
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
    validator('param', type({ policy_uuid: 'string.uuid' })),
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
          content: { 'application/json': { schema: resolver(UniquePasswordPolicySchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', type({ policy_uuid: 'string.uuid' })),
    validator('json', PatchedUniquePasswordPolicyRequestSchema),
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
          content: { 'application/json': { schema: resolver(type(UsedBySchema).array()) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', type({ policy_uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
