import { Elysia, t } from 'elysia'
import { LabelsSchema, LabelsColorSchema, LabelsNameSchema } from '../../components/schemas'
import { LabelsModel } from './model'

export const labels = new Elysia()
  .model({ Labels: LabelsSchema, LabelsColor: LabelsColorSchema, LabelsName: LabelsNameSchema })
  .post('/labels', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: LabelsModel.addLabelsQuery,
    body: 'Labels',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['label'],
      summary: 'addLabels()',
      operationId: 'addLabels',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/labels/:idLabel', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: LabelsModel.getLabelsByIdLabelParams,
    query: LabelsModel.getLabelsByIdLabelQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['label'],
      summary: 'getLabelsByIdLabel()',
      operationId: 'getLabelsByIdLabel',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .put('/labels/:idLabel', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: LabelsModel.updateLabelsByIdLabelParams,
    query: LabelsModel.updateLabelsByIdLabelQuery,
    body: 'Labels',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['label'],
      summary: 'updateLabelsByIdLabel()',
      operationId: 'updateLabelsByIdLabel',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .delete('/labels/:idLabel', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: LabelsModel.deleteLabelsByIdLabelParams,
    query: LabelsModel.deleteLabelsByIdLabelQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['label'],
      summary: 'deleteLabelsByIdLabel()',
      operationId: 'deleteLabelsByIdLabel',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/labels/:idLabel/board', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: LabelsModel.getLabelsBoardByIdLabelParams,
    query: LabelsModel.getLabelsBoardByIdLabelQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['label'],
      summary: 'getLabelsBoardByIdLabel()',
      operationId: 'getLabelsBoardByIdLabel',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .get('/labels/:idLabel/board/:field', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: LabelsModel.getLabelsBoardByIdLabelByFieldParams,
    query: LabelsModel.getLabelsBoardByIdLabelByFieldQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['label'],
      summary: 'getLabelsBoardByIdLabelByField()',
      operationId: 'getLabelsBoardByIdLabelByField',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .put('/labels/:idLabel/color', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: LabelsModel.updateLabelsColorByIdLabelParams,
    query: LabelsModel.updateLabelsColorByIdLabelQuery,
    body: 'LabelsColor',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['label'],
      summary: 'updateLabelsColorByIdLabel()',
      operationId: 'updateLabelsColorByIdLabel',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
  .put('/labels/:idLabel/name', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: LabelsModel.updateLabelsNameByIdLabelParams,
    query: LabelsModel.updateLabelsNameByIdLabelQuery,
    body: 'LabelsName',
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['label'],
      summary: 'updateLabelsNameByIdLabel()',
      operationId: 'updateLabelsNameByIdLabel',
      security: [{ api_key: [] }, { api_token: [] }],
    },
  })
