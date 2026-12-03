import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import {
  APIErrorSchema,
  GetCallTokenRequestSchema,
  GetCallTokenResponseSchema,
} from '../components'

export const callsHandler = new Hono()
  .post(
    '/calls/',
    describeRoute({
      description: 'Retrieves the token to join a call',
      operationId: 'GetCallToken__1',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(GetCallTokenResponseSchema) } },
          description: 'Successful response',
        },
        '400': {
          content: { 'application/json': { schema: resolver(APIErrorSchema) } },
          description: 'Bad request',
        },
        '429': {
          content: { 'application/json': { schema: resolver(APIErrorSchema) } },
          description: 'Too many requests',
          headers: {
            'X-RateLimit-Limit': {
              description: 'The number of allowed requests in the current period',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'The number of remaining requests in the current period',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Reset': {
              description: 'Timestamp when number of requests will be reset',
              schema: { type: 'integer' },
            },
          },
        },
      },
      summary: 'Get Call Token ()',
    }),
    validator('json', GetCallTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/calls/:call_id',
    describeRoute({
      description: 'Retrieves the token to join a call',
      operationId: 'GetCallToken_call_id_0',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(GetCallTokenResponseSchema) } },
          description: 'Successful response',
        },
        '400': {
          content: { 'application/json': { schema: resolver(APIErrorSchema) } },
          description: 'Bad request',
        },
        '429': {
          content: { 'application/json': { schema: resolver(APIErrorSchema) } },
          description: 'Too many requests',
          headers: {
            'X-RateLimit-Limit': {
              description: 'The number of allowed requests in the current period',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'The number of remaining requests in the current period',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Reset': {
              description: 'Timestamp when number of requests will be reset',
              schema: { type: 'integer' },
            },
          },
        },
      },
      summary: 'Get Call Token (call_id)',
    }),
    validator('json', GetCallTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
