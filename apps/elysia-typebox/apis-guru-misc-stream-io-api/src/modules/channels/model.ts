import { t, type UnwrapSchema } from 'elysia'
import { ImageSizeRequestSchema, OnlyUserIDRequestSchema } from '../../components/schemas'

export const ChannelsModel = {
  QueryChannelsQuery: t.Object({
    client_id: t.Optional(t.String()),
    connection_id: t.Optional(t.String()),
  }),
  GetOrCreateChannel_type_1Params: t.Object({
    type: t.String({ maxLength: 64, title: 'Type', description: 'Channel type', writeOnly: true }),
  }),
  GetOrCreateChannel_type_1Query: t.Object({
    client_id: t.Optional(t.String()),
    connection_id: t.Optional(t.String()),
  }),
  UpdateChannelParams: t.Object({
    type: t.String({ writeOnly: true }),
    id: t.String({ writeOnly: true }),
  }),
  DeleteChannelParams: t.Object({
    type: t.String({
      title: 'Channel type',
      description: 'Channel type to interact with',
      writeOnly: true,
    }),
    id: t.String({
      title: 'Channel ID',
      description: 'Channel ID to interact with',
      writeOnly: true,
    }),
  }),
  DeleteChannelQuery: t.Object({ hard_delete: t.Optional(t.Boolean()) }),
  UpdateChannelPartialParams: t.Object({
    type: t.String({ writeOnly: true }),
    id: t.String({ writeOnly: true }),
  }),
  CreateCallParams: t.Object({
    type: t.String({ writeOnly: true }),
    id: t.String({ writeOnly: true }),
  }),
  SendEventParams: t.Object({
    type: t.String({
      title: 'Channel type',
      description: 'Channel type to interact with',
      writeOnly: true,
    }),
    id: t.String({
      title: 'Channel ID',
      description: 'Channel ID to interact with',
      writeOnly: true,
    }),
  }),
  UploadFileParams: t.Object({
    type: t.String({ writeOnly: true }),
    id: t.String({ writeOnly: true }),
  }),
  UploadFileBody: t.Union([
    t.Form({
      file: t.Optional(t.String({ title: 'File', description: 'file field' })),
      user: t.Optional(OnlyUserIDRequestSchema),
    }),
    t.Null(),
  ]),
  DeleteFileParams: t.Object({ type: t.String(), id: t.String() }),
  DeleteFileQuery: t.Object({
    url: t.Optional(t.String({ title: 'URL', description: 'File URL to delete', writeOnly: true })),
  }),
  HideChannelParams: t.Object({
    type: t.String({ writeOnly: true }),
    id: t.String({ writeOnly: true }),
  }),
  UploadImageParams: t.Object({
    type: t.String({ writeOnly: true }),
    id: t.String({ writeOnly: true }),
  }),
  UploadImageBody: t.Union([
    t.Form({
      file: t.Optional(t.String()),
      upload_sizes: t.Optional(
        t.ArrayQuery(ImageSizeRequestSchema, {
          title: 'Upload sizes',
          description: 'field with JSON-encoded array of image size configurations',
        }),
      ),
      user: t.Optional(OnlyUserIDRequestSchema),
    }),
    t.Null(),
  ]),
  DeleteImageParams: t.Object({ type: t.String(), id: t.String() }),
  DeleteImageQuery: t.Object({
    url: t.Optional(t.String({ title: 'URL', description: 'File URL to delete', writeOnly: true })),
  }),
  SendMessageParams: t.Object({
    type: t.String({ writeOnly: true }),
    id: t.String({ writeOnly: true }),
  }),
  GetManyMessagesParams: t.Object({
    type: t.String({ writeOnly: true }),
    id: t.String({ writeOnly: true }),
  }),
  GetManyMessagesQuery: t.Object({
    ids: t.Optional(
      t.ArrayString(t.String(), { title: 'IDs', description: 'List of comma-separated IDs' }),
    ),
  }),
  GetOrCreateChannel_type_id_0Params: t.Object({
    type: t.String({ maxLength: 64, title: 'Type', description: 'Channel type', writeOnly: true }),
    id: t.String({ maxLength: 64, title: 'ID', description: 'Channel ID', writeOnly: true }),
  }),
  GetOrCreateChannel_type_id_0Query: t.Object({
    client_id: t.Optional(t.String()),
    connection_id: t.Optional(t.String()),
  }),
  MarkReadParams: t.Object({
    type: t.String({ writeOnly: true }),
    id: t.String({ writeOnly: true }),
  }),
  ShowChannelParams: t.Object({
    type: t.String({ writeOnly: true }),
    id: t.String({ writeOnly: true }),
  }),
  StopWatchingChannelParams: t.Object({
    type: t.String({ writeOnly: true }),
    id: t.String({ writeOnly: true }),
  }),
  StopWatchingChannelQuery: t.Object({
    client_id: t.Optional(t.String()),
    connection_id: t.Optional(t.String()),
  }),
  TruncateChannelParams: t.Object({
    type: t.String({ writeOnly: true }),
    id: t.String({ writeOnly: true }),
  }),
  MarkUnreadParams: t.Object({
    type: t.String({ writeOnly: true }),
    id: t.String({ writeOnly: true }),
  }),
} as const

export type ChannelsModel = {
  [k in keyof typeof ChannelsModel]: UnwrapSchema<(typeof ChannelsModel)[k]>
}
