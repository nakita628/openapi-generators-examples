import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  APIErrorSchema,
  AuthorizationErrorSchema,
  VeteranStatusConfirmationSchema,
  VeteranStatusRequestSchema,
} from '../components'

export const statusHandler = new Hono().post(
  '/status',
  describeRoute({
    operationId: 'getVeteranStatus',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(VeteranStatusConfirmationSchema)),
          },
        },
        description: 'Confirmation status successfully retrieved',
      },
      '400': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(APIErrorSchema)) },
        },
        description: 'Bad request - invalid or missing query parameters',
      },
      '401': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(AuthorizationErrorSchema)),
          },
        },
        description: 'Missing API token',
      },
      '403': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(AuthorizationErrorSchema)),
          },
        },
        description: 'Invalid API token',
      },
      '503': { description: 'We encountered a temporary error. Check back in the future.' },
    },
    security: [{ apikey: [] }],
    summary: "Get confirmation about an individual's Veteran status according to the VA",
    tags: ['veteran_confirmation_status'],
  }),
  validator('json', Schema.toStandardSchemaV1(VeteranStatusRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
