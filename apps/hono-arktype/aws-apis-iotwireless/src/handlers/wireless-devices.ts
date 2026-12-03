import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
      type({
        Id: type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The ID of the wireless device.'),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        ThingArn: type('string').describe(
          'The ARN of the thing to associate with the wireless device.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wireless-devices/:Id/thing',
    sValidator(
      'param',
      type({
        Id: type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The ID of the wireless device.'),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wireless-devices',
    sValidator(
      'query',
      type({
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 250')
          .describe('The maximum number of results to return in this operation.'),
        'nextToken?': type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
        'destinationName?': type('string')
          .and(/[a-zA-Z0-9-_]+/)
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'deviceProfileId?': type('string').narrow(
          (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
        ),
        'serviceProfileId?': type('string').narrow(
          (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
        ),
        'wirelessDeviceType?': "'Sidewalk' | 'LoRaWAN'",
        'fuotaTaskId?': type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The ID of a FUOTA task.'),
        'multicastGroupId?': type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The ID of the multicast group.'),
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wireless-devices',
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        Type: type("'Sidewalk' | 'LoRaWAN'").describe('The wireless device type.'),
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The name of the new resource.'),
        'Description?': type('string')
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('The description of the new resource.'),
        DestinationName: type('string')
          .and(/[a-zA-Z0-9-_]+/)
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('The name of the destination to assign to the new wireless device.'),
        'ClientRequestToken?': type('string')
          .and(/^[a-zA-Z0-9-_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
          ),
        'LoRaWAN?': type({
          'DevEui?': type(DevEuiSchema).and(type('unknown').describe('The DevEUI value.')),
          'DeviceProfileId?': type(DeviceProfileIdSchema).and(
            type('unknown').describe('The ID of the device profile for the new wireless device.'),
          ),
          'ServiceProfileId?': type(ServiceProfileIdSchema).and(
            type('unknown').describe('The ID of the service profile.'),
          ),
          'OtaaV1_1?': type(OtaaV11Schema).and(
            type('unknown').describe('OTAA device object for v1.1 for create APIs'),
          ),
          'OtaaV1_0_x?': type(OtaaV10XSchema).and(
            type('unknown').describe('OTAA device object for create APIs for v1.0.x'),
          ),
          'AbpV1_1?': type(AbpV11Schema).and(
            type('unknown').describe('ABP device object for create APIs for v1.1'),
          ),
          'AbpV1_0_x?': type(AbpV10XSchema).and(
            type('unknown').describe('LoRaWAN object for create APIs'),
          ),
          'FPorts?': FPortsSchema,
        }).describe('LoRaWAN object for create functions.'),
        'Tags?': type(type(TagSchema).array())
          .and(type('0 <= unknown[] <= 200'))
          .describe(
            'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
          ),
        'Positioning?': type("'Enabled' | 'Disabled'").describe(
          'FPort values for the GNSS, stream, and ClockSync functions of the positioning information.',
        ),
        'Sidewalk?': type({
          'DeviceProfileId?': type(DeviceProfileIdSchema).and(
            type('unknown').describe('The ID of the Sidewalk device profile.'),
          ),
        }).describe('Sidewalk object for creating a wireless device.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wireless-devices/:Id/data#messageId',
    sValidator(
      'param',
      type({
        Id: type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The ID of the wireless device.'),
      }),
    ),
    sValidator(
      'query',
      type({ messageId: 'string', 'WirelessDeviceType?': "'Sidewalk' | 'LoRaWAN'" }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wireless-devices/:Id',
    sValidator(
      'param',
      type({
        Id: type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The ID of the wireless device.'),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/wireless-devices/:Id',
    sValidator(
      'param',
      type({
        Id: type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The ID of the wireless device.'),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        'DestinationName?': type('string')
          .and(/[a-zA-Z0-9-_]+/)
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('The name of the new destination for the device.'),
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The new name of the resource.'),
        'Description?': type('string')
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('The description of the new resource.'),
        'LoRaWAN?': type({
          'DeviceProfileId?': type(DeviceProfileIdSchema).and(
            type('unknown').describe('The ID of the device profile for the wireless device.'),
          ),
          'ServiceProfileId?': type(ServiceProfileIdSchema).and(
            type('unknown').describe('The ID of the service profile.'),
          ),
          'AbpV1_1?': type(UpdateAbpV11Schema).and(
            type('unknown').describe('ABP device object for update APIs for v1.1'),
          ),
          'AbpV1_0_x?': type(UpdateAbpV10XSchema).and(
            type('unknown').describe('ABP device object for update APIs for v1.0.x'),
          ),
          'FPorts?': type(UpdateFPortsSchema).and(
            type('unknown').describe(
              'FPorts object for the positioning information of the device.',
            ),
          ),
        }).describe('LoRaWAN object for update functions.'),
        'Positioning?': type("'Enabled' | 'Disabled'").describe(
          'FPort values for the GNSS, stream, and ClockSync functions of the positioning information.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/wireless-devices/:Identifier/deregister',
    sValidator(
      'param',
      type({
        Identifier: type('string').narrow(
          (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
        ),
      }),
    ),
    sValidator('query', type({ 'WirelessDeviceType?': "'Sidewalk' | 'LoRaWAN'" })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wireless-devices/:Identifier#identifierType',
    sValidator(
      'param',
      type({
        Identifier: type('string').narrow(
          (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
        ),
      }),
    ),
    sValidator(
      'query',
      type({
        identifierType: "'WirelessDeviceId' | 'DevEui' | 'ThingName' | 'SidewalkManufacturingSn'",
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wireless-devices/:Id/statistics',
    sValidator(
      'param',
      type({
        Id: type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The ID of the wireless device.'),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wireless-devices/:Id/data',
    sValidator(
      'param',
      type({
        Id: type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The ID of the wireless device.'),
      }),
    ),
    sValidator(
      'query',
      type({
        'nextToken?': type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 250')
          .describe('The maximum number of results to return in this operation.'),
        'WirelessDeviceType?': "'Sidewalk' | 'LoRaWAN'",
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wireless-devices/:Id/data',
    sValidator(
      'param',
      type({
        Id: type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The ID of the wireless device.'),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        TransmitMode: type('number.integer >= 0 & number.integer <= 1').describe(
          'The transmit mode to use to send data to the wireless device. Can be: <code>0</code> for UM (unacknowledge mode) or <code>1</code> for AM (acknowledge mode).',
        ),
        PayloadData: type('string')
          .and(/^(?:[A-Za-z0-9+\/]{4})*(?:[A-Za-z0-9+\/]{2}==|[A-Za-z0-9+\/]{3}=)?$/)
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('The binary to be sent to the end device, encoded in base64.'),
        'WirelessMetadata?': type({
          'LoRaWAN?': type(LoRaWANSendDataToDeviceSchema).and(
            type('unknown').describe('LoRaWAN device info.'),
          ),
          'Sidewalk?': type(SidewalkSendDataToDeviceSchema).and(
            type('unknown').describe('The Sidewalk account credentials.'),
          ),
        }).describe('WirelessMetadata object.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wireless-devices/:Id/test',
    sValidator(
      'param',
      type({
        Id: type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The ID of the wireless device.'),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
