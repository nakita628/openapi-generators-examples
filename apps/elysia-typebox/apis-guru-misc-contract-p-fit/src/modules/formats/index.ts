import { Elysia, t } from 'elysia'
import {
  DocumentTypeModelSchema,
  DocumentTypeModelGetSchema,
  FormatModelGetSchema,
  FormatModelPatchSchema,
  FormatModelPostSchema,
  LabelModelSchema,
  OptionModelSchema,
  SectionModelSchema,
  TableModelSchema,
  TagFieldModelGetSchema,
} from '../../components/schemas'
import { FormatsModel } from './model'

export const formats = new Elysia()
  .model({
    DocumentTypeModel: DocumentTypeModelSchema,
    DocumentTypeModelGet: DocumentTypeModelGetSchema,
    FormatModelGet: FormatModelGetSchema,
    FormatModelPatch: FormatModelPatchSchema,
    FormatModelPost: FormatModelPostSchema,
    LabelModel: LabelModelSchema,
    OptionModel: OptionModelSchema,
    SectionModel: SectionModelSchema,
    TableModel: TableModelSchema,
    TagFieldModelGet: TagFieldModelGetSchema,
  })
  .get('/formats', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['formats'],
      summary: 'Get lists of format',
      description:
        'Return the formats\n\n**Deprecated**: display_name\n**Deprecated**: default_format',
      operationId: 'get_formats_resource',
    },
  })
  .post('/formats', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'FormatModelPost',
    response: { 403: t.Void() },
    detail: {
      tags: ['formats'],
      summary: 'Create format',
      description:
        'Create an new format\n\n**Deprecated**: display_name\n**Deprecated**: default_format\n\n**Permission required:** edit_format_settings',
      operationId: 'post_formats_resource',
    },
  })
  .get('/formats/document_types', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: FormatsModel.get_formats_doc_types_resourceHeaders,
    response: { 200: 'DocumentTypeModelGet', 403: t.Void() },
    detail: {
      tags: ['formats'],
      summary: 'Get supported document_types',
      description: '**Permission required:** edit_format_settings',
      operationId: 'get_formats_doc_types_resource',
    },
  })
  .get('/formats/:format_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: FormatsModel.get_format_resourceParams,
    response: { 403: t.Void() },
    detail: {
      tags: ['formats'],
      summary: 'Get format attributes',
      description:
        'Return the given format attributes\n\n**Deprecated**: display_name\n**Deprecated**: default_format\n\n**Permission required:** edit_format_settings / review',
      operationId: 'get_format_resource',
    },
  })
  .delete('/formats/:format_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: FormatsModel.delete_format_resourceParams,
    response: { 204: t.Void(), 403: t.Void() },
    detail: {
      tags: ['formats'],
      summary: 'Delete the format',
      description:
        '**WARNING** This will completely remove the documents, this is **not recoverable**\n\n**Permission required:** edit_format_settings',
      operationId: 'delete_format_resource',
    },
  })
  .patch('/formats/:format_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: FormatsModel.patch_format_resourceParams,
    headers: FormatsModel.patch_format_resourceHeaders,
    body: 'FormatModelPatch',
    response: { 200: 'FormatModelGet', 403: t.Void() },
    detail: {
      tags: ['formats'],
      summary: 'Update the format',
      description:
        'settings with the given attributes\n\n**Deprecated**: display_name\n**Deprecated**: default_format\n\n**Permission required:** edit_format_settings',
      operationId: 'patch_format_resource',
    },
  })
  .get('/formats/:format_id/tag_fields', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: FormatsModel.get_format_tag_fields_resourceParams,
    headers: FormatsModel.get_format_tag_fields_resourceHeaders,
    response: { 200: 'TagFieldModelGet', 403: t.Void() },
    detail: {
      tags: ['formats'],
      summary: 'Get tags values',
      description:
        'Get the tag fields values bound to the given scope.\n\nScope can be an inbox or a project\n\n\n**Permission required:** edit_format_settings / review',
      operationId: 'get_format_tag_fields_resource',
    },
  })
