import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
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
        content: { 'application/json': { schema: resolver(VeteranStatusConfirmationSchema) } },
        description: 'Confirmation status successfully retrieved',
      },
      '400': {
        content: { 'application/json': { schema: resolver(APIErrorSchema) } },
        description: 'Bad request - invalid or missing query parameters',
      },
      '401': {
        content: { 'application/json': { schema: resolver(AuthorizationErrorSchema) } },
        description: 'Missing API token',
      },
      '403': {
        content: { 'application/json': { schema: resolver(AuthorizationErrorSchema) } },
        description: 'Invalid API token',
      },
      '503': { description: 'We encountered a temporary error. Check back in the future.' },
    },
    security: [{ apikey: [] }],
    summary: "Get confirmation about an individual's Veteran status according to the VA",
    tags: ['veteran_confirmation_status'],
  }),
  validator('json', VeteranStatusRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
