import { t, type UnwrapSchema } from 'elysia'

export const DocumentsModel = {
  post_simple_documents_resourceBody: t.Form({
    experimental: t.Optional(
      t.BooleanString({ description: 'Use the experimental processing workflow' }),
    ),
    file: t.File({ description: 'File to process' }),
    inbox_id: t.Optional(
      t.String({ description: 'Inbox to use. Default to the **invoice** inbox' }),
    ),
    key_value_flag: t.Optional(
      t.BooleanString({
        description: 'If true the result will only contains mapping of prediction = value',
        default: true,
      }),
    ),
  }),
  post_document_data_resourceParams: t.Object({ data_type: t.String({ default: 'document' }) }),
  post_document_queryParams: t.Object({ query_type: t.String() }),
  get_document_delete_resourceParams: t.Object({ document_id: t.String() }),
  delete_document_delete_resourceParams: t.Object({ document_id: t.String() }),
  delete_document_delete_resourceQuery: t.Object({
    how: t.Optional(t.UnionEnum(['FULL', 'SOURCE_FILES'], { default: 'predicted' })),
  }),
  post_document_compare_versions_resourceParams: t.Object({ document_id: t.String() }),
  get_document_transform_resourceParams: t.Object({ document_id: t.String() }),
  post_document_submit_eval_resourceParams: t.Object({ document_id: t.String() }),
  get_document_last_version_resourceParams: t.Object({ document_id: t.String() }),
  get_document_last_version_resourceQuery: t.Object({
    name: t.Optional(t.String()),
    source: t.Optional(t.String()),
    is_evaluated: t.Optional(t.Boolean({ default: false })),
  }),
  get_document_original_file_resourceParams: t.Object({ document_id: t.String() }),
  get_document_page_image_resourceParams: t.Object({
    page_range: t.String(),
    document_id: t.String(),
  }),
  get_document_page_image_thumbnail_resourceParams: t.Object({
    document_id: t.String(),
    page_range: t.String(),
  }),
  post_document_process_table_annotationParams: t.Object({ document_id: t.String() }),
  post_reprocess_document_resourceParams: t.Object({ document_id: t.String() }),
  post_reprocess_document_resourceQuery: t.Object({
    name: t.Optional(t.String({ default: 'reprocessed' })),
    reviewer: t.Optional(t.UnionEnum(['Human', 'Machine'], { default: 'Machine' })),
  }),
  post_reprocess_document_resourceHeaders: t.Object({ 'x-fields': t.Optional(t.String()) }),
  get_document_reverse_resourceParams: t.Object({
    page_range: t.String(),
    document_id: t.String(),
  }),
  post_document_status_data_resourceParams: t.Object({ document_id: t.String() }),
  post_document_status_data_resourceHeaders: t.Object({ 'x-fields': t.Optional(t.String()) }),
  get_document_text_resourceParams: t.Object({ document_id: t.String() }),
  get_document_workflow_resourceParams: t.Object({ document_id: t.String() }),
  get_document_workflow_resourceHeaders: t.Object({ 'x-fields': t.Optional(t.String()) }),
  post_documents_resourceParams: t.Object({ document_id: t.String() }),
  post_documents_resourceBody: t.Form({
    experimental: t.Optional(
      t.BooleanString({ description: 'Use the experimental processing workflow' }),
    ),
    file: t.File({ description: 'File to process' }),
    key_value_flag: t.Optional(
      t.BooleanString({
        description: 'If true the result will only contains mapping of prediction = value',
        default: false,
      }),
    ),
    sync: t.Optional(
      t.BooleanString({ description: 'Flag enable sync or async processing', default: true }),
    ),
  }),
  patch_document_copy_resourceParams: t.Object({ document_id: t.String() }),
  patch_document_move_resourceParams: t.Object({ document_id: t.String() }),
} as const

export type DocumentsModel = {
  [k in keyof typeof DocumentsModel]: UnwrapSchema<(typeof DocumentsModel)[k]>
}
