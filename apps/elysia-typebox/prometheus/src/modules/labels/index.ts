import { Elysia } from 'elysia'
import { ErrorSchema, LabelsOutputBodySchema } from '../../components/schemas'
import { LabelsModel } from './model'

export const labels = new Elysia()
  .model({ Error: ErrorSchema, LabelsOutputBody: LabelsOutputBodySchema })
  .get('/labels', ({ query }) => { throw new Error('Not implemented') }, {
    query: LabelsModel.labelsQuery,
    response: { 200: 'LabelsOutputBody', default: 'Error' },
    detail: { tags: ['labels'], summary: 'Get label names', operationId: 'labels' },
  })
  .post('/labels', ({ body }) => { throw new Error('Not implemented') }, {
    body: LabelsModel.labelsPostBody,
    response: { 200: 'LabelsOutputBody', default: 'Error' },
    detail: { tags: ['labels'], summary: 'Get label names', operationId: 'labels-post' },
  })
