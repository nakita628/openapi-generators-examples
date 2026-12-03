import { Elysia, t } from 'elysia'
import {
  ErrorSchema,
  LabelSchema,
  LabelCreateRequestSchema,
  LabelResponseSchema,
  LabelUpdateSchema,
  LabelsSchema,
  LabelsResponseSchema,
  LinkSchema,
  LinksSchema,
} from '../../components/schemas'
import { LabelsModel } from './model'

export const labels = new Elysia()
  .model({
    Error: ErrorSchema,
    Label: LabelSchema,
    LabelCreateRequest: LabelCreateRequestSchema,
    LabelResponse: LabelResponseSchema,
    LabelUpdate: LabelUpdateSchema,
    Labels: LabelsSchema,
    LabelsResponse: LabelsResponseSchema,
    Link: LinkSchema,
    Links: LinksSchema,
  })
  .get('/labels', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: LabelsModel.GetLabelsQuery,
    headers: LabelsModel.GetLabelsHeaders,
    response: { 200: 'LabelsResponse', default: 'Error' },
    detail: { tags: ['Labels'], summary: 'List all labels', operationId: 'GetLabels' },
  })
  .post('/labels', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'LabelCreateRequest',
    response: { 201: 'LabelResponse', default: 'Error' },
    detail: { tags: ['Labels'], summary: 'Create a label', operationId: 'PostLabels' },
  })
  .get('/labels/:labelID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: LabelsModel.GetLabelsIDParams,
    headers: LabelsModel.GetLabelsIDHeaders,
    response: { 200: 'LabelResponse', default: 'Error' },
    detail: { tags: ['Labels'], summary: 'Retrieve a label', operationId: 'GetLabelsID' },
  })
  .delete('/labels/:labelID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: LabelsModel.DeleteLabelsIDParams,
    headers: LabelsModel.DeleteLabelsIDHeaders,
    response: { 204: t.Void(), 404: 'Error', default: 'Error' },
    detail: { tags: ['Labels'], summary: 'Delete a label', operationId: 'DeleteLabelsID' },
  })
  .patch('/labels/:labelID', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: LabelsModel.PatchLabelsIDParams,
    headers: LabelsModel.PatchLabelsIDHeaders,
    body: 'LabelUpdate',
    response: { 200: 'LabelResponse', 404: 'Error', default: 'Error' },
    detail: { tags: ['Labels'], summary: 'Update a label', operationId: 'PatchLabelsID' },
  })
