import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import {
  ApiResponseFailureSchema,
  ApiResponseSuccessSchema,
  MergeRequestSchema,
} from '../components'

export const mergeHandler = new Hono().post(
  '/merge',
  describeRoute({
    description:
      'Merge two or more PDFs together on AWS Lambda.\n### Authorize via Header of Request\n**Authorization: YOUR-API-KEY**',
    operationId: 'mergePost',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(ApiResponseSuccessSchema) } },
        description: 'A JSON object containing the url to the PDF and other meta data',
      },
      '401': {
        content: { 'application/json': { schema: resolver(ApiResponseFailureSchema) } },
        description: 'Failed to generate PDF',
      },
    },
    summary: 'Merge multiple PDFs together',
    tags: ['Merge / Combine Pdfs'],
  }),
  validator('json', MergeRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
