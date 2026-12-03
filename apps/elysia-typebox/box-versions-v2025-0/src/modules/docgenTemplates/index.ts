import { Elysia, t } from 'elysia'
import {
  ClientErrorSchema,
  DocGenTagSchema,
  DocGenTagsSchema,
  DocGenTagsProcessingMessageSchema,
  DocGenTemplateSchema,
  DocGenTemplateBaseSchema,
  DocGenTemplateCreateRequestSchema,
  DocGenTemplatesSchema,
  FileReferenceSchema,
} from '../../components/schemas'
import { DocgenTemplatesModel } from './model'

export const docgenTemplates = new Elysia()
  .model({
    ClientError: ClientErrorSchema,
    DocGenTag: DocGenTagSchema,
    DocGenTags: DocGenTagsSchema,
    DocGenTagsProcessingMessage: DocGenTagsProcessingMessageSchema,
    DocGenTemplate: DocGenTemplateSchema,
    DocGenTemplateBase: DocGenTemplateBaseSchema,
    DocGenTemplateCreateRequest: DocGenTemplateCreateRequestSchema,
    DocGenTemplates: DocGenTemplatesSchema,
    FileReference: FileReferenceSchema,
  })
  .get('/docgen_templates', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: DocgenTemplatesModel.getDocgenTemplatesV20250Query,
    headers: DocgenTemplatesModel.getDocgenTemplatesV20250Headers,
    response: {
      200: 'DocGenTemplates',
      400: 'ClientError',
      401: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Box Doc Gen templates'],
      summary: 'List Box Doc Gen templates',
      description: 'Lists Box Doc Gen templates on which the user is a collaborator.',
      operationId: 'get_docgen_templates_v2025.0',
    },
  })
  .post('/docgen_templates', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: DocgenTemplatesModel.postDocgenTemplatesV20250Headers,
    body: 'DocGenTemplateCreateRequest',
    response: {
      201: 'DocGenTemplateBase',
      400: 'ClientError',
      403: 'ClientError',
      429: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Box Doc Gen templates'],
      summary: 'Create Box Doc Gen template',
      description: 'Marks a file as a Box Doc Gen template.',
      operationId: 'post_docgen_templates_v2025.0',
    },
  })
  .get('/docgen_templates/:template_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: DocgenTemplatesModel.getDocgenTemplatesIdV20250Params,
    headers: DocgenTemplatesModel.getDocgenTemplatesIdV20250Headers,
    response: {
      200: 'DocGenTemplate',
      401: 'ClientError',
      404: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Box Doc Gen templates'],
      summary: 'Get Box Doc Gen template by ID',
      description: 'Lists details of a specific Box Doc Gen template.',
      operationId: 'get_docgen_templates_id_v2025.0',
    },
  })
  .delete('/docgen_templates/:template_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: DocgenTemplatesModel.deleteDocgenTemplatesIdV20250Params,
    headers: DocgenTemplatesModel.deleteDocgenTemplatesIdV20250Headers,
    response: {
      204: t.Void(),
      400: 'ClientError',
      403: 'ClientError',
      404: 'ClientError',
      429: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Box Doc Gen templates'],
      summary: 'Delete Box Doc Gen template',
      description: 'Unmarks file as Box Doc Gen template.',
      operationId: 'delete_docgen_templates_id_v2025.0',
    },
  })
  .get('/docgen_templates/:template_id/tags', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: DocgenTemplatesModel.getDocgenTemplatesIdTagsV20250Params,
    query: DocgenTemplatesModel.getDocgenTemplatesIdTagsV20250Query,
    headers: DocgenTemplatesModel.getDocgenTemplatesIdTagsV20250Headers,
    response: {
      200: 'DocGenTags',
      202: 'DocGenTagsProcessingMessage',
      400: 'ClientError',
      403: 'ClientError',
      404: 'ClientError',
      429: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Box Doc Gen templates'],
      summary: 'List all Box Doc Gen template tags in template',
      description: 'Lists all tags in a Box Doc Gen template.',
      operationId: 'get_docgen_templates_id_tags_v2025.0',
    },
  })
