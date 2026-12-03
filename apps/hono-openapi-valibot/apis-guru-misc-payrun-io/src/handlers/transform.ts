import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ErrorModelSchema, TransformDefinitionSchema } from '../components'

export const transformHandler = new Hono()
  .get(
    '/Transform/:TransformDefinitionId',
    describeRoute({
      description: 'Returns the specified transform definition from the authroised application',
      operationId: 'GetTransformDefinitionFromApplication',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TransformDefinitionSchema) } },
          description: 'The transform definition object.',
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
      summary: 'Get the transform definition',
      tags: ['Reports'],
    }),
    validator('param', v.object({ TransformDefinitionId: v.string() })),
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
    '/Transform/:TransformDefinitionId',
    describeRoute({
      description: 'Updates the existing specified transform definition object',
      operationId: 'PutTransformDefinition',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TransformDefinitionSchema) } },
          description: 'The transform definition object.',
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
      summary: 'Updates a transform definition',
      tags: ['Reports'],
    }),
    validator('param', v.object({ TransformDefinitionId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    validator('json', TransformDefinitionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Transform/:TransformDefinitionId',
    describeRoute({
      description: 'Delete the specified transform definition',
      operationId: 'DeleteTransformDefinition',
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
      summary: 'Deletes a transform definition',
      tags: ['Reports'],
    }),
    validator('param', v.object({ TransformDefinitionId: v.string() })),
    validator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
