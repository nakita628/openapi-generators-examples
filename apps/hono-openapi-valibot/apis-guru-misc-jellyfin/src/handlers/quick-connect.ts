import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ProblemDetailsSchema,
  QuickConnectResultSchema,
  QuickConnectStateSchema,
} from '../components'

export const quickConnectHandler = new Hono()
  .post(
    '/QuickConnect/Activate',
    describeRoute({
      operationId: 'Activate',
      responses: {
        '204': { description: 'Quick connect has been temporarily activated.' },
        '401': { description: 'Unauthorized' },
        '403': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Quick connect is unavailable on this server.',
        },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Temporarily activates quick connect for five minutes.',
      tags: ['QuickConnect'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/QuickConnect/Authorize',
    describeRoute({
      operationId: 'Authorize',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.boolean()) },
            'application/json; profile="CamelCase"': { schema: resolver(v.boolean()) },
            'application/json; profile="PascalCase"': { schema: resolver(v.boolean()) },
          },
          description: 'Quick connect result authorized successfully.',
        },
        '401': { description: 'Unauthorized' },
        '403': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Unknown user id.',
        },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Authorizes a pending quick connect request.',
      tags: ['QuickConnect'],
    }),
    validator(
      'query',
      v.object({ code: v.pipe(v.string(), v.description('Quick connect code to authorize.')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/QuickConnect/Available',
    describeRoute({
      operationId: 'Available',
      responses: {
        '204': { description: 'Quick connect state set successfully.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Enables or disables quick connect.',
      tags: ['QuickConnect'],
    }),
    validator('query', v.partial(v.object({ status: QuickConnectStateSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/QuickConnect/Connect',
    describeRoute({
      operationId: 'Connect',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(QuickConnectResultSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(QuickConnectResultSchema) },
            'application/json; profile="PascalCase"': {
              schema: resolver(QuickConnectResultSchema),
            },
          },
          description: 'Quick connect result returned.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Unknown quick connect secret.',
        },
      },
      summary: 'Attempts to retrieve authentication information.',
      tags: ['QuickConnect'],
    }),
    validator(
      'query',
      v.object({
        secret: v.pipe(
          v.string(),
          v.description('Secret previously returned from the Initiate endpoint.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/QuickConnect/Deauthorize',
    describeRoute({
      operationId: 'Deauthorize',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
          },
          description: 'All quick connect devices were deleted.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Deauthorize all quick connect devices for the current user.',
      tags: ['QuickConnect'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/QuickConnect/Initiate',
    describeRoute({
      operationId: 'Initiate',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(QuickConnectResultSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(QuickConnectResultSchema) },
            'application/json; profile="PascalCase"': {
              schema: resolver(QuickConnectResultSchema),
            },
          },
          description: 'Quick connect request successfully created.',
        },
        '401': { description: 'Quick connect is not active on this server.' },
      },
      summary: 'Initiate a new quick connect request.',
      tags: ['QuickConnect'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/QuickConnect/Status',
    describeRoute({
      operationId: 'GetStatus',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(QuickConnectStateSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(QuickConnectStateSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(QuickConnectStateSchema) },
          },
          description: 'Quick connect state returned.',
        },
      },
      summary: 'Gets the current quick connect state.',
      tags: ['QuickConnect'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
