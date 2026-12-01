import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { CallbackRequestSchema } from '../components'

export const callbackHandler = new Hono().post(
  '/callback',
  describeRoute({
    operationId: 'callback',
    tags: ['dummy'],
    description: 'This is the dummy endpoint to generate the model classes',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.String.annotate({
                  description: 'dummy response',
                  jsonSchemaExamples: ['OK'],
                }),
              ),
            ),
          },
        },
      },
    },
  }),
  validator('json', Schema.toStandardSchemaV1(CallbackRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
