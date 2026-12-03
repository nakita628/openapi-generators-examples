import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'mode?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'agent_state?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'include_box_default?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'marker?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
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
    validator('param', type({ agent_id: 'string' })),
    validator(
      'query',
      type({
        'fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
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
    validator('param', type({ agent_id: 'string' })),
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
    validator('param', type({ agent_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
