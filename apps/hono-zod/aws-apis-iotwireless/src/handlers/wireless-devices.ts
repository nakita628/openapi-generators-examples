import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  TagSchema,
  DevEuiSchema,
  DeviceProfileIdSchema,
  ServiceProfileIdSchema,
  OtaaV11Schema,
  OtaaV10XSchema,
  AbpV11Schema,
  AbpV10XSchema,
  FPortsSchema,
  LoRaWANSendDataToDeviceSchema,
  SidewalkSendDataToDeviceSchema,
  UpdateAbpV11Schema,
  UpdateAbpV10XSchema,
  UpdateFPortsSchema,
} from '../components'

export const wirelessDevicesHandler = new Hono()
  .put(
    '/wireless-devices/:Id/thing',
    sValidator(
      'param',
      z.object({ Id: z.string().max(256).meta({ description: 'The ID of the wireless device.' }) }),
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
    sValidator(
      'json',
      z.object({
        ThingArn: z
          .string()
          .meta({ description: 'The ARN of the thing to associate with the wireless device.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wireless-devices/:Id/thing',
    sValidator(
      'param',
      z.object({ Id: z.string().max(256).meta({ description: 'The ID of the wireless device.' }) }),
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
  .get(
    '/wireless-devices',
    sValidator(
      'query',
      z.object({
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(250),
          )
          .meta({ description: 'The maximum number of results to return in this operation.' })
          .exactOptional(),
        nextToken: z.string().max(4096).exactOptional(),
        destinationName: z
          .string()
          .regex(/[a-zA-Z0-9-_]+/)
          .max(128)
          .exactOptional(),
        deviceProfileId: z.string().max(256).exactOptional(),
        serviceProfileId: z.string().max(256).exactOptional(),
        wirelessDeviceType: z.enum(['Sidewalk', 'LoRaWAN']).exactOptional(),
        fuotaTaskId: z
          .string()
          .max(256)
          .meta({ description: 'The ID of a FUOTA task.' })
          .exactOptional(),
        multicastGroupId: z
          .string()
          .max(256)
          .meta({ description: 'The ID of the multicast group.' })
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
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
    '/wireless-devices',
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
        Type: z.enum(['Sidewalk', 'LoRaWAN']).meta({ description: 'The wireless device type.' }),
        Name: z
          .string()
          .max(256)
          .meta({ description: 'The name of the new resource.' })
          .exactOptional(),
        Description: z
          .string()
          .max(2048)
          .meta({ description: 'The description of the new resource.' })
          .exactOptional(),
        DestinationName: z
          .string()
          .regex(/[a-zA-Z0-9-_]+/)
          .max(128)
          .meta({
            description: 'The name of the destination to assign to the new wireless device.',
          }),
        ClientRequestToken: z
          .string()
          .regex(/^[a-zA-Z0-9-_]+$/)
          .min(1)
          .max(64)
          .meta({
            description:
              'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
          })
          .exactOptional(),
        LoRaWAN: z
          .object({
            DevEui: z
              .intersection(DevEuiSchema, z.any().meta({ description: 'The DevEUI value.' }))
              .exactOptional(),
            DeviceProfileId: z
              .intersection(
                DeviceProfileIdSchema,
                z
                  .any()
                  .meta({
                    description: 'The ID of the device profile for the new wireless device.',
                  }),
              )
              .exactOptional(),
            ServiceProfileId: z
              .intersection(
                ServiceProfileIdSchema,
                z.any().meta({ description: 'The ID of the service profile.' }),
              )
              .exactOptional(),
            OtaaV1_1: z
              .intersection(
                OtaaV11Schema,
                z.any().meta({ description: 'OTAA device object for v1.1 for create APIs' }),
              )
              .exactOptional(),
            OtaaV1_0_x: z
              .intersection(
                OtaaV10XSchema,
                z.any().meta({ description: 'OTAA device object for create APIs for v1.0.x' }),
              )
              .exactOptional(),
            AbpV1_1: z
              .intersection(
                AbpV11Schema,
                z.any().meta({ description: 'ABP device object for create APIs for v1.1' }),
              )
              .exactOptional(),
            AbpV1_0_x: z
              .intersection(
                AbpV10XSchema,
                z.any().meta({ description: 'LoRaWAN object for create APIs' }),
              )
              .exactOptional(),
            FPorts: FPortsSchema.exactOptional(),
          })
          .meta({ description: 'LoRaWAN object for create functions.' })
          .exactOptional(),
        Tags: z
          .array(TagSchema)
          .min(0)
          .max(200)
          .meta({
            description:
              'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
          })
          .exactOptional(),
        Positioning: z
          .enum(['Enabled', 'Disabled'])
          .meta({
            description:
              'FPort values for the GNSS, stream, and ClockSync functions of the positioning information.',
          })
          .exactOptional(),
        Sidewalk: z
          .object({
            DeviceProfileId: z
              .intersection(
                DeviceProfileIdSchema,
                z.any().meta({ description: 'The ID of the Sidewalk device profile.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Sidewalk object for creating a wireless device.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wireless-devices/:Id/data#messageId',
    sValidator(
      'param',
      z.object({ Id: z.string().max(256).meta({ description: 'The ID of the wireless device.' }) }),
    ),
    sValidator(
      'query',
      z.object({
        messageId: z.string(),
        WirelessDeviceType: z.enum(['Sidewalk', 'LoRaWAN']).exactOptional(),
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
  .delete(
    '/wireless-devices/:Id',
    sValidator(
      'param',
      z.object({ Id: z.string().max(256).meta({ description: 'The ID of the wireless device.' }) }),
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
  .patch(
    '/wireless-devices/:Id',
    sValidator(
      'param',
      z.object({ Id: z.string().max(256).meta({ description: 'The ID of the wireless device.' }) }),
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
    sValidator(
      'json',
      z.object({
        DestinationName: z
          .string()
          .regex(/[a-zA-Z0-9-_]+/)
          .max(128)
          .meta({ description: 'The name of the new destination for the device.' })
          .exactOptional(),
        Name: z
          .string()
          .max(256)
          .meta({ description: 'The new name of the resource.' })
          .exactOptional(),
        Description: z
          .string()
          .max(2048)
          .meta({ description: 'The description of the new resource.' })
          .exactOptional(),
        LoRaWAN: z
          .object({
            DeviceProfileId: z
              .intersection(
                DeviceProfileIdSchema,
                z
                  .any()
                  .meta({ description: 'The ID of the device profile for the wireless device.' }),
              )
              .exactOptional(),
            ServiceProfileId: z
              .intersection(
                ServiceProfileIdSchema,
                z.any().meta({ description: 'The ID of the service profile.' }),
              )
              .exactOptional(),
            AbpV1_1: z
              .intersection(
                UpdateAbpV11Schema,
                z.any().meta({ description: 'ABP device object for update APIs for v1.1' }),
              )
              .exactOptional(),
            AbpV1_0_x: z
              .intersection(
                UpdateAbpV10XSchema,
                z.any().meta({ description: 'ABP device object for update APIs for v1.0.x' }),
              )
              .exactOptional(),
            FPorts: z
              .intersection(
                UpdateFPortsSchema,
                z
                  .any()
                  .meta({
                    description: 'FPorts object for the positioning information of the device.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'LoRaWAN object for update functions.' })
          .exactOptional(),
        Positioning: z
          .enum(['Enabled', 'Disabled'])
          .meta({
            description:
              'FPort values for the GNSS, stream, and ClockSync functions of the positioning information.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/wireless-devices/:Identifier/deregister',
    sValidator('param', z.object({ Identifier: z.string().max(256) })),
    sValidator(
      'query',
      z.object({ WirelessDeviceType: z.enum(['Sidewalk', 'LoRaWAN']).exactOptional() }),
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
  .get(
    '/wireless-devices/:Identifier#identifierType',
    sValidator('param', z.object({ Identifier: z.string().max(256) })),
    sValidator(
      'query',
      z.object({
        identifierType: z.enum([
          'WirelessDeviceId',
          'DevEui',
          'ThingName',
          'SidewalkManufacturingSn',
        ]),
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
  .get(
    '/wireless-devices/:Id/statistics',
    sValidator(
      'param',
      z.object({ Id: z.string().max(256).meta({ description: 'The ID of the wireless device.' }) }),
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
  .get(
    '/wireless-devices/:Id/data',
    sValidator(
      'param',
      z.object({ Id: z.string().max(256).meta({ description: 'The ID of the wireless device.' }) }),
    ),
    sValidator(
      'query',
      z.object({
        nextToken: z.string().max(4096).exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(250),
          )
          .meta({ description: 'The maximum number of results to return in this operation.' })
          .exactOptional(),
        WirelessDeviceType: z.enum(['Sidewalk', 'LoRaWAN']).exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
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
    '/wireless-devices/:Id/data',
    sValidator(
      'param',
      z.object({ Id: z.string().max(256).meta({ description: 'The ID of the wireless device.' }) }),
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
    sValidator(
      'json',
      z.object({
        TransmitMode: z
          .int()
          .min(0)
          .max(1)
          .meta({
            description:
              'The transmit mode to use to send data to the wireless device. Can be: <code>0</code> for UM (unacknowledge mode) or <code>1</code> for AM (acknowledge mode).',
          }),
        PayloadData: z
          .string()
          .regex(/^(?:[A-Za-z0-9+\/]{4})*(?:[A-Za-z0-9+\/]{2}==|[A-Za-z0-9+\/]{3}=)?$/)
          .max(2048)
          .meta({ description: 'The binary to be sent to the end device, encoded in base64.' }),
        WirelessMetadata: z
          .object({
            LoRaWAN: z
              .intersection(
                LoRaWANSendDataToDeviceSchema,
                z.any().meta({ description: 'LoRaWAN device info.' }),
              )
              .exactOptional(),
            Sidewalk: z
              .intersection(
                SidewalkSendDataToDeviceSchema,
                z.any().meta({ description: 'The Sidewalk account credentials.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'WirelessMetadata object.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wireless-devices/:Id/test',
    sValidator(
      'param',
      z.object({ Id: z.string().max(256).meta({ description: 'The ID of the wireless device.' }) }),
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
