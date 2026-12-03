import { t, type UnwrapSchema } from 'elysia'

export const MessagesModel = {
  postMessagesMetadataFiltersBody: t.Form({
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 50 }),
    ),
    metadata_0_key: t.Optional(t.String()),
    'metadata_0_values[]': t.Optional(t.ArrayQuery(t.String())),
    metadata_1_key: t.Optional(t.String()),
    'metadata_1_values[]': t.Optional(t.ArrayQuery(t.String())),
    metadata_2_key: t.Optional(t.String()),
    'metadata_2_values[]': t.Optional(t.ArrayQuery(t.String())),
    offset: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
  }),
  getMessagesByIDParams: t.Object({
    ID: t.Array(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 }), { maxItems: 100 }),
  }),
  getMessagesByIDMetadataParams: t.Object({
    ID: t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 }),
  }),
  getMessagesByIDMetadataQuery: t.Object({
    offset: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 50 }),
    ),
  }),
  postMessagesByIDMetadataParams: t.Object({
    ID: t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 }),
  }),
  postMessagesByIDMetadataBody: t.Form({
    metadata_0_key: t.Optional(t.String()),
    metadata_0_privacy: t.Optional(
      t.UnionEnum(['Public', 'Private', 'Bubbled', 'User'], { default: undefined }),
    ),
    'metadata_0_values[]': t.Optional(t.ArrayQuery(t.String())),
    metadata_1_key: t.Optional(t.String()),
    metadata_1_privacy: t.Optional(
      t.UnionEnum(['Public', 'Private', 'Bubbled', 'User'], { default: undefined }),
    ),
    'metadata_1_values[]': t.Optional(t.ArrayQuery(t.String())),
    metadata_2_key: t.Optional(t.String()),
    metadata_2_privacy: t.Optional(
      t.UnionEnum(['Public', 'Private', 'Bubbled', 'User'], { default: undefined }),
    ),
    'metadata_2_values[]': t.Optional(t.ArrayQuery(t.String())),
  }),
  getMessagesByIDMetadataCollectionsParams: t.Object({
    ID: t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 }),
  }),
} as const

export type MessagesModel = {
  [k in keyof typeof MessagesModel]: UnwrapSchema<(typeof MessagesModel)[k]>
}
