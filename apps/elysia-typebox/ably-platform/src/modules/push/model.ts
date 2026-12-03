import { t, type UnwrapSchema } from 'elysia'
import { PushSchema, RecipientSchema } from '../../components/schemas'

export const PushModel = {
  getRegisteredPushDevicesQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'jsonp', 'msgpack', 'html'], { default: undefined })),
    deviceId: t.Optional(t.String()),
    clientId: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ maximum: 1000, default: 100 })),
  }),
  getRegisteredPushDevicesHeaders: t.Object({ 'x-ably-version': t.Optional(t.String()) }),
  registerPushDeviceQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'jsonp', 'msgpack', 'html'], { default: undefined })),
  }),
  registerPushDeviceHeaders: t.Object({ 'x-ably-version': t.Optional(t.String()) }),
  unregisterAllPushDevicesQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'jsonp', 'msgpack', 'html'], { default: undefined })),
    deviceId: t.Optional(t.String()),
    clientId: t.Optional(t.String()),
  }),
  unregisterAllPushDevicesHeaders: t.Object({ 'x-ably-version': t.Optional(t.String()) }),
  getPushDeviceDetailsParams: t.Object({ device_id: t.String() }),
  getPushDeviceDetailsQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'jsonp', 'msgpack', 'html'], { default: undefined })),
  }),
  getPushDeviceDetailsHeaders: t.Object({ 'x-ably-version': t.Optional(t.String()) }),
  putPushDeviceDetailsParams: t.Object({ device_id: t.String() }),
  putPushDeviceDetailsQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'jsonp', 'msgpack', 'html'], { default: undefined })),
  }),
  putPushDeviceDetailsHeaders: t.Object({ 'x-ably-version': t.Optional(t.String()) }),
  unregisterPushDeviceParams: t.Object({ device_id: t.String() }),
  unregisterPushDeviceQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'jsonp', 'msgpack', 'html'], { default: undefined })),
  }),
  unregisterPushDeviceHeaders: t.Object({ 'x-ably-version': t.Optional(t.String()) }),
  patchPushDeviceDetailsParams: t.Object({ device_id: t.String() }),
  patchPushDeviceDetailsQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'jsonp', 'msgpack', 'html'], { default: undefined })),
  }),
  patchPushDeviceDetailsHeaders: t.Object({ 'x-ably-version': t.Optional(t.String()) }),
  updatePushDeviceDetailsParams: t.Object({ device_id: t.String() }),
  updatePushDeviceDetailsQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'jsonp', 'msgpack', 'html'], { default: undefined })),
  }),
  updatePushDeviceDetailsHeaders: t.Object({ 'x-ably-version': t.Optional(t.String()) }),
  getPushSubscriptionsOnChannelsQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'jsonp', 'msgpack', 'html'], { default: undefined })),
    channel: t.Optional(t.String()),
    deviceId: t.Optional(t.String()),
    clientId: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ maximum: 1000, default: 100 })),
  }),
  getPushSubscriptionsOnChannelsHeaders: t.Object({ 'x-ably-version': t.Optional(t.String()) }),
  subscribePushDeviceToChannelQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'jsonp', 'msgpack', 'html'], { default: undefined })),
  }),
  subscribePushDeviceToChannelHeaders: t.Object({ 'x-ably-version': t.Optional(t.String()) }),
  subscribePushDeviceToChannelBody: t.Union([
    t.Object({
      channel: t.Optional(t.String({ description: 'Channel name.' })),
      deviceId: t.Optional(
        t.String({
          description: 'Must be set when clientId is empty, cannot be used with clientId.',
        }),
      ),
    }),
    t.Object({
      channel: t.Optional(t.String({ description: 'Channel name.' })),
      clientId: t.Optional(
        t.String({
          description: 'Must be set when deviceId is empty, cannot be used with deviceId.',
        }),
      ),
    }),
  ]),
  deletePushDeviceDetailsQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'jsonp', 'msgpack', 'html'], { default: undefined })),
    channel: t.Optional(t.String()),
    deviceId: t.Optional(t.String()),
    clientId: t.Optional(t.String()),
  }),
  deletePushDeviceDetailsHeaders: t.Object({ 'x-ably-version': t.Optional(t.String()) }),
  getChannelsWithPushSubscribersQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'jsonp', 'msgpack', 'html'], { default: undefined })),
  }),
  getChannelsWithPushSubscribersHeaders: t.Object({ 'x-ably-version': t.Optional(t.String()) }),
  getChannelsWithPushSubscribersResponse2XX: t.Array(t.String()),
  publishPushNotificationToDevicesQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'jsonp', 'msgpack', 'html'], { default: undefined })),
  }),
  publishPushNotificationToDevicesHeaders: t.Object({ 'x-ably-version': t.Optional(t.String()) }),
  publishPushNotificationToDevicesBody: t.Object({
    recipient: RecipientSchema,
    push: t.Optional(PushSchema),
  }),
} as const

export type PushModel = { [k in keyof typeof PushModel]: UnwrapSchema<(typeof PushModel)[k]> }
