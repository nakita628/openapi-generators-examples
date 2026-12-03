import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

export const requestsHandler = new Hono()
  .get(
    '/requests/grant-requests/',
    describeRoute({
      operationId: 'requests_grant_requests_list',
      tags: ['requests'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaginatedGrantRequestListSchema)),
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
          agent_owner: Type.Optional(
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
          created_by: Type.Optional(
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
          search: Type.Optional(Type.String()),
          status: Type.Optional(RequestStatusSchema),
        }),
      ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(LinkSchema)) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', toStandardSchemaV1(GrantRequestCreateRequestSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GrantRequestSchema)) },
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
    validator('param', toStandardSchemaV1(Type.Object({ uuid: Type.String({ format: 'uuid' }) }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ uuid: Type.String({ format: 'uuid' }) }))),
    validator('json', toStandardSchemaV1(PatchedGrantRequestFulfillRequestSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ uuid: Type.String({ format: 'uuid' }) }))),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AgentGrantRequestCreatedSchema)),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', toStandardSchemaV1(AgentGrantRequestCreateRequestSchema)),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaginatedGrantRequestListSchema)),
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
          agent_owner: Type.Optional(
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
          created_by: Type.Optional(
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
          search: Type.Optional(Type.String()),
          status: Type.Optional(RequestStatusSchema),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaginatedRequestRuleBindingListSchema)),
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
          rule: Type.Optional(Type.String({ format: 'uuid' })),
          search: Type.Optional(Type.String()),
          target: Type.Optional(Type.String({ format: 'uuid' })),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RequestRuleBindingSchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', toStandardSchemaV1(RequestRuleBindingRequestSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RequestRuleBindingSchema)) },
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RequestRuleBindingSchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ uuid: Type.String({ format: 'uuid' }) }))),
    validator('json', toStandardSchemaV1(RequestRuleBindingRequestSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ uuid: Type.String({ format: 'uuid' }) }))),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RequestRuleBindingSchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ uuid: Type.String({ format: 'uuid' }) }))),
    validator('json', toStandardSchemaV1(PatchedRequestRuleBindingRequestSchema)),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaginatedRequestRuleChildBindingListSchema)),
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
          binding: Type.Optional(Type.String({ format: 'uuid' })),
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
          target: Type.Optional(Type.String({ format: 'uuid' })),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RequestRuleChildBindingSchema)),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', toStandardSchemaV1(RequestRuleChildBindingRequestSchema)),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RequestRuleChildBindingSchema)),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RequestRuleChildBindingSchema)),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ uuid: Type.String({ format: 'uuid' }) }))),
    validator('json', toStandardSchemaV1(RequestRuleChildBindingRequestSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ uuid: Type.String({ format: 'uuid' }) }))),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RequestRuleChildBindingSchema)),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ uuid: Type.String({ format: 'uuid' }) }))),
    validator('json', toStandardSchemaV1(PatchedRequestRuleChildBindingRequestSchema)),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaginatedRequestRuleListSchema)),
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
          pbm_uuid: Type.Optional(Type.String({ format: 'uuid' })),
          request_flow__slug: Type.Optional(Type.String()),
          search: Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RequestRuleSchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', toStandardSchemaV1(RequestRuleRequestSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RequestRuleSchema)) },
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RequestRuleSchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ uuid: Type.String({ format: 'uuid' }) }))),
    validator('json', toStandardSchemaV1(RequestRuleRequestSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ uuid: Type.String({ format: 'uuid' }) }))),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RequestRuleSchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ uuid: Type.String({ format: 'uuid' }) }))),
    validator('json', toStandardSchemaV1(PatchedRequestRuleRequestSchema)),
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
