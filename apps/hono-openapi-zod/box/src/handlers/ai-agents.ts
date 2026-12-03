import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        mode: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        agent_state: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        include_box_default: z.stringbool().default(false).exactOptional(),
        marker: z.string().exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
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
    validator('param', z.object({ agent_id: z.string() })),
    validator(
      'query',
      z.object({
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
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
    validator('param', z.object({ agent_id: z.string() })),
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
    validator('param', z.object({ agent_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
