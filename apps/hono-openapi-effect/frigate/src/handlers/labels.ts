import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import { HTTPValidationErrorSchema } from '../components'

export const labelsHandler = new Hono().get(
  '/labels',
  describeRoute({
    tags: ['App'],
    summary: 'Get Labels',
    operationId: 'get_labels_labels_get',
    responses: {
      '200': {
        description: 'Successful Response',
        content: { 'application/json': { schema: {} } },
      },
      '422': {
        description: 'Validation Error',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
          },
        },
      },
    },
    security: [{ frigateUserAuth: [] }],
    description: '**Access:** Any authenticated user.',
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        camera: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
