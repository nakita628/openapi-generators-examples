import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ErrorModelSchema,
  LinkSchema,
  LinkCollectionSchema,
  TransformDefinitionSchema,
} from '../components'

export const transformsHandler = new Hono()
  .get(
    '/Transforms',
    describeRoute({
      description: 'Get links to all saved transform definitions under authorised application',
      operationId: 'GetTransformDefinitionsFromApplication',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LinkCollectionSchema) } },
          description: 'The link collection object.',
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
      summary: 'Gets all transform definitions',
      tags: ['Reports'],
    }),
    validator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Transforms',
    describeRoute({
      description: 'Creates a new transform defintion object',
      operationId: 'PostTransformDefinition',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(LinkSchema) } },
          description: 'The link object.',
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
      summary: 'Create a new transform definition',
      tags: ['Reports'],
    }),
    validator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    validator('json', TransformDefinitionSchema),
    (c) => { throw new Error('Not implemented') },
  )
