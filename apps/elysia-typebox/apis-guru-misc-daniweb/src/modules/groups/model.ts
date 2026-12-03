import { t, type UnwrapSchema } from 'elysia'

export const GroupsModel = {
  getGroupsQuery: t.Object({
    offset: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 50 }),
    ),
  }),
  postGroupsBody: t.Form({
    description: t.String(),
    name: t.String(),
    passphrase: t.Optional(t.String()),
    privacy: t.UnionEnum(['Public', 'Unlisted', 'Private'], { default: undefined }),
    slug: t.String(),
  }),
  postGroupsMessagesMetadataFiltersBody: t.Form({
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
  getGroupsMessagesByIDParams: t.Object({
    ID: t.Array(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 }), { maxItems: 100 }),
  }),
  deleteGroupsMessagesByIDParams: t.Object({
    ID: t.Array(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 }), { maxItems: 100 }),
  }),
  getGroupsMessagesByIDMetadataParams: t.Object({
    ID: t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 }),
  }),
  getGroupsMessagesByIDMetadataQuery: t.Object({
    offset: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 50 }),
    ),
  }),
  postGroupsMessagesByIDMetadataParams: t.Object({
    ID: t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 }),
  }),
  postGroupsMessagesByIDMetadataBody: t.Form({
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
  getGroupsMessagesByIDMetadataCollectionsParams: t.Object({
    ID: t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 }),
  }),
  postGroupsSchedulesBody: t.Form({
    date: t.Optional(t.String()),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 50 }),
    ),
    offset: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
    roll_up: t.Optional(t.BooleanString({ default: false })),
    sort: t.Optional(t.UnionEnum(['asc', 'desc'], { default: 'desc' })),
  }),
  getGroupsStatusesQuery: t.Object({
    existing_membership: t.Optional(t.Boolean({ default: false })),
    offset: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 50 }),
    ),
  }),
  getGroupsByIDParams: t.Object({
    ID: t.Array(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 }), { maxItems: 100 }),
  }),
  patchGroupsByIDParams: t.Object({
    ID: t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 }),
  }),
  patchGroupsByIDBody: t.Form({
    description: t.Optional(t.String()),
    name: t.Optional(t.String()),
    passphrase: t.Optional(t.String()),
    privacy: t.Optional(t.UnionEnum(['Public', 'Unlisted', 'Private'], { default: undefined })),
    slug: t.Optional(t.String()),
  }),
  getGroupsByIDMembershipsParams: t.Object({
    ID: t.Array(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 }), { maxItems: 100 }),
  }),
  getGroupsByIDMembershipsQuery: t.Object({
    moderators_only: t.Optional(t.Boolean({ default: false })),
    offset: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
  }),
  postGroupsByIDMembershipsParams: t.Object({
    ID: t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 }),
  }),
  postGroupsByIDMembershipsBody: t.Form({
    passphrase: t.Optional(t.String()),
    user_id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  deleteGroupsByIDMembershipsParams: t.Object({
    ID: t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 }),
  }),
  patchGroupsByIDMembershipsParams: t.Object({
    ID: t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 }),
  }),
  patchGroupsByIDMembershipsBody: t.Form({
    moderator: t.Optional(t.BooleanString({ default: false })),
    user_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getGroupsByIDMessagesParams: t.Object({
    ID: t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 }),
  }),
  getGroupsByIDMessagesQuery: t.Object({
    gt_message_id: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    exclude_self: t.Optional(t.Boolean({ default: false })),
    include_deleted: t.Optional(t.Boolean({ default: false })),
    date: t.Optional(t.String()),
    bubbled: t.Optional(t.Boolean({ default: false })),
    record_seen: t.Optional(t.Boolean({ default: false })),
    timeout: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
    offset: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 50 }),
    ),
  }),
  postGroupsByIDMessagesParams: t.Object({
    ID: t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 }),
  }),
  postGroupsByIDMessagesBody: t.Form({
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
    text_emoticons: t.Optional(t.BooleanString({ default: false })),
    text_raw: t.String(),
  }),
  postGroupsByIDSchedulesParams: t.Object({
    ID: t.Array(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 }), { maxItems: 100 }),
  }),
  postGroupsByIDSchedulesBody: t.Form({
    date: t.Optional(t.String()),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 50 }),
    ),
    offset: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
    roll_up: t.Optional(t.BooleanString({ default: false })),
    sort: t.Optional(t.UnionEnum(['asc', 'desc'], { default: 'desc' })),
  }),
  getGroupsByIDStatusesParams: t.Object({
    ID: t.Array(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 }), { maxItems: 100 }),
  }),
} as const

export type GroupsModel = { [k in keyof typeof GroupsModel]: UnwrapSchema<(typeof GroupsModel)[k]> }
