import { Elysia } from 'elysia'
import {
  CreateOrUpdateTemplateRequestSchema,
  DesignerTemplateSchema,
  FormatSchema,
  GeneratePDFPayloadSchema,
  OrientationSchema,
  PreviewModelSchema,
  PreviewResponseSchema,
  ResponseErrorSchema,
  ResponseOkDesignerTemplateSchema,
  ResponseOkListFillrEntitiesDesignerTemplateDesignerTemplateSchema,
  ResponseOkNoneTypeSchema,
  ResponseOkPreviewResponseSchema,
} from '../../components/schemas'
import { DesignerModel } from './model'

export const designer = new Elysia()
  .model({
    CreateOrUpdateTemplateRequest: CreateOrUpdateTemplateRequestSchema,
    DesignerTemplate: DesignerTemplateSchema,
    Format: FormatSchema,
    GeneratePDFPayload: GeneratePDFPayloadSchema,
    Orientation: OrientationSchema,
    PreviewModel: PreviewModelSchema,
    PreviewResponse: PreviewResponseSchema,
    ResponseError: ResponseErrorSchema,
    ResponseOkDesignerTemplate: ResponseOkDesignerTemplateSchema,
    ResponseOkListFillrEntitiesDesignerTemplateDesignerTemplate:
      ResponseOkListFillrEntitiesDesignerTemplateDesignerTemplateSchema,
    ResponseOkNoneType: ResponseOkNoneTypeSchema,
    ResponseOkPreviewResponse: ResponseOkPreviewResponseSchema,
  })
  .get('/designer/templates', ({ query }) => { throw new Error('Not implemented') }, {
    query: DesignerModel.list_templates_designer_templates__getQuery,
    response: {
      200: 'ResponseOkListFillrEntitiesDesignerTemplateDesignerTemplate',
      '4XX': 'ResponseError',
      '5XX': 'ResponseError',
    },
    detail: {
      tags: [],
      summary: 'List Templates',
      operationId: 'list_templates_designer_templates__get',
    },
  })
  .post('/designer/templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateOrUpdateTemplateRequest',
    response: { 201: 'ResponseOkDesignerTemplate', '4XX': 'ResponseError', '5XX': 'ResponseError' },
    detail: {
      tags: [],
      summary: 'Create Template',
      operationId: 'create_template_designer_templates__post',
    },
  })
  .post('/designer/templates/preview', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PreviewModel',
    response: { 200: 'ResponseOkPreviewResponse', '4XX': 'ResponseError', '5XX': 'ResponseError' },
    detail: {
      tags: [],
      summary: 'Preview',
      operationId: 'preview_designer_templates_preview_post',
    },
  })
  .get('/designer/templates/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DesignerModel.list_templates_designer_templates__id__getParams,
    response: { 200: 'ResponseOkDesignerTemplate', '4XX': 'ResponseError', '5XX': 'ResponseError' },
    detail: {
      tags: [],
      summary: 'List Templates',
      operationId: 'list_templates_designer_templates__id__get',
    },
  })
  .put('/designer/templates/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DesignerModel.update_template_designer_templates__id__putParams,
    body: 'CreateOrUpdateTemplateRequest',
    response: { 200: 'ResponseOkDesignerTemplate', '4XX': 'ResponseError', '5XX': 'ResponseError' },
    detail: {
      tags: [],
      summary: 'Update Template',
      operationId: 'update_template_designer_templates__id__put',
    },
  })
  .delete('/designer/templates/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DesignerModel.delete_designer_templates__id__deleteParams,
    response: { 200: 'ResponseOkNoneType', '4XX': 'ResponseError', '5XX': 'ResponseError' },
    detail: { tags: [], summary: 'Delete', operationId: 'delete_designer_templates__id__delete' },
  })
  .post('/designer/templates/:id/generate', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DesignerModel.generate_pdf_designer_templates__id__generate_postParams,
    body: 'GeneratePDFPayload',
    response: {
      200: DesignerModel.generate_pdf_designer_templates__id__generate_postResponse200,
      '4XX': 'ResponseError',
      '5XX': 'ResponseError',
    },
    detail: {
      tags: [],
      summary: 'Generate Pdf',
      operationId: 'generate_pdf_designer_templates__id__generate_post',
    },
  })
