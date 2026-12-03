import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const connectionsHandler = new Hono()
  .get(
    '/connections/:ConnectionId',
    sValidator(
      'param',
      v.object({
        ConnectionId: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9+\/=]{1,1024}$/),
          v.minCodePoints(1),
          v.maxCodePoints(1024),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/connections',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        DeviceSerialNumber: v.pipe(
          v.pipe(v.string(), v.regex(/^(\w+)$/), v.minCodePoints(1), v.maxCodePoints(100)),
          v.description(' The serial number of the dongle. '),
        ),
        AssetId: v.pipe(
          v.pipe(v.string(), v.regex(/^(\w+)$/), v.minCodePoints(1), v.maxCodePoints(100)),
          v.description(' The ID of the Outpost server. '),
        ),
        ClientPublicKey: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\/+]{43}=$/), v.codePoints(44)),
          v.description(' The public key of the client. '),
        ),
        NetworkInterfaceDeviceIndex: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1)),
          v.description(' The device index of the network interface on the Outpost server. '),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
