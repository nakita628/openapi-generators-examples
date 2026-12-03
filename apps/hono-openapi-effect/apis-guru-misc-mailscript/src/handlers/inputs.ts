import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ErrorResponseSchema, GetAllInputsResponseSchema } from '../components'

export const inputsHandler = new Hono().get(
  '/inputs',
  describeRoute({
    description: '',
    operationId: 'getAllInputs',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(GetAllInputsResponseSchema)),
          },
        },
        description: 'successful operation',
      },
      '400': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
        },
        description: 'Invalid input',
      },
      '403': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
        },
        description: 'Bad credentials',
      },
    },
    summary: 'Get all inputs you have access to',
    tags: ['inputs'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.optionalKey(Schema.String) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
