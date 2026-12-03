import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { HyperparameterModelSchema } from '../components'

export const hyperparameterHandler = new Hono()
  .get(
    '/hyperparameter',
    describeRoute({
      description: 'Get entity global hyperparameters.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HyperparameterModelSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(HyperparameterModelSchema)) },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(HyperparameterModelSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Get hyperparameters',
      tags: ['Hyperparameter Management'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/hyperparameter',
    describeRoute({
      description:
        'Set entity global hyperparameters. Hyperparameters can be overwritten by user and planning level (add to JSON body).',
      responses: { '200': { description: 'Success' } },
      summary: 'Set hyperparameters',
      tags: ['Hyperparameter Management'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
    ),
    validator('json', Schema.toStandardSchemaV1(HyperparameterModelSchema)),
    (c) => { throw new Error('Not implemented') },
  )
