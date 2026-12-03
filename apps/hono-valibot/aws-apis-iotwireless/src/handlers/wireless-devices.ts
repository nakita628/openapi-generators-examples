import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.object({
        Id: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description('The ID of the wireless device.'),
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
    sValidator(
      'json',
      v.object({
        ThingArn: v.pipe(
          v.string(),
          v.description('The ARN of the thing to associate with the wireless device.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wireless-devices/:Id/thing',
    sValidator(
      'param',
      v.object({
        Id: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description('The ID of the wireless device.'),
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
  .get(
    '/wireless-devices',
    sValidator(
      'query',
      v.partial(
        v.object({
          maxResults: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(250),
            ),
            v.description('The maximum number of results to return in this operation.'),
          ),
          nextToken: v.pipe(v.string(), v.maxCodePoints(4096)),
          destinationName: v.pipe(v.string(), v.regex(/[a-zA-Z0-9-_]+/), v.maxCodePoints(128)),
          deviceProfileId: v.pipe(v.string(), v.maxCodePoints(256)),
          serviceProfileId: v.pipe(v.string(), v.maxCodePoints(256)),
          wirelessDeviceType: v.picklist(['Sidewalk', 'LoRaWAN']),
          fuotaTaskId: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(256)),
            v.description('The ID of a FUOTA task.'),
          ),
          multicastGroupId: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(256)),
            v.description('The ID of the multicast group.'),
          ),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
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
    '/wireless-devices',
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
        Type: v.pipe(
          v.picklist(['Sidewalk', 'LoRaWAN']),
          v.description('The wireless device type.'),
        ),
        Name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(256)),
            v.description('The name of the new resource.'),
          ),
        ),
        Description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(2048)),
            v.description('The description of the new resource.'),
          ),
        ),
        DestinationName: v.pipe(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9-_]+/), v.maxCodePoints(128)),
          v.description('The name of the destination to assign to the new wireless device.'),
        ),
        ClientRequestToken: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[a-zA-Z0-9-_]+$/),
              v.minCodePoints(1),
              v.maxCodePoints(64),
            ),
            v.description(
              'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
            ),
          ),
        ),
        LoRaWAN: v.optional(
          v.pipe(
            v.partial(
              v.object({
                DevEui: v.intersect([
                  DevEuiSchema,
                  v.pipe(v.any(), v.description('The DevEUI value.')),
                ]),
                DeviceProfileId: v.intersect([
                  DeviceProfileIdSchema,
                  v.pipe(
                    v.any(),
                    v.description('The ID of the device profile for the new wireless device.'),
                  ),
                ]),
                ServiceProfileId: v.intersect([
                  ServiceProfileIdSchema,
                  v.pipe(v.any(), v.description('The ID of the service profile.')),
                ]),
                OtaaV1_1: v.intersect([
                  OtaaV11Schema,
                  v.pipe(v.any(), v.description('OTAA device object for v1.1 for create APIs')),
                ]),
                OtaaV1_0_x: v.intersect([
                  OtaaV10XSchema,
                  v.pipe(v.any(), v.description('OTAA device object for create APIs for v1.0.x')),
                ]),
                AbpV1_1: v.intersect([
                  AbpV11Schema,
                  v.pipe(v.any(), v.description('ABP device object for create APIs for v1.1')),
                ]),
                AbpV1_0_x: v.intersect([
                  AbpV10XSchema,
                  v.pipe(v.any(), v.description('LoRaWAN object for create APIs')),
                ]),
                FPorts: FPortsSchema,
              }),
            ),
            v.description('LoRaWAN object for create functions.'),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.pipe(v.array(TagSchema), v.minLength(0), v.maxLength(200)),
            v.description(
              'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
            ),
          ),
        ),
        Positioning: v.optional(
          v.pipe(
            v.picklist(['Enabled', 'Disabled']),
            v.description(
              'FPort values for the GNSS, stream, and ClockSync functions of the positioning information.',
            ),
          ),
        ),
        Sidewalk: v.optional(
          v.pipe(
            v.partial(
              v.object({
                DeviceProfileId: v.intersect([
                  DeviceProfileIdSchema,
                  v.pipe(v.any(), v.description('The ID of the Sidewalk device profile.')),
                ]),
              }),
            ),
            v.description('Sidewalk object for creating a wireless device.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wireless-devices/:Id/data#messageId',
    sValidator(
      'param',
      v.object({
        Id: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description('The ID of the wireless device.'),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        messageId: v.string(),
        WirelessDeviceType: v.optional(v.picklist(['Sidewalk', 'LoRaWAN'])),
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
  .delete(
    '/wireless-devices/:Id',
    sValidator(
      'param',
      v.object({
        Id: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description('The ID of the wireless device.'),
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
  .patch(
    '/wireless-devices/:Id',
    sValidator(
      'param',
      v.object({
        Id: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description('The ID of the wireless device.'),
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
    sValidator(
      'json',
      v.partial(
        v.object({
          DestinationName: v.pipe(
            v.pipe(v.string(), v.regex(/[a-zA-Z0-9-_]+/), v.maxCodePoints(128)),
            v.description('The name of the new destination for the device.'),
          ),
          Name: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(256)),
            v.description('The new name of the resource.'),
          ),
          Description: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(2048)),
            v.description('The description of the new resource.'),
          ),
          LoRaWAN: v.pipe(
            v.partial(
              v.object({
                DeviceProfileId: v.intersect([
                  DeviceProfileIdSchema,
                  v.pipe(
                    v.any(),
                    v.description('The ID of the device profile for the wireless device.'),
                  ),
                ]),
                ServiceProfileId: v.intersect([
                  ServiceProfileIdSchema,
                  v.pipe(v.any(), v.description('The ID of the service profile.')),
                ]),
                AbpV1_1: v.intersect([
                  UpdateAbpV11Schema,
                  v.pipe(v.any(), v.description('ABP device object for update APIs for v1.1')),
                ]),
                AbpV1_0_x: v.intersect([
                  UpdateAbpV10XSchema,
                  v.pipe(v.any(), v.description('ABP device object for update APIs for v1.0.x')),
                ]),
                FPorts: v.intersect([
                  UpdateFPortsSchema,
                  v.pipe(
                    v.any(),
                    v.description('FPorts object for the positioning information of the device.'),
                  ),
                ]),
              }),
            ),
            v.description('LoRaWAN object for update functions.'),
          ),
          Positioning: v.pipe(
            v.picklist(['Enabled', 'Disabled']),
            v.description(
              'FPort values for the GNSS, stream, and ClockSync functions of the positioning information.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/wireless-devices/:Identifier/deregister',
    sValidator('param', v.object({ Identifier: v.pipe(v.string(), v.maxCodePoints(256)) })),
    sValidator(
      'query',
      v.partial(v.object({ WirelessDeviceType: v.picklist(['Sidewalk', 'LoRaWAN']) })),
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
  .get(
    '/wireless-devices/:Identifier#identifierType',
    sValidator('param', v.object({ Identifier: v.pipe(v.string(), v.maxCodePoints(256)) })),
    sValidator(
      'query',
      v.object({
        identifierType: v.picklist([
          'WirelessDeviceId',
          'DevEui',
          'ThingName',
          'SidewalkManufacturingSn',
        ]),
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
  .get(
    '/wireless-devices/:Id/statistics',
    sValidator(
      'param',
      v.object({
        Id: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description('The ID of the wireless device.'),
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
  .get(
    '/wireless-devices/:Id/data',
    sValidator(
      'param',
      v.object({
        Id: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description('The ID of the wireless device.'),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          nextToken: v.pipe(v.string(), v.maxCodePoints(4096)),
          maxResults: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(250),
            ),
            v.description('The maximum number of results to return in this operation.'),
          ),
          WirelessDeviceType: v.picklist(['Sidewalk', 'LoRaWAN']),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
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
    '/wireless-devices/:Id/data',
    sValidator(
      'param',
      v.object({
        Id: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description('The ID of the wireless device.'),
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
    sValidator(
      'json',
      v.object({
        TransmitMode: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1)),
          v.description(
            'The transmit mode to use to send data to the wireless device. Can be: <code>0</code> for UM (unacknowledge mode) or <code>1</code> for AM (acknowledge mode).',
          ),
        ),
        PayloadData: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:[A-Za-z0-9+\/]{4})*(?:[A-Za-z0-9+\/]{2}==|[A-Za-z0-9+\/]{3}=)?$/),
            v.maxCodePoints(2048),
          ),
          v.description('The binary to be sent to the end device, encoded in base64.'),
        ),
        WirelessMetadata: v.optional(
          v.pipe(
            v.partial(
              v.object({
                LoRaWAN: v.intersect([
                  LoRaWANSendDataToDeviceSchema,
                  v.pipe(v.any(), v.description('LoRaWAN device info.')),
                ]),
                Sidewalk: v.intersect([
                  SidewalkSendDataToDeviceSchema,
                  v.pipe(v.any(), v.description('The Sidewalk account credentials.')),
                ]),
              }),
            ),
            v.description('WirelessMetadata object.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wireless-devices/:Id/test',
    sValidator(
      'param',
      v.object({
        Id: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description('The ID of the wireless device.'),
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
