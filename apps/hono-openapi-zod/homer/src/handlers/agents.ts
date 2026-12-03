import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  IdResponseSchema,
  AgentSubSchema,
  AgentSubResponseSchema,
  AgentSubListResponseSchema,
  AgentTypeListResponseSchema,
  AgentSearchRequestSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  ForbiddenResponse,
  NotFoundResponse,
  ServerErrorResponse,
} from '../components'

export const agentsHandler = new Hono()
  .get(
    '/agents/subscriptions',
    describeRoute({
      tags: ['Agents'],
      summary: 'Agent subscriptions',
      operationId: 'agentSubscriptionsList',
      responses: {
        '200': {
          description: 'Subscriptions',
          content: { 'application/json': { schema: resolver(AgentSubListResponseSchema) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator(
      'query',
      z.object({
        'page[limit]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        'page[cursor]': z.string().exactOptional(),
        sort: z.string().exactOptional(),
        'filter[type]': z.string().exactOptional(),
        'filter[node]': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/agents/subscriptions',
    describeRoute({
      tags: ['Agents'],
      summary: 'Create agent subscription (admin)',
      operationId: 'agentSubscriptionsCreate',
      responses: {
        '201': {
          description: 'Created',
          content: { 'application/json': { schema: resolver(IdResponseSchema) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', AgentSubSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/agents/subscriptions/:subscriptionId',
    describeRoute({
      tags: ['Agents'],
      summary: 'Agent subscription by ID',
      operationId: 'agentSubscriptionsGet',
      responses: {
        '200': {
          description: 'Subscription',
          content: { 'application/json': { schema: resolver(AgentSubResponseSchema) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('param', z.object({ subscriptionId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/agents/subscriptions/:subscriptionId',
    describeRoute({
      tags: ['Agents'],
      summary: 'Update agent subscription (admin)',
      operationId: 'agentSubscriptionsUpdate',
      responses: {
        '200': {
          description: 'Updated',
          content: { 'application/json': { schema: resolver(IdResponseSchema) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('param', z.object({ subscriptionId: z.string() })),
    validator('json', AgentSubSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/agents/subscriptions/:subscriptionId',
    describeRoute({
      tags: ['Agents'],
      summary: 'Delete agent subscription (admin)',
      operationId: 'agentSubscriptionsDelete',
      responses: {
        '204': { description: 'Deleted' },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('param', z.object({ subscriptionId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/agents/types',
    describeRoute({
      tags: ['Agents'],
      summary: 'Agent types',
      operationId: 'agentTypesList',
      responses: {
        '200': {
          description: 'Types',
          content: { 'application/json': { schema: resolver(AgentTypeListResponseSchema) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator(
      'query',
      z.object({
        'page[limit]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        'page[cursor]': z.string().exactOptional(),
        sort: z.string().exactOptional(),
        search: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/agents/types/:type',
    describeRoute({
      tags: ['Agents'],
      summary: 'Agent subscriptions by type',
      operationId: 'agentTypesSubscriptionsList',
      responses: {
        '200': {
          description: 'Subscriptions',
          content: { 'application/json': { schema: resolver(AgentSubListResponseSchema) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('param', z.object({ type: z.string() })),
    validator(
      'query',
      z.object({
        'page[limit]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        'page[cursor]': z.string().exactOptional(),
        sort: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/agents/search',
    describeRoute({
      tags: ['Agents'],
      summary: 'Search subscriptions',
      operationId: 'agentSubscriptionsSearch',
      responses: {
        '200': {
          description: 'Result',
          content: { 'application/json': { schema: resolver(AgentSubListResponseSchema) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', AgentSearchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
