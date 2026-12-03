import { t, type UnwrapSchema } from 'elysia'
import { AttachmentPublicContentListingSchema, ErrorSchema } from '../../components/schemas'

export const AttachmentPublicModel = {
  CREATE_AttachmentPublicHeaders: t.Object({
    'cache-control': t.Optional(t.String()),
    'user-agent': t.String(),
    'x-bunq-language': t.Optional(t.String()),
    'x-bunq-region': t.Optional(t.String()),
    'x-bunq-client-request-id': t.Optional(t.String()),
    'x-bunq-geolocation': t.Optional(t.String()),
    'x-bunq-client-authentication': t.String(),
  }),
  CREATE_AttachmentPublicResponse400: t.Object({ Error: t.Optional(ErrorSchema) }),
  READ_AttachmentPublicParams: t.Object({ itemId: t.Integer({ maximum: 9007199254740991 }) }),
  READ_AttachmentPublicHeaders: t.Object({
    'cache-control': t.Optional(t.String()),
    'user-agent': t.String(),
    'x-bunq-language': t.Optional(t.String()),
    'x-bunq-region': t.Optional(t.String()),
    'x-bunq-client-request-id': t.Optional(t.String()),
    'x-bunq-geolocation': t.Optional(t.String()),
    'x-bunq-client-authentication': t.String(),
  }),
  READ_AttachmentPublicResponse400: t.Object({ Error: t.Optional(ErrorSchema) }),
  List_all_Content_for_AttachmentPublicParams: t.Object({ 'attachment-publicUUID': t.String() }),
  List_all_Content_for_AttachmentPublicHeaders: t.Object({
    'cache-control': t.Optional(t.String()),
    'user-agent': t.String(),
    'x-bunq-language': t.Optional(t.String()),
    'x-bunq-region': t.Optional(t.String()),
    'x-bunq-client-request-id': t.Optional(t.String()),
    'x-bunq-geolocation': t.Optional(t.String()),
    'x-bunq-client-authentication': t.String(),
  }),
  List_all_Content_for_AttachmentPublicResponse200: t.Array(AttachmentPublicContentListingSchema),
  List_all_Content_for_AttachmentPublicResponse400: t.Object({ Error: t.Optional(ErrorSchema) }),
} as const

export type AttachmentPublicModel = {
  [k in keyof typeof AttachmentPublicModel]: UnwrapSchema<(typeof AttachmentPublicModel)[k]>
}
