import { Elysia } from 'elysia'
import {
  BoundingBoxSchema,
  CheckBoxFieldSchema,
  DateFieldSchema,
  FillTemplateRequestSchema,
  FontSchema,
  HorizontalAlignSchema,
  ImageAnchorSchema,
  ImageFieldSchema,
  ResponseErrorSchema,
  ResponseOkHttpUrlSchema,
  ResponseOkListAppsApiRoutesTemplatesTemplateSchema,
  ResponseOkNoneTypeSchema,
  ResponseOkTemplateSchema,
  TemplateSchema,
  TextFieldSchema,
  UpdateTemplateRequestSchema,
  VerticalAlignSchema,
} from '../../components/schemas'
import { TemplatesModel } from './model'

export const templates = new Elysia()
  .model({
    BoundingBox: BoundingBoxSchema,
    CheckBoxField: CheckBoxFieldSchema,
    DateField: DateFieldSchema,
    FillTemplateRequest: FillTemplateRequestSchema,
    Font: FontSchema,
    HorizontalAlign: HorizontalAlignSchema,
    ImageAnchor: ImageAnchorSchema,
    ImageField: ImageFieldSchema,
    ResponseError: ResponseErrorSchema,
    ResponseOkHttpUrl: ResponseOkHttpUrlSchema,
    ResponseOkListAppsApiRoutesTemplatesTemplate:
      ResponseOkListAppsApiRoutesTemplatesTemplateSchema,
    ResponseOkNoneType: ResponseOkNoneTypeSchema,
    ResponseOkTemplate: ResponseOkTemplateSchema,
    Template: TemplateSchema,
    TextField: TextFieldSchema,
    UpdateTemplateRequest: UpdateTemplateRequestSchema,
    VerticalAlign: VerticalAlignSchema,
  })
  .get('/templates', ({ query }) => { throw new Error('Not implemented') }, {
    query: TemplatesModel.listQuery,
    response: {
      200: 'ResponseOkListAppsApiRoutesTemplatesTemplate',
      '4XX': 'ResponseError',
      '5XX': 'ResponseError',
    },
    detail: { tags: ['Templates'], summary: 'List ', operationId: 'list' },
  })
  .post('/templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: TemplatesModel.createBody,
    response: { 201: 'ResponseOkTemplate', '4XX': 'ResponseError', '5XX': 'ResponseError' },
    detail: { tags: ['Templates'], summary: 'Create', operationId: 'create' },
  })
  .get('/templates/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: TemplatesModel.getParams,
    response: { 200: 'ResponseOkTemplate', '4XX': 'ResponseError', '5XX': 'ResponseError' },
    detail: { tags: ['Templates'], summary: 'Get Template', operationId: 'get' },
  })
  .put('/templates/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TemplatesModel.updateParams,
    body: 'UpdateTemplateRequest',
    response: { 200: 'ResponseOkTemplate', '4XX': 'ResponseError', '5XX': 'ResponseError' },
    detail: { tags: ['Templates'], summary: 'Update', operationId: 'update' },
  })
  .delete('/templates/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: TemplatesModel.delete__templates__id__deleteParams,
    response: { 200: 'ResponseOkNoneType', '4XX': 'ResponseError', '5XX': 'ResponseError' },
    detail: {
      tags: ['Templates'],
      summary: 'Delete ',
      operationId: 'delete__templates__id__delete',
    },
  })
  .get('/templates/:id/file', ({ params }) => { throw new Error('Not implemented') }, {
    params: TemplatesModel.get_file_templates__id__file_getParams,
    response: { 200: 'ResponseOkHttpUrl', '4XX': 'ResponseError', '5XX': 'ResponseError' },
    detail: {
      tags: ['Templates'],
      summary: 'Get File',
      operationId: 'get_file_templates__id__file_get',
    },
  })
  .post('/templates/:id/fill', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TemplatesModel.fillParams,
    body: 'FillTemplateRequest',
    response: {
      200: TemplatesModel.fillResponse200,
      '4XX': 'ResponseError',
      '5XX': 'ResponseError',
    },
    detail: { tags: ['Templates'], summary: 'Fill', operationId: 'fill' },
  })
