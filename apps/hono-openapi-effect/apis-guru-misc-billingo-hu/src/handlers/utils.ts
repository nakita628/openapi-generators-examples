import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  IdSchema,
  BadRequestResponse,
  NotFoundResponse,
  ServerErrorResponse,
  UnauthorizedResponse,
  UnprocessableEntityResponse,
} from '../components'

export const utilsHandler = new Hono().get(
  '/utils/convert-legacy-id/:id',
  describeRoute({
    description: 'Retrieves the API v3 ID.',
    operationId: 'GetId',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(IdSchema)) } },
        description: 'Success response',
        headers: {
          'Retry-After': {
            description: 'How many seconds you have to wait before making new request.',
            schema: { format: 'int32', type: 'integer' },
          },
          'X-RateLimit-Limit': {
            description: 'Request limit per minute.',
            schema: { format: 'int32', type: 'integer' },
          },
          'X-RateLimit-Remaining': {
            description: 'The number of requests left for the time window.',
            schema: { format: 'int32', type: 'integer' },
          },
          'X-RateLimit-Reset': {
            description: 'The timestamp at which the current rate limit window resets.',
            schema: { format: 'int32', type: 'integer' },
          },
        },
      },
      '400': BadRequestResponse,
      '401': UnauthorizedResponse,
      '404': NotFoundResponse,
      '422': UnprocessableEntityResponse,
      '500': ServerErrorResponse,
    },
    summary: 'Convert legacy ID to v3 ID.',
    tags: ['Util'],
  }),
  validator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
