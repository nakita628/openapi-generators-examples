import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import { ErrorModelSchema, LinkCollectionSchema } from '../components'

export const templatesHandler = new Hono().get(
  '/Templates',
  describeRoute({
    description: 'Returns a collection of links to all the available data object templates',
    operationId: 'GetTemplates',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(LinkCollectionSchema)) },
        },
        description: 'The link collection object.',
      },
      '400': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
        },
        description: 'Bad Request',
      },
      '401': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
        },
        description: 'Unauthorized',
      },
      '404': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
        },
        description: 'Not Found',
      },
      '500': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
        },
        description: 'Internal Server Error',
      },
    },
    summary: 'Get a list of all available data object tempaltes',
    tags: ['Templates'],
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
        'api-version': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('default')),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
