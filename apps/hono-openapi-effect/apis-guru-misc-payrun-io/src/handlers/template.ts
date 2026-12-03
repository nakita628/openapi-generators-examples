import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import { ErrorModelSchema } from '../components'

export const templateHandler = new Hono().get(
  '/Template/:DtoDataType',
  describeRoute({
    description: 'Returns a template instance of the specified data type',
    operationId: 'GetTemplateModel',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))),
          },
        },
        description: 'The data type template',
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
    summary: 'Get the object template',
    tags: ['Templates'],
  }),
  validator('param', Schema.toStandardSchemaV1(Schema.Struct({ DtoDataType: Schema.String }))),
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
