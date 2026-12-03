import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator(
      'param',
      Type.Object({
        Id: Type.String({ maxLength: 256, description: 'The ID of the wireless device.' }),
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
    tbValidator(
      'json',
      Type.Object({
        ThingArn: Type.String({
          description: 'The ARN of the thing to associate with the wireless device.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wireless-devices/:Id/thing',
    tbValidator(
      'param',
      Type.Object({
        Id: Type.String({ maxLength: 256, description: 'The ID of the wireless device.' }),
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
  .get(
    '/wireless-devices',
    tbValidator(
      'query',
      Type.Object({
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        nextToken: Type.Optional(Type.String({ maxLength: 4096 })),
        destinationName: Type.Optional(Type.String({ pattern: '[a-zA-Z0-9-_]+', maxLength: 128 })),
        deviceProfileId: Type.Optional(Type.String({ maxLength: 256 })),
        serviceProfileId: Type.Optional(Type.String({ maxLength: 256 })),
        wirelessDeviceType: Type.Optional(
          Type.Union([Type.Literal('Sidewalk'), Type.Literal('LoRaWAN')]),
        ),
        fuotaTaskId: Type.Optional(
          Type.String({ maxLength: 256, description: 'The ID of a FUOTA task.' }),
        ),
        multicastGroupId: Type.Optional(
          Type.String({ maxLength: 256, description: 'The ID of the multicast group.' }),
        ),
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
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
    '/wireless-devices',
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
        Type: Type.Union([Type.Literal('Sidewalk'), Type.Literal('LoRaWAN')], {
          description: 'The wireless device type.',
        }),
        Name: Type.Optional(
          Type.String({ maxLength: 256, description: 'The name of the new resource.' }),
        ),
        Description: Type.Optional(
          Type.String({ maxLength: 2048, description: 'The description of the new resource.' }),
        ),
        DestinationName: Type.String({
          pattern: '[a-zA-Z0-9-_]+',
          maxLength: 128,
          description: 'The name of the destination to assign to the new wireless device.',
        }),
        ClientRequestToken: Type.Optional(
          Type.String({
            pattern: '^[a-zA-Z0-9-_]+$',
            minLength: 1,
            maxLength: 64,
            description:
              'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
          }),
        ),
        LoRaWAN: Type.Optional(
          Type.Object(
            {
              DevEui: Type.Optional(
                Type.Intersect([DevEuiSchema, Type.Any({ description: 'The DevEUI value.' })]),
              ),
              DeviceProfileId: Type.Optional(
                Type.Intersect([
                  DeviceProfileIdSchema,
                  Type.Any({
                    description: 'The ID of the device profile for the new wireless device.',
                  }),
                ]),
              ),
              ServiceProfileId: Type.Optional(
                Type.Intersect([
                  ServiceProfileIdSchema,
                  Type.Any({ description: 'The ID of the service profile.' }),
                ]),
              ),
              OtaaV1_1: Type.Optional(
                Type.Intersect([
                  OtaaV11Schema,
                  Type.Any({ description: 'OTAA device object for v1.1 for create APIs' }),
                ]),
              ),
              OtaaV1_0_x: Type.Optional(
                Type.Intersect([
                  OtaaV10XSchema,
                  Type.Any({ description: 'OTAA device object for create APIs for v1.0.x' }),
                ]),
              ),
              AbpV1_1: Type.Optional(
                Type.Intersect([
                  AbpV11Schema,
                  Type.Any({ description: 'ABP device object for create APIs for v1.1' }),
                ]),
              ),
              AbpV1_0_x: Type.Optional(
                Type.Intersect([
                  AbpV10XSchema,
                  Type.Any({ description: 'LoRaWAN object for create APIs' }),
                ]),
              ),
              FPorts: Type.Optional(FPortsSchema),
            },
            { description: 'LoRaWAN object for create functions.' },
          ),
        ),
        Tags: Type.Optional(
          Type.Array(TagSchema, {
            minItems: 0,
            maxItems: 200,
            description:
              'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
          }),
        ),
        Positioning: Type.Optional(
          Type.Union([Type.Literal('Enabled'), Type.Literal('Disabled')], {
            description:
              'FPort values for the GNSS, stream, and ClockSync functions of the positioning information.',
          }),
        ),
        Sidewalk: Type.Optional(
          Type.Object(
            {
              DeviceProfileId: Type.Optional(
                Type.Intersect([
                  DeviceProfileIdSchema,
                  Type.Any({ description: 'The ID of the Sidewalk device profile.' }),
                ]),
              ),
            },
            { description: 'Sidewalk object for creating a wireless device.' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wireless-devices/:Id/data#messageId',
    tbValidator(
      'param',
      Type.Object({
        Id: Type.String({ maxLength: 256, description: 'The ID of the wireless device.' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        messageId: Type.String(),
        WirelessDeviceType: Type.Optional(
          Type.Union([Type.Literal('Sidewalk'), Type.Literal('LoRaWAN')]),
        ),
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
  .delete(
    '/wireless-devices/:Id',
    tbValidator(
      'param',
      Type.Object({
        Id: Type.String({ maxLength: 256, description: 'The ID of the wireless device.' }),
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
  .patch(
    '/wireless-devices/:Id',
    tbValidator(
      'param',
      Type.Object({
        Id: Type.String({ maxLength: 256, description: 'The ID of the wireless device.' }),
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
    tbValidator(
      'json',
      Type.Object({
        DestinationName: Type.Optional(
          Type.String({
            pattern: '[a-zA-Z0-9-_]+',
            maxLength: 128,
            description: 'The name of the new destination for the device.',
          }),
        ),
        Name: Type.Optional(
          Type.String({ maxLength: 256, description: 'The new name of the resource.' }),
        ),
        Description: Type.Optional(
          Type.String({ maxLength: 2048, description: 'The description of the new resource.' }),
        ),
        LoRaWAN: Type.Optional(
          Type.Object(
            {
              DeviceProfileId: Type.Optional(
                Type.Intersect([
                  DeviceProfileIdSchema,
                  Type.Any({
                    description: 'The ID of the device profile for the wireless device.',
                  }),
                ]),
              ),
              ServiceProfileId: Type.Optional(
                Type.Intersect([
                  ServiceProfileIdSchema,
                  Type.Any({ description: 'The ID of the service profile.' }),
                ]),
              ),
              AbpV1_1: Type.Optional(
                Type.Intersect([
                  UpdateAbpV11Schema,
                  Type.Any({ description: 'ABP device object for update APIs for v1.1' }),
                ]),
              ),
              AbpV1_0_x: Type.Optional(
                Type.Intersect([
                  UpdateAbpV10XSchema,
                  Type.Any({ description: 'ABP device object for update APIs for v1.0.x' }),
                ]),
              ),
              FPorts: Type.Optional(
                Type.Intersect([
                  UpdateFPortsSchema,
                  Type.Any({
                    description: 'FPorts object for the positioning information of the device.',
                  }),
                ]),
              ),
            },
            { description: 'LoRaWAN object for update functions.' },
          ),
        ),
        Positioning: Type.Optional(
          Type.Union([Type.Literal('Enabled'), Type.Literal('Disabled')], {
            description:
              'FPort values for the GNSS, stream, and ClockSync functions of the positioning information.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/wireless-devices/:Identifier/deregister',
    tbValidator('param', Type.Object({ Identifier: Type.String({ maxLength: 256 }) })),
    tbValidator(
      'query',
      Type.Object({
        WirelessDeviceType: Type.Optional(
          Type.Union([Type.Literal('Sidewalk'), Type.Literal('LoRaWAN')]),
        ),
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
  .get(
    '/wireless-devices/:Identifier#identifierType',
    tbValidator('param', Type.Object({ Identifier: Type.String({ maxLength: 256 }) })),
    tbValidator(
      'query',
      Type.Object({
        identifierType: Type.Union([
          Type.Literal('WirelessDeviceId'),
          Type.Literal('DevEui'),
          Type.Literal('ThingName'),
          Type.Literal('SidewalkManufacturingSn'),
        ]),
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
  .get(
    '/wireless-devices/:Id/statistics',
    tbValidator(
      'param',
      Type.Object({
        Id: Type.String({ maxLength: 256, description: 'The ID of the wireless device.' }),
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
  .get(
    '/wireless-devices/:Id/data',
    tbValidator(
      'param',
      Type.Object({
        Id: Type.String({ maxLength: 256, description: 'The ID of the wireless device.' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        nextToken: Type.Optional(Type.String({ maxLength: 4096 })),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        WirelessDeviceType: Type.Optional(
          Type.Union([Type.Literal('Sidewalk'), Type.Literal('LoRaWAN')]),
        ),
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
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
    '/wireless-devices/:Id/data',
    tbValidator(
      'param',
      Type.Object({
        Id: Type.String({ maxLength: 256, description: 'The ID of the wireless device.' }),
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
    tbValidator(
      'json',
      Type.Object({
        TransmitMode: Type.Integer({
          minimum: 0,
          maximum: 1,
          description:
            'The transmit mode to use to send data to the wireless device. Can be: <code>0</code> for UM (unacknowledge mode) or <code>1</code> for AM (acknowledge mode).',
        }),
        PayloadData: Type.String({
          pattern: '^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$',
          maxLength: 2048,
          description: 'The binary to be sent to the end device, encoded in base64.',
        }),
        WirelessMetadata: Type.Optional(
          Type.Object(
            {
              LoRaWAN: Type.Optional(
                Type.Intersect([
                  LoRaWANSendDataToDeviceSchema,
                  Type.Any({ description: 'LoRaWAN device info.' }),
                ]),
              ),
              Sidewalk: Type.Optional(
                Type.Intersect([
                  SidewalkSendDataToDeviceSchema,
                  Type.Any({ description: 'The Sidewalk account credentials.' }),
                ]),
              ),
            },
            { description: 'WirelessMetadata object.' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wireless-devices/:Id/test',
    tbValidator(
      'param',
      Type.Object({
        Id: Type.String({ maxLength: 256, description: 'The ID of the wireless device.' }),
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
