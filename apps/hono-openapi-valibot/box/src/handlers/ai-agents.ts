import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  AiMultipleAgentResponseSchema,
  AiSingleAgentResponseFullSchema,
  ClientErrorSchema,
  CreateAiAgentSchema,
} from '../components'

export const aiAgentsHandler = new Hono()
  .get(
    '/ai_agents',
    describeRoute({
      operationId: 'get_ai_agents',
      summary: 'List AI agents',
      description: 'Lists AI agents based on the provided parameters.',
      responses: {
        '200': {
          description: 'A successful response including the agents list.',
          content: { 'application/json': { schema: resolver(AiMultipleAgentResponseSchema) } },
        },
        '400': {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        '500': {
          description: 'An unexpected server error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['AI Studio'],
    }),
    validator(
      'query',
      v.object({
        mode: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        agent_state: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        include_box_default: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        marker: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ai_agents',
    describeRoute({
      operationId: 'post_ai_agents',
      summary: 'Create AI agent',
      description:
        'Creates an AI agent. At least one of the following capabilities must be provided: `ask`, `text_gen`, `extract`.',
      responses: {
        '200': {
          description: 'Definition of created AI agent.',
          content: { 'application/json': { schema: resolver(AiSingleAgentResponseFullSchema) } },
        },
        '400': {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        '500': {
          description: 'An unexpected server error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['AI Studio'],
    }),
    validator('json', CreateAiAgentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ai_agents/:agent_id',
    describeRoute({
      operationId: 'get_ai_agents_id',
      summary: 'Get AI agent by agent ID',
      description: 'Gets an AI Agent using the `agent_id` parameter.',
      responses: {
        '200': {
          description: 'A successful response including the agent.',
          content: { 'application/json': { schema: resolver(AiSingleAgentResponseFullSchema) } },
        },
        '400': {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        '500': {
          description: 'An unexpected server error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['AI Studio'],
    }),
    validator('param', v.object({ agent_id: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ai_agents/:agent_id',
    describeRoute({
      operationId: 'put_ai_agents_id',
      summary: 'Update AI agent',
      description: 'Updates an AI agent.',
      responses: {
        '200': {
          description: 'Definition of created AI agent.',
          content: { 'application/json': { schema: resolver(AiSingleAgentResponseFullSchema) } },
        },
        '400': {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        '500': {
          description: 'An unexpected server error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['AI Studio'],
    }),
    validator('param', v.object({ agent_id: v.string() })),
    validator('json', CreateAiAgentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ai_agents/:agent_id',
    describeRoute({
      operationId: 'delete_ai_agents_id',
      summary: 'Delete AI agent',
      description: 'Deletes an AI agent using the provided parameters.',
      responses: {
        '204': { description: 'A successful response with no content.' },
        '400': {
          description: 'An unexpected client error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        '404': {
          description: 'Returned if the AI agent is not found.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
        '500': {
          description: 'An unexpected server error.',
          content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        },
      },
      tags: ['AI Studio'],
    }),
    validator('param', v.object({ agent_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
