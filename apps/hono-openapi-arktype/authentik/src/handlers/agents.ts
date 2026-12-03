import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  AgentSchema,
  AgentCreateRequestSchema,
  AgentCreatedSchema,
  AgentRequestSchema,
  PaginatedAgentListSchema,
  PatchedAgentRequestSchema,
  GenericErrorResponseResponse,
  ValidationErrorResponseResponse,
} from '../components'

export const agentsHandler = new Hono()
  .get(
    '/agents/agents/',
    describeRoute({
      operationId: 'agents_agents_list',
      description:
        'Admin-provisioned delegate identities. An admin creates a Agent for a given\nparent user, then grants it access the same way as any other User -- ordinary\nPolicyBindings pointed at whatever it needs.',
      tags: ['agents'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PaginatedAgentListSchema) } },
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
        'parent?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/agents/agents/',
    describeRoute({
      operationId: 'agents_agents_create',
      description:
        'Admin-provisioned delegate identities. An admin creates a Agent for a given\nparent user, then grants it access the same way as any other User -- ordinary\nPolicyBindings pointed at whatever it needs.',
      tags: ['agents'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(AgentCreatedSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', AgentCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/agents/agents/:id/',
    describeRoute({
      operationId: 'agents_agents_retrieve',
      description:
        'Admin-provisioned delegate identities. An admin creates a Agent for a given\nparent user, then grants it access the same way as any other User -- ordinary\nPolicyBindings pointed at whatever it needs.',
      tags: ['agents'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AgentSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/agents/agents/:id/',
    describeRoute({
      operationId: 'agents_agents_update',
      description:
        'Admin-provisioned delegate identities. An admin creates a Agent for a given\nparent user, then grants it access the same way as any other User -- ordinary\nPolicyBindings pointed at whatever it needs.',
      tags: ['agents'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AgentSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', AgentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/agents/agents/:id/',
    describeRoute({
      operationId: 'agents_agents_destroy',
      description:
        'Admin-provisioned delegate identities. An admin creates a Agent for a given\nparent user, then grants it access the same way as any other User -- ordinary\nPolicyBindings pointed at whatever it needs.',
      tags: ['agents'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/agents/agents/:id/',
    describeRoute({
      operationId: 'agents_agents_partial_update',
      description:
        'Admin-provisioned delegate identities. An admin creates a Agent for a given\nparent user, then grants it access the same way as any other User -- ordinary\nPolicyBindings pointed at whatever it needs.',
      tags: ['agents'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AgentSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', PatchedAgentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
