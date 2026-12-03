import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  AgentGrantRequestCreateRequestSchema,
  AgentGrantRequestCreatedSchema,
  GrantRequestSchema,
  GrantRequestCreateRequestSchema,
  LinkSchema,
  PaginatedGrantRequestListSchema,
  PaginatedRequestRuleBindingListSchema,
  PaginatedRequestRuleChildBindingListSchema,
  PaginatedRequestRuleListSchema,
  PatchedGrantRequestFulfillRequestSchema,
  PatchedRequestRuleBindingRequestSchema,
  PatchedRequestRuleChildBindingRequestSchema,
  PatchedRequestRuleRequestSchema,
  RequestRuleSchema,
  RequestRuleBindingSchema,
  RequestRuleBindingRequestSchema,
  RequestRuleChildBindingSchema,
  RequestRuleChildBindingRequestSchema,
  RequestRuleRequestSchema,
  RequestStatusSchema,
  UsedBySchema,
  GenericErrorResponseResponse,
  ValidationErrorResponseResponse,
} from '../components'

export const requestsHandler = new Hono()
  .get(
    '/requests/grant-requests/',
    describeRoute({
      operationId: 'requests_grant_requests_list',
      tags: ['requests'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PaginatedGrantRequestListSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      type({
        'agent_owner?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'created_by?': type('string').pipe((data, ctx) => {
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
        'search?': 'string',
        'status?': RequestStatusSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/requests/grant-requests/',
    describeRoute({
      operationId: 'requests_grant_requests_create',
      tags: ['requests'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LinkSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', GrantRequestCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/requests/grant-requests/:uuid/',
    describeRoute({
      operationId: 'requests_grant_requests_retrieve',
      tags: ['requests'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GrantRequestSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', type({ uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/requests/grant-requests/:uuid/',
    describeRoute({
      operationId: 'requests_grant_requests_destroy',
      tags: ['requests'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', type({ uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/requests/grant-requests/:uuid/fulfill/',
    describeRoute({
      operationId: 'requests_grant_requests_fulfill_partial_update',
      tags: ['requests'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'Request fulfilled' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', type({ uuid: 'string.uuid' })),
    validator('json', PatchedGrantRequestFulfillRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/requests/grant-requests/:uuid/revoke/',
    describeRoute({
      operationId: 'requests_grant_requests_revoke_destroy',
      description:
        'Immediately end an active grant. Available to the same reviewers who could\napprove it in the first place.',
      tags: ['requests'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'Grant revoked' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', type({ uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/requests/grant-requests/agent/',
    describeRoute({
      operationId: 'requests_grant_requests_agent_create',
      description:
        "Delegate access an agent's owner already holds to the agent, time-boxed. Unlike\n`create` this persists the request directly instead of returning a flow link -- an agent\nauthenticates with an API token and has no browser to run a flow in, so no justification\nis ever collected. That is why the agent may only ask for what its owner already has:\nthe owner's approval is then the whole decision, and no reviewer is asked to judge a\nrequest with nothing in it. The returned `fulfill_url` is what the agent hands to its\nowner so they can act on it.",
      tags: ['requests'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(AgentGrantRequestCreatedSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', AgentGrantRequestCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/requests/grant-requests/pending_review/',
    describeRoute({
      operationId: 'requests_grant_requests_pending_review_list',
      description: 'List pending grant requests the current user is eligible to review.',
      tags: ['requests'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PaginatedGrantRequestListSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      type({
        'agent_owner?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'created_by?': type('string').pipe((data, ctx) => {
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
        'search?': 'string',
        'status?': RequestStatusSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/requests/rule-bindings/',
    describeRoute({
      operationId: 'requests_rule_bindings_list',
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      tags: ['requests'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(PaginatedRequestRuleBindingListSchema) },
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
        'rule?': 'string.uuid',
        'search?': 'string',
        'target?': 'string.uuid',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/requests/rule-bindings/',
    describeRoute({
      operationId: 'requests_rule_bindings_create',
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      tags: ['requests'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(RequestRuleBindingSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', RequestRuleBindingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/requests/rule-bindings/:uuid/',
    describeRoute({
      operationId: 'requests_rule_bindings_retrieve',
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      tags: ['requests'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RequestRuleBindingSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', type({ uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/requests/rule-bindings/:uuid/',
    describeRoute({
      operationId: 'requests_rule_bindings_update',
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      tags: ['requests'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RequestRuleBindingSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', type({ uuid: 'string.uuid' })),
    validator('json', RequestRuleBindingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/requests/rule-bindings/:uuid/',
    describeRoute({
      operationId: 'requests_rule_bindings_destroy',
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      tags: ['requests'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', type({ uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/requests/rule-bindings/:uuid/',
    describeRoute({
      operationId: 'requests_rule_bindings_partial_update',
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      tags: ['requests'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RequestRuleBindingSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', type({ uuid: 'string.uuid' })),
    validator('json', PatchedRequestRuleBindingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/requests/rule-bindings/:uuid/used_by/',
    describeRoute({
      operationId: 'requests_rule_bindings_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['requests'],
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
    validator('param', type({ uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/requests/rule-child-bindings/',
    describeRoute({
      operationId: 'requests_rule_child_bindings_list',
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      tags: ['requests'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(PaginatedRequestRuleChildBindingListSchema) },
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
        'binding?': 'string.uuid',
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
        'target?': 'string.uuid',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/requests/rule-child-bindings/',
    describeRoute({
      operationId: 'requests_rule_child_bindings_create',
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      tags: ['requests'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(RequestRuleChildBindingSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', RequestRuleChildBindingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/requests/rule-child-bindings/:uuid/',
    describeRoute({
      operationId: 'requests_rule_child_bindings_retrieve',
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      tags: ['requests'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RequestRuleChildBindingSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', type({ uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/requests/rule-child-bindings/:uuid/',
    describeRoute({
      operationId: 'requests_rule_child_bindings_update',
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      tags: ['requests'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RequestRuleChildBindingSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', type({ uuid: 'string.uuid' })),
    validator('json', RequestRuleChildBindingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/requests/rule-child-bindings/:uuid/',
    describeRoute({
      operationId: 'requests_rule_child_bindings_destroy',
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      tags: ['requests'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', type({ uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/requests/rule-child-bindings/:uuid/',
    describeRoute({
      operationId: 'requests_rule_child_bindings_partial_update',
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      tags: ['requests'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RequestRuleChildBindingSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', type({ uuid: 'string.uuid' })),
    validator('json', PatchedRequestRuleChildBindingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/requests/rule-child-bindings/:uuid/used_by/',
    describeRoute({
      operationId: 'requests_rule_child_bindings_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['requests'],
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
    validator('param', type({ uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/requests/rules/',
    describeRoute({
      operationId: 'requests_rules_list',
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      tags: ['requests'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PaginatedRequestRuleListSchema) } },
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
        'pbm_uuid?': 'string.uuid',
        'request_flow__slug?': 'string',
        'search?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/requests/rules/',
    describeRoute({
      operationId: 'requests_rules_create',
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      tags: ['requests'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(RequestRuleSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', RequestRuleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/requests/rules/:uuid/',
    describeRoute({
      operationId: 'requests_rules_retrieve',
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      tags: ['requests'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RequestRuleSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', type({ uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/requests/rules/:uuid/',
    describeRoute({
      operationId: 'requests_rules_update',
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      tags: ['requests'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RequestRuleSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', type({ uuid: 'string.uuid' })),
    validator('json', RequestRuleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/requests/rules/:uuid/',
    describeRoute({
      operationId: 'requests_rules_destroy',
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      tags: ['requests'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', type({ uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/requests/rules/:uuid/',
    describeRoute({
      operationId: 'requests_rules_partial_update',
      description:
        'Mixin to add a used_by endpoint to return a list of all objects using this object',
      tags: ['requests'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RequestRuleSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', type({ uuid: 'string.uuid' })),
    validator('json', PatchedRequestRuleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/requests/rules/:uuid/used_by/',
    describeRoute({
      operationId: 'requests_rules_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['requests'],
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
    validator('param', type({ uuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
