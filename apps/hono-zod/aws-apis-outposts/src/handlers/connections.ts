import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const connectionsHandler = new Hono()
  .get(
    '/connections/:ConnectionId',
    sValidator(
      'param',
      z.object({
        ConnectionId: z
          .string()
          .regex(/^[a-zA-Z0-9+\/=]{1,1024}$/)
          .min(1)
          .max(1024),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/connections',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        DeviceSerialNumber: z
          .string()
          .regex(/^(\w+)$/)
          .min(1)
          .max(100)
          .meta({ description: ' The serial number of the dongle. ' }),
        AssetId: z
          .string()
          .regex(/^(\w+)$/)
          .min(1)
          .max(100)
          .meta({ description: ' The ID of the Outpost server. ' }),
        ClientPublicKey: z
          .string()
          .regex(/^[a-zA-Z0-9\/+]{43}=$/)
          .length(44)
          .meta({ description: ' The public key of the client. ' }),
        NetworkInterfaceDeviceIndex: z
          .int()
          .min(0)
          .max(1)
          .meta({
            description: ' The device index of the network interface on the Outpost server. ',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
