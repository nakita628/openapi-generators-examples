import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import { ApplicationSecretSchema, ErrorModelSchema } from '../components'

export const secretHandler = new Hono()
  .get(
    '/Secret/:SecretId',
    describeRoute({
      description: 'Get the public visible Application secret object',
      operationId: 'GetApplicationSecret',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApplicationSecretSchema)),
            },
          },
          description: 'The application secret object.',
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
      summary: 'Get Application secret',
      tags: ['Application'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ SecretId: Schema.String }))),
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
  .put(
    '/Secret/:SecretId',
    describeRoute({
      description: 'Create / update an Application secret at the given resource location',
      operationId: 'PutApplicationSecret',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApplicationSecretSchema)),
            },
          },
          description: 'The application secret object.',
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
      summary: 'Create a new Application secret',
      tags: ['Application'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ SecretId: Schema.String }))),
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
  .delete(
    '/Secret/:SecretId',
    describeRoute({
      description: 'Deletes an Application secret from the given resource location',
      operationId: 'DeleteApplicationSecret',
      responses: {
        '204': { description: 'No Content' },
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
      summary: 'Deletes Application secret',
      tags: ['Application'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ SecretId: Schema.String }))),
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
