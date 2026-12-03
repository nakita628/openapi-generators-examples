import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  DefenseReasonsRequestSchema,
  DefenseReasonsResponseSchema,
  ServiceErrorSchema,
} from '../components'

export const retrieveApplicableDefenseReasonsHandler = new Hono().post(
  '/retrieveApplicableDefenseReasons',
  describeRoute({
    tags: ['General'],
    summary: 'Get applicable defense reasons',
    description: 'Returns a list of all applicable defense reasons to defend a specific dispute.',
    operationId: 'post-retrieveApplicableDefenseReasons',
    security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              'retrieve-defense-reasons': {
                $ref: '#/components/examples/post-retrieveApplicableDefenseReasons-retrieve-defense-reasons-200',
              },
            },
            schema: resolver(Schema.toStandardSchemaV1(DefenseReasonsResponseSchema)),
          },
        },
        description: 'OK - the request has succeeded.',
      },
      '400': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
        },
        description: 'Bad Request - a problem reading or understanding the request.',
      },
      '401': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
        },
        description: 'Unauthorized - authentication required.',
      },
      '403': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
        },
        description: 'Forbidden - insufficient permissions to process the request.',
      },
      '422': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
        },
        description: 'Unprocessable Entity - a request validation error.',
      },
      '500': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceErrorSchema)) },
        },
        description: 'Internal Server Error - the server could not process the request.',
      },
    },
  }),
  validator('json', Schema.toStandardSchemaV1(DefenseReasonsRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
