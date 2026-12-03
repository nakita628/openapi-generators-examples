import { Elysia } from 'elysia'
import {
  ApiResponseFailureSchema,
  ApiResponseSuccessSchema,
  MergeRequestSchema,
} from '../../components/schemas'
import { MergeModel } from './model'

export const merge = new Elysia()
  .model({
    ApiResponseFailure: ApiResponseFailureSchema,
    ApiResponseSuccess: ApiResponseSuccessSchema,
    MergeRequest: MergeRequestSchema,
  })
  .post('/merge', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'MergeRequest',
    response: { 200: 'ApiResponseSuccess', 401: 'ApiResponseFailure' },
    detail: {
      tags: ['Merge / Combine Pdfs'],
      summary: 'Merge multiple PDFs together',
      description:
        'Merge two or more PDFs together on AWS Lambda.\n### Authorize via Header of Request\n**Authorization: YOUR-API-KEY**',
      operationId: 'mergePost',
    },
  })
