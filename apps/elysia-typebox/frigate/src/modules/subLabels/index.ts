import { Elysia } from 'elysia'
import { HTTPValidationErrorSchema, ValidationErrorSchema } from '../../components/schemas'
import { SubLabelsModel } from './model'

export const subLabels = new Elysia()
  .model({ HTTPValidationError: HTTPValidationErrorSchema, ValidationError: ValidationErrorSchema })
  .get('/sub_labels', ({ query }) => { throw new Error('Not implemented') }, {
    query: SubLabelsModel.get_sub_labels_sub_labels_getQuery,
    response: {
      200: SubLabelsModel.get_sub_labels_sub_labels_getResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['App'],
      summary: 'Get Sub Labels',
      description: '**Access:** Any authenticated user.',
      operationId: 'get_sub_labels_sub_labels_get',
      security: [{ frigateUserAuth: [] }],
    },
  })
