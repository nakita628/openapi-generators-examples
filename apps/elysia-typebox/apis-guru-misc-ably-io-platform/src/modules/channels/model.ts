import { t, type UnwrapSchema } from 'elysia'
import {
  ChannelDetailsSchema,
  MessageSchema,
  PresenceMessageSchema,
} from '../../components/schemas'

export const ChannelsModel = {
  getMetadataOfAllChannelsQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'jsonp', 'msgpack', 'html'], { default: undefined })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991, default: 100 })),
    prefix: t.Optional(t.String()),
    by: t.Optional(t.UnionEnum(['value', 'id'], { default: undefined })),
  }),
  getMetadataOfAllChannelsHeaders: t.Object({ 'x-ably-version': t.Optional(t.String()) }),
  getMetadataOfAllChannelsResponse2XX: t.Union([
    t.Array(ChannelDetailsSchema),
    t.Array(t.String()),
  ]),
  getMetadataOfChannelParams: t.Object({ channel_id: t.String() }),
  getMetadataOfChannelQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'jsonp', 'msgpack', 'html'], { default: undefined })),
  }),
  getMetadataOfChannelHeaders: t.Object({ 'x-ably-version': t.Optional(t.String()) }),
  getMessagesByChannelParams: t.Object({ channel_id: t.String() }),
  getMessagesByChannelQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'jsonp', 'msgpack', 'html'], { default: undefined })),
    start: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991, default: '100' })),
    end: t.Optional(t.String({ default: 'now' })),
    direction: t.Optional(t.UnionEnum(['forwards', 'backwards'], { default: 'backwards' })),
  }),
  getMessagesByChannelHeaders: t.Object({ 'x-ably-version': t.Optional(t.String()) }),
  getMessagesByChannelResponse2XX: t.Array(MessageSchema),
  publishMessagesToChannelParams: t.Object({ channel_id: t.String() }),
  publishMessagesToChannelQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'jsonp', 'msgpack', 'html'], { default: undefined })),
  }),
  publishMessagesToChannelHeaders: t.Object({ 'x-ably-version': t.Optional(t.String()) }),
  publishMessagesToChannelResponse2XX: t.Object({
    channel: t.Optional(t.String()),
    messageId: t.Optional(t.String()),
  }),
  getPresenceOfChannelParams: t.Object({ channel_id: t.String() }),
  getPresenceOfChannelQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'jsonp', 'msgpack', 'html'], { default: undefined })),
    clientId: t.Optional(t.String()),
    connectionId: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991, default: 100 })),
  }),
  getPresenceOfChannelHeaders: t.Object({ 'x-ably-version': t.Optional(t.String()) }),
  getPresenceOfChannelResponse200: t.Array(PresenceMessageSchema),
  getPresenceHistoryOfChannelParams: t.Object({ channel_id: t.String() }),
  getPresenceHistoryOfChannelQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'jsonp', 'msgpack', 'html'], { default: undefined })),
    start: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991, default: '100' })),
    end: t.Optional(t.String({ default: 'now' })),
    direction: t.Optional(t.UnionEnum(['forwards', 'backwards'], { default: 'backwards' })),
  }),
  getPresenceHistoryOfChannelHeaders: t.Object({ 'x-ably-version': t.Optional(t.String()) }),
  getPresenceHistoryOfChannelResponse2XX: t.Array(PresenceMessageSchema),
} as const

export type ChannelsModel = {
  [k in keyof typeof ChannelsModel]: UnwrapSchema<(typeof ChannelsModel)[k]>
}
