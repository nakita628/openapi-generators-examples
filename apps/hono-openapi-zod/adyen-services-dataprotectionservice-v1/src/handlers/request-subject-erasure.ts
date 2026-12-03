import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import {
  ServiceErrorSchema,
  SubjectErasureByPspReferenceRequestSchema,
  SubjectErasureResponseSchema,
} from '../components'

export const requestSubjectErasureHandler = new Hono().post(
  '/requestSubjectErasure',
  describeRoute({
    tags: ['General'],
    summary: 'Submit a Subject Erasure Request.',
    description: 'Sends the PSP reference containing the shopper data that should be deleted.',
    operationId: 'post-requestSubjectErasure',
    responses: {
      '200': {
        description: 'OK - the request has succeeded.',
        content: { 'application/json': { schema: resolver(SubjectErasureResponseSchema) } },
      },
      '400': {
        description: 'Bad Request - a problem reading or understanding the request.',
        content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
      },
      '401': {
        description: 'Unauthorized - authentication required.',
        content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
      },
      '403': {
        description: 'Forbidden - insufficient permissions to process the request.',
        content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
      },
      '422': {
        description: 'Unprocessable Entity - a request validation error.',
        content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
      },
      '500': {
        description: 'Internal Server Error - the server could not process the request.',
        content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
      },
    },
    security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
  }),
  validator('json', SubjectErasureByPspReferenceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
