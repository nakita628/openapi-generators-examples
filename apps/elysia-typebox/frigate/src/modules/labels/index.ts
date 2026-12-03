import { Elysia } from 'elysia'
import { HTTPValidationErrorSchema, ValidationErrorSchema } from '../../components/schemas'
import { LabelsModel } from './model'

export const labels = new Elysia()
  .model({ HTTPValidationError: HTTPValidationErrorSchema, ValidationError: ValidationErrorSchema })
  .get('/labels', ({ query }) => { throw new Error('Not implemented') }, {
    query: LabelsModel.get_labels_labels_getQuery,
    response: { 200: LabelsModel.get_labels_labels_getResponse200, 422: 'HTTPValidationError' },
    detail: {
      tags: ['App'],
      summary: 'Get Labels',
      description: '**Access:** Any authenticated user.',
      operationId: 'get_labels_labels_get',
      security: [{ frigateUserAuth: [] }],
    },
  })
