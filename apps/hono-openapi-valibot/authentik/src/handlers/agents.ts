import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          ordering: v.string(),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          page_size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          parent: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          search: v.string(),
        }),
      ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('json', PatchedAgentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
