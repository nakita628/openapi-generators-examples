import { t, type UnwrapSchema } from 'elysia'
import {
  DocumentModelGetSchema,
  DocumentModelPaginatedSchema,
  InboxModelGetSchema,
} from '../../components/schemas'

export const InboxesModel = {
  get_inboxes_resourceHeaders: t.Object({ 'x-fields': t.Optional(t.String()) }),
  get_inboxes_resourceResponse200: t.Array(InboxModelGetSchema),
  post_inboxes_resourceHeaders: t.Object({ 'x-fields': t.Optional(t.String()) }),
  get_inbox_resourceParams: t.Object({ inbox_id: t.String() }),
  get_inbox_resourceHeaders: t.Object({ 'x-fields': t.Optional(t.String()) }),
  delete_inbox_resourceParams: t.Object({ inbox_id: t.String() }),
  patch_inbox_resourceParams: t.Object({ inbox_id: t.String() }),
  patch_inbox_resourceHeaders: t.Object({ 'x-fields': t.Optional(t.String()) }),
  get_inbox_document_versions_resourceParams: t.Object({ inbox_id: t.String() }),
  get_inbox_document_resourceParams: t.Object({ inbox_id: t.String() }),
  get_inbox_document_resourceHeaders: t.Object({ 'x-fields': t.Optional(t.String()) }),
  get_inbox_document_resourceResponse200: t.Array(DocumentModelGetSchema),
  delete_inbox_document_resourceParams: t.Object({ inbox_id: t.String() }),
  delete_inbox_document_resourceQuery: t.Object({
    how: t.Optional(t.UnionEnum(['FULL', 'SOURCE_FILES'], { default: 'FULL' })),
    what: t.Optional(t.UnionEnum(['ALL', 'DONE'], { default: 'ALL' })),
    start_date: t.Optional(t.Date()),
    end_date: t.Optional(t.Date()),
  }),
  get_inbox_paginated_resourceParams: t.Object({ inbox_id: t.String() }),
  get_inbox_paginated_resourceQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, default: 1 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991, default: 20 })),
    start_receive_date: t.Optional(t.Date()),
    end_receive_date: t.Optional(t.Date()),
    order_by: t.Optional(t.String()),
  }),
  get_inbox_paginated_resourceHeaders: t.Object({ 'x-fields': t.Optional(t.String()) }),
  get_inbox_paginated_resourceResponse200: t.Array(DocumentModelPaginatedSchema),
  post_inbox_reprocess_resourceParams: t.Object({ inbox_id: t.String() }),
  post_inbox_reprocess_resourceQuery: t.Object({
    name: t.Optional(t.String({ default: 'predicted' })),
    reviewer: t.Optional(t.UnionEnum(['Human', 'Machine'], { default: 'Machine' })),
  }),
  post_inbox_reprocess_resourceBody: t.Form({
    hints: t.Optional(
      t.String({
        description:
          'Additional hints as a dictionary. Example: {"VAT_number":{"blacklist":"XXXX.XXX.XXX", "whitelist": ["YYYY.YYY.YYY", "ZZZZ.ZZZ.ZZZ"]}}',
      }),
    ),
  }),
} as const

export type InboxesModel = {
  [k in keyof typeof InboxesModel]: UnwrapSchema<(typeof InboxesModel)[k]>
}
