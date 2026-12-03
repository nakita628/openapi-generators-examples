import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const connectionsHandler = new Hono()
  .get(
    '/connections/:ConnectionId',
    tbValidator(
      'param',
      Type.Object({
        ConnectionId: Type.String({
          pattern: '^[a-zA-Z0-9+/=]{1,1024}$',
          minLength: 1,
          maxLength: 1024,
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/connections',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        DeviceSerialNumber: Type.String({
          pattern: '^(\\w+)$',
          minLength: 1,
          maxLength: 100,
          description: ' The serial number of the dongle. ',
        }),
        AssetId: Type.String({
          pattern: '^(\\w+)$',
          minLength: 1,
          maxLength: 100,
          description: ' The ID of the Outpost server. ',
        }),
        ClientPublicKey: Type.String({
          pattern: '^[a-zA-Z0-9/+]{43}=$',
          minLength: 44,
          maxLength: 44,
          description: ' The public key of the client. ',
        }),
        NetworkInterfaceDeviceIndex: Type.Integer({
          minimum: 0,
          maximum: 1,
          description: ' The device index of the network interface on the Outpost server. ',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
