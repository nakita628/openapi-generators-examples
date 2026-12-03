import { Elysia, t } from 'elysia'
import {
  LabelSchema,
  IdSchema,
  NameSchema,
  PaginationCountSchema,
  PaginationLengthSchema,
  PaginationPageSchema,
  PaginationPageTotalSchema,
} from '../../components/schemas'
import { LabelsModel } from './model'

export const labels = new Elysia()
  .model({
    Label: LabelSchema,
    Id: IdSchema,
    Name: NameSchema,
    PaginationCount: PaginationCountSchema,
    PaginationLength: PaginationLengthSchema,
    PaginationPage: PaginationPageSchema,
    PaginationPageTotal: PaginationPageTotalSchema,
  })
  .get('/labels', ({ query }) => { throw new Error('Not implemented') }, {
    query: LabelsModel.getLabelsQuery,
    response: { 200: LabelsModel.getLabelsResponse200, 401: LabelsModel.getLabelsResponse401 },
    detail: { tags: ['Labels'], summary: 'List labels', operationId: 'getLabels' },
  })
  .post('/labels', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Label',
    response: {
      201: 'Label',
      400: LabelsModel.postLabelsResponse400,
      401: LabelsModel.postLabelsResponse401,
    },
    detail: { tags: ['Labels'], summary: 'Create label', operationId: 'postLabels' },
  })
  .get('/labels/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: LabelsModel.getLabelsByIdParams,
    response: {
      200: 'Label',
      401: LabelsModel.getLabelsByIdResponse401,
      404: LabelsModel.getLabelsByIdResponse404,
    },
    detail: { tags: ['Labels'], summary: 'Retrieve framework', operationId: 'getLabelsById' },
  })
  .put('/labels/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: LabelsModel.putLabelsByIdParams,
    body: 'Label',
    response: {
      200: 'Label',
      400: LabelsModel.putLabelsByIdResponse400,
      401: LabelsModel.putLabelsByIdResponse401,
      404: LabelsModel.putLabelsByIdResponse404,
    },
    detail: { tags: ['Labels'], summary: 'Update label', operationId: 'putLabelsById' },
  })
  .delete('/labels/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: LabelsModel.deleteLabelsByIdParams,
    response: { 204: t.Void(), 401: LabelsModel.deleteLabelsByIdResponse401 },
    detail: { tags: ['Labels'], summary: 'Delete label', operationId: 'deleteLabelsById' },
  })
  .patch('/labels/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: LabelsModel.patchLabelsByIdParams,
    body: 'Label',
    response: {
      200: 'Label',
      401: LabelsModel.patchLabelsByIdResponse401,
      404: LabelsModel.patchLabelsByIdResponse404,
    },
    detail: { tags: ['Labels'], summary: 'Partial update', operationId: 'patchLabelsById' },
  })
