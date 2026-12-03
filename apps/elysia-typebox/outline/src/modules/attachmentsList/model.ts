import { t, type UnwrapSchema } from 'elysia'
import {
  AttachmentSchema,
  PaginationSchema,
  PolicySchema,
  SortingSchema,
} from '../../components/schemas'

export const AttachmentsListModel = {
  attachmentsListBody: t.Intersect([
    PaginationSchema,
    SortingSchema,
    t.Object({
      documentId: t.Optional(
        t.String({
          format: 'uuid',
          description: 'Filter to attachments associated with this document.',
        }),
      ),
      userId: t.Optional(
        t.String({ format: 'uuid', description: 'Filter to attachments uploaded by this user.' }),
      ),
    }),
  ]),
  attachmentsListResponse200: t.Object({
    data: t.Optional(t.Array(AttachmentSchema)),
    pagination: t.Optional(PaginationSchema),
    policies: t.Optional(t.Array(PolicySchema)),
  }),
  attachmentsListResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type AttachmentsListModel = {
  [k in keyof typeof AttachmentsListModel]: UnwrapSchema<(typeof AttachmentsListModel)[k]>
}
