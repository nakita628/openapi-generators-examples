import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import {
  APIErrorSchema,
  GetApplicationResponseSchema,
  ResponseSchema,
  UpdateAppRequestSchema,
} from '../components'

export const appHandler = new Hono()
  .get(
    '/app',
    describeRoute({
      description: 'This method returns the application settings',
      operationId: 'GetApp',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GetApplicationResponseSchema) } },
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
      summary: 'Get App Settings',
      tags: ['Settings'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/app',
    describeRoute({
      description: 'This method updates one or more application settings',
      operationId: 'UpdateApp',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ResponseSchema) } },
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
      summary: 'Update App Settings',
      tags: ['Settings'],
    }),
    validator('json', UpdateAppRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
