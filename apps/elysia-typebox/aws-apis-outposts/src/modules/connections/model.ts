import { t, type UnwrapSchema } from 'elysia'

export const ConnectionsModel = {
  GetConnectionParams: t.Object({
    ConnectionId: t.String({ pattern: '^[a-zA-Z0-9+/=]{1,1024}$', minLength: 1, maxLength: 1024 }),
  }),
  GetConnectionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  StartConnectionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  StartConnectionBody: t.Object({
    DeviceSerialNumber: t.String({
      pattern: '^(\\w+)$',
      minLength: 1,
      maxLength: 100,
      description: ' The serial number of the dongle. ',
    }),
    AssetId: t.String({
      pattern: '^(\\w+)$',
      minLength: 1,
      maxLength: 100,
      description: ' The ID of the Outpost server. ',
    }),
    ClientPublicKey: t.String({
      pattern: '^[a-zA-Z0-9/+]{43}=$',
      minLength: 44,
      maxLength: 44,
      description: ' The public key of the client. ',
    }),
    NetworkInterfaceDeviceIndex: t.Integer({
      minimum: 0,
      maximum: 1,
      description: ' The device index of the network interface on the Outpost server. ',
    }),
  }),
} as const

export type ConnectionsModel = {
  [k in keyof typeof ConnectionsModel]: UnwrapSchema<(typeof ConnectionsModel)[k]>
}
