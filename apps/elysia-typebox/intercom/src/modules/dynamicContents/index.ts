import { Elysia, t } from 'elysia'
import {
  DynamicContentSchema,
  DynamicContentCreateRequestSchema,
  DynamicContentListSchema,
  DynamicContentUpdateRequestSchema,
  DynamicContentVariationSchema,
  DynamicContentVariationRequestSchema,
  ErrorSchema,
} from '../../components/schemas'
import { DynamicContentsModel } from './model'

export const dynamicContents = new Elysia()
  .model({
    DynamicContent: DynamicContentSchema,
    DynamicContentCreateRequest: DynamicContentCreateRequestSchema,
    DynamicContentList: DynamicContentListSchema,
    DynamicContentUpdateRequest: DynamicContentUpdateRequestSchema,
    DynamicContentVariation: DynamicContentVariationSchema,
    DynamicContentVariationRequest: DynamicContentVariationRequestSchema,
    Error: ErrorSchema,
  })
  .get('/dynamic_contents', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: DynamicContentsModel.listDynamicContentsQuery,
    headers: DynamicContentsModel.listDynamicContentsHeaders,
    response: { 200: 'DynamicContentList', 401: 'Error', 403: 'Error' },
    detail: {
      tags: ['Dynamic Content'],
      summary: 'List all dynamic content',
      description:
        'You can fetch a list of all dynamic content for a workspace, most recently updated first.\n\nRequires the `read_dynamic_content` or `read_write_dynamic_content` OAuth scope.\n',
      operationId: 'listDynamicContents',
    },
  })
  .post('/dynamic_contents', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: DynamicContentsModel.createDynamicContentHeaders,
    body: 'DynamicContentCreateRequest',
    response: { 201: 'DynamicContent', 400: 'Error', 401: 'Error', 403: 'Error', 422: 'Error' },
    detail: {
      tags: ['Dynamic Content'],
      summary: 'Create dynamic content',
      description:
        'You can create dynamic content.\n\nRequires the `read_write_dynamic_content` OAuth scope.\n',
      operationId: 'createDynamicContent',
    },
  })
  .get('/dynamic_contents/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: DynamicContentsModel.getDynamicContentParams,
    headers: DynamicContentsModel.getDynamicContentHeaders,
    response: { 200: 'DynamicContent', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Dynamic Content'],
      summary: 'Retrieve dynamic content',
      description:
        'You can fetch a single dynamic content by its id.\n\nRequires the `read_dynamic_content` or `read_write_dynamic_content` OAuth scope.\n',
      operationId: 'getDynamicContent',
    },
  })
  .put('/dynamic_contents/:id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: DynamicContentsModel.updateDynamicContentParams,
    headers: DynamicContentsModel.updateDynamicContentHeaders,
    body: 'DynamicContentUpdateRequest',
    response: {
      200: 'DynamicContent',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      422: 'Error',
    },
    detail: {
      tags: ['Dynamic Content'],
      summary: 'Update dynamic content',
      description:
        'You can update existing dynamic content. Only the fields you provide are changed.\n\nYou can also send this request with `PATCH`; it behaves the same as `PUT`.\n\nRequires the `read_write_dynamic_content` OAuth scope.\n',
      operationId: 'updateDynamicContent',
    },
  })
  .delete('/dynamic_contents/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: DynamicContentsModel.deleteDynamicContentParams,
    headers: DynamicContentsModel.deleteDynamicContentHeaders,
    response: { 204: t.Void(), 401: 'Error', 403: 'Error', 404: 'Error', 422: 'Error' },
    detail: {
      tags: ['Dynamic Content'],
      summary: 'Delete dynamic content',
      description:
        "You can delete a single dynamic content by its id. Dynamic content that is still used in an article can't be deleted.\n\nRequires the `read_write_dynamic_content` OAuth scope.\n",
      operationId: 'deleteDynamicContent',
    },
  })
