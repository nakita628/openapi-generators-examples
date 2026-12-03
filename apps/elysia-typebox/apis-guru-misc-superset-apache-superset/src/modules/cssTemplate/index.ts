import { Elysia } from 'elysia'
import {
  CssTemplateRestApiGetSchema,
  CssTemplateRestApiGetListSchema,
  CssTemplateRestApiPostSchema,
  CssTemplateRestApiPutSchema,
  Meta11Schema,
  Meta12Schema,
  Meta13Schema,
  RelatedResponseSchemaSchema,
  RelatedResultResponseSchema,
  GetDeleteIdsSchemaSchema,
  GetInfoSchemaSchema,
  GetItemSchemaSchema,
  GetListSchemaSchema,
  GetRelatedSchemaSchema,
} from '../../components/schemas'
import { CssTemplateModel } from './model'

export const cssTemplate = new Elysia()
  .model({
    CssTemplateRestApiGet: CssTemplateRestApiGetSchema,
    CssTemplateRestApiGetList: CssTemplateRestApiGetListSchema,
    CssTemplateRestApiPost: CssTemplateRestApiPostSchema,
    CssTemplateRestApiPut: CssTemplateRestApiPutSchema,
    Meta11: Meta11Schema,
    Meta12: Meta12Schema,
    Meta13: Meta13Schema,
    RelatedResponseSchema: RelatedResponseSchemaSchema,
    RelatedResultResponse: RelatedResultResponseSchema,
    GetDeleteIdsSchema: GetDeleteIdsSchemaSchema,
    GetInfoSchema: GetInfoSchemaSchema,
    GetItemSchema: GetItemSchemaSchema,
    GetListSchema: GetListSchemaSchema,
    GetRelatedSchema: GetRelatedSchemaSchema,
  })
  .get('/css_template', ({ query }) => { throw new Error('Not implemented') }, {
    query: CssTemplateModel.getCss_templateQuery,
    response: {
      200: CssTemplateModel.getCss_templateResponse200,
      400: CssTemplateModel.getCss_templateResponse400,
      401: CssTemplateModel.getCss_templateResponse401,
      422: CssTemplateModel.getCss_templateResponse422,
      500: CssTemplateModel.getCss_templateResponse500,
    },
    detail: {
      tags: ['CSS Templates'],
      description:
        'Get a list of CSS templates, use Rison or JSON query parameters for filtering, sorting, pagination and for selecting specific columns and metadata.',
      operationId: 'getCss_template',
      security: [{ jwt: [] }],
    },
  })
  .post('/css_template', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CssTemplateRestApiPost',
    response: {
      201: CssTemplateModel.postCss_templateResponse201,
      400: CssTemplateModel.postCss_templateResponse400,
      401: CssTemplateModel.postCss_templateResponse401,
      422: CssTemplateModel.postCss_templateResponse422,
      500: CssTemplateModel.postCss_templateResponse500,
    },
    detail: {
      tags: ['CSS Templates'],
      description: 'Create a CSS template',
      operationId: 'postCss_template',
      security: [{ jwt: [] }],
    },
  })
  .delete('/css_template', ({ query }) => { throw new Error('Not implemented') }, {
    query: CssTemplateModel.deleteCss_templateQuery,
    response: {
      200: CssTemplateModel.deleteCss_templateResponse200,
      401: CssTemplateModel.deleteCss_templateResponse401,
      404: CssTemplateModel.deleteCss_templateResponse404,
      422: CssTemplateModel.deleteCss_templateResponse422,
      500: CssTemplateModel.deleteCss_templateResponse500,
    },
    detail: {
      tags: ['CSS Templates'],
      description: 'Deletes multiple css templates in a bulk operation.',
      operationId: 'deleteCss_template',
      security: [{ jwt: [] }],
    },
  })
  .get('/css_template/_info', ({ query }) => { throw new Error('Not implemented') }, {
    query: CssTemplateModel.getCss_template_infoQuery,
    response: {
      200: CssTemplateModel.getCss_template_infoResponse200,
      400: CssTemplateModel.getCss_template_infoResponse400,
      401: CssTemplateModel.getCss_template_infoResponse401,
      422: CssTemplateModel.getCss_template_infoResponse422,
      500: CssTemplateModel.getCss_template_infoResponse500,
    },
    detail: {
      tags: ['CSS Templates'],
      description: 'Get metadata information about this API resource',
      operationId: 'getCss_template_info',
      security: [{ jwt: [] }],
    },
  })
  .get('/css_template/related/:column_name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CssTemplateModel.getCss_templateRelatedByColumn_nameParams,
    query: CssTemplateModel.getCss_templateRelatedByColumn_nameQuery,
    response: {
      200: 'RelatedResponseSchema',
      400: CssTemplateModel.getCss_templateRelatedByColumn_nameResponse400,
      401: CssTemplateModel.getCss_templateRelatedByColumn_nameResponse401,
      404: CssTemplateModel.getCss_templateRelatedByColumn_nameResponse404,
      500: CssTemplateModel.getCss_templateRelatedByColumn_nameResponse500,
    },
    detail: {
      tags: ['CSS Templates'],
      operationId: 'getCss_templateRelatedByColumn_name',
      security: [{ jwt: [] }],
    },
  })
  .get('/css_template/:pk', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CssTemplateModel.getCss_templateByPkParams,
    query: CssTemplateModel.getCss_templateByPkQuery,
    response: {
      200: CssTemplateModel.getCss_templateByPkResponse200,
      400: CssTemplateModel.getCss_templateByPkResponse400,
      401: CssTemplateModel.getCss_templateByPkResponse401,
      404: CssTemplateModel.getCss_templateByPkResponse404,
      422: CssTemplateModel.getCss_templateByPkResponse422,
      500: CssTemplateModel.getCss_templateByPkResponse500,
    },
    detail: {
      tags: ['CSS Templates'],
      description: 'Get a CSS template',
      operationId: 'getCss_templateByPk',
      security: [{ jwt: [] }],
    },
  })
  .put('/css_template/:pk', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CssTemplateModel.putCss_templateByPkParams,
    body: 'CssTemplateRestApiPut',
    response: {
      200: CssTemplateModel.putCss_templateByPkResponse200,
      400: CssTemplateModel.putCss_templateByPkResponse400,
      401: CssTemplateModel.putCss_templateByPkResponse401,
      404: CssTemplateModel.putCss_templateByPkResponse404,
      422: CssTemplateModel.putCss_templateByPkResponse422,
      500: CssTemplateModel.putCss_templateByPkResponse500,
    },
    detail: {
      tags: ['CSS Templates'],
      description: 'Update a CSS template',
      operationId: 'putCss_templateByPk',
      security: [{ jwt: [] }],
    },
  })
  .delete('/css_template/:pk', ({ params }) => { throw new Error('Not implemented') }, {
    params: CssTemplateModel.deleteCss_templateByPkParams,
    response: {
      200: CssTemplateModel.deleteCss_templateByPkResponse200,
      404: CssTemplateModel.deleteCss_templateByPkResponse404,
      422: CssTemplateModel.deleteCss_templateByPkResponse422,
      500: CssTemplateModel.deleteCss_templateByPkResponse500,
    },
    detail: {
      tags: ['CSS Templates'],
      description: 'Delete CSS template',
      operationId: 'deleteCss_templateByPk',
      security: [{ jwt: [] }],
    },
  })
