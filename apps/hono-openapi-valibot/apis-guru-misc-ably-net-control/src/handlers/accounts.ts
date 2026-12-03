import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { AppPostSchema, AppResponseSchema, ErrorSchema } from '../components'

export const accountsHandler = new Hono()
  .get(
    '/accounts/:account_id/apps',
    describeRoute({
      description: 'List all applications for the specified account ID.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(AppResponseSchema)) } },
          description: 'List of apps for the specified account are returned',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Authentication failed',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Account not found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Internal server error',
        },
      },
      security: [{ bearer_auth: [] }],
      summary: 'Lists apps',
      tags: ['apps'],
    }),
    validator('param', v.object({ account_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:account_id/apps',
    describeRoute({
      description: 'Creates an application with the specified properties.',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(AppResponseSchema) } },
          description: 'App created',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Bad request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Authentication failed',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Account not found',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Invalid request',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Internal server error',
        },
      },
      security: [{ bearer_auth: [] }],
      summary: 'Creates an app',
      tags: ['apps'],
    }),
    validator('param', v.object({ account_id: v.string() })),
    validator('json', AppPostSchema),
    (c) => { throw new Error('Not implemented') },
  )
