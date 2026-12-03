import { Elysia } from 'elysia'
import { APIErrorSchema, LabelTemplateSchema } from '../../components/schemas'
import { LabelModel } from './model'

export const label = new Elysia()
  .model({ APIError: APIErrorSchema, LabelTemplate: LabelTemplateSchema })
  .get('/label/templates', () => { throw new Error('Not implemented') }, {
    response: { 200: LabelModel.listLabelTemplatesResponse200 },
    detail: {
      tags: ['miscellaneous'],
      summary: 'Returns a list of all label templates',
      operationId: 'listLabelTemplates',
    },
  })
  .get('/label/templates/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: LabelModel.getLabelTemplateInfoParams,
    response: { 200: LabelModel.getLabelTemplateInfoResponse200, default: 'APIError' },
    detail: {
      tags: ['miscellaneous'],
      summary: 'Returns all labels in a template',
      operationId: 'getLabelTemplateInfo',
    },
  })
