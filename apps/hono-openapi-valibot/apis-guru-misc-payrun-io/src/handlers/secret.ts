import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ApplicationSecretSchema, ErrorModelSchema } from '../components'

export const secretHandler = new Hono()
  .get(
    '/Secret/:SecretId',
    describeRoute({
      description: 'Get the public visible Application secret object',
      operationId: 'GetApplicationSecret',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ApplicationSecretSchema) } },
          description: 'The application secret object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Get Application secret',
      tags: ['Application'],
    }),
    validator('param', v.object({ SecretId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Secret/:SecretId',
    describeRoute({
      description: 'Create / update an Application secret at the given resource location',
      operationId: 'PutApplicationSecret',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(ApplicationSecretSchema) } },
          description: 'The application secret object.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Create a new Application secret',
      tags: ['Application'],
    }),
    validator('param', v.object({ SecretId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Secret/:SecretId',
    describeRoute({
      description: 'Deletes an Application secret from the given resource location',
      operationId: 'DeleteApplicationSecret',
      responses: {
        '204': { description: 'No Content' },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Bad Request',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Not Found',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: 'Deletes Application secret',
      tags: ['Application'],
    }),
    validator('param', v.object({ SecretId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
