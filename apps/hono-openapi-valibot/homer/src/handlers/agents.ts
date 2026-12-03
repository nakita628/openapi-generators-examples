import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          'page[limit]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
          'page[cursor]': v.string(),
          sort: v.string(),
          'filter[type]': v.string(),
          'filter[node]': v.string(),
        }),
      ),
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
    validator('param', v.object({ subscriptionId: v.string() })),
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
    validator('param', v.object({ subscriptionId: v.string() })),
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
    validator('param', v.object({ subscriptionId: v.string() })),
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
      v.partial(
        v.object({
          'page[limit]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
          'page[cursor]': v.string(),
          sort: v.string(),
          search: v.string(),
        }),
      ),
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
    validator('param', v.object({ type: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          'page[limit]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
          'page[cursor]': v.string(),
          sort: v.string(),
        }),
      ),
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
