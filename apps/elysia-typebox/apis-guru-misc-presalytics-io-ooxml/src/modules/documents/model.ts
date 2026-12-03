import { t, type UnwrapSchema } from 'elysia'
import { ChildObjectsSchema, DocumentSchema, DocumentTypeSchema } from '../../components/schemas'

export const DocumentsModel = {
  documents_postBody: t.Form(
    {
      file: t.File({
        title: 'Story File',
        description: 'The file to upload.  Must be of type .pptx, ppt',
      }),
      storyId: t.String({
        format: 'uuid',
        title: 'Story Id',
        description: 'The story_id of the document being uploaded.',
      }),
    },
    { title: 'Story file form data' },
  ),
  documents_postResponse200: t.Array(DocumentSchema),
  documents_childobjects_get_idParams: t.Object({
    id: t.String({ format: 'uuid', description: '' }),
  }),
  documents_childobjects_get_idResponse200: t.Array(ChildObjectsSchema),
  documents_clone_post_idParams: t.Object({
    id: t.String({ format: 'uuid', description: 'the Source document Id' }),
  }),
  documents_documenttype_getResponse200: t.Array(DocumentTypeSchema),
  documents_documenttype_typeid_get_type_idParams: t.Object({
    type_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  documents_documenttype_get_idParams: t.Object({
    id: t.String({ format: 'uuid', description: '' }),
  }),
  documents_download_get_id_orginalParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  documents_download_get_id_orginalQuery: t.Object({
    orginal: t.Optional(t.Boolean({ default: false })),
  }),
  documents_get_idParams: t.Object({ id: t.String({ format: 'uuid', description: '' }) }),
  documents_delete_idParams: t.Object({ id: t.String({ format: 'uuid', description: '' }) }),
} as const

export type DocumentsModel = {
  [k in keyof typeof DocumentsModel]: UnwrapSchema<(typeof DocumentsModel)[k]>
}
