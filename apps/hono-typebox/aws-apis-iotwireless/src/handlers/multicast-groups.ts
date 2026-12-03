import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  TagSchema,
  PingSlotPeriodSchema,
  SupportedRfRegionSchema,
  DlClassSchema,
  LoRaWANMulticastMetadataSchema,
  DlDrSchema,
  DlFreqSchema,
  SessionStartTimeTimestampSchema,
  SessionTimeoutSchema,
} from '../components'

export const multicastGroupsHandler = new Hono()
  .put(
    '/multicast-groups/:Id/wireless-device',
    tbValidator(
      'param',
      Type.Object({
        Id: Type.String({ maxLength: 256, description: 'The ID of the multicast group.' }),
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
        WirelessDeviceId: Type.String({
          maxLength: 256,
          description: 'The ID of the wireless device.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/multicast-groups/:Id/session',
    tbValidator(
      'param',
      Type.Object({
        Id: Type.String({ maxLength: 256, description: 'The ID of the multicast group.' }),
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
  .put(
    '/multicast-groups/:Id/session',
    tbValidator(
      'param',
      Type.Object({
        Id: Type.String({ maxLength: 256, description: 'The ID of the multicast group.' }),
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
        LoRaWAN: Type.Object(
          {
            DlDr: Type.Optional(DlDrSchema),
            DlFreq: Type.Optional(DlFreqSchema),
            SessionStartTime: Type.Optional(SessionStartTimeTimestampSchema),
            SessionTimeout: Type.Optional(SessionTimeoutSchema),
            PingSlotPeriod: Type.Optional(
              Type.Intersect([
                PingSlotPeriodSchema,
                Type.Any({ description: 'The PingSlotPeriod value.' }),
              ]),
            ),
          },
          { description: 'The LoRaWAN information used with the multicast session.' },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/multicast-groups/:Id/session',
    tbValidator(
      'param',
      Type.Object({
        Id: Type.String({ maxLength: 256, description: 'The ID of the multicast group.' }),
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
    '/multicast-groups',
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
    '/multicast-groups',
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
        Name: Type.Optional(
          Type.String({ maxLength: 256, description: 'The name of the multicast group.' }),
        ),
        Description: Type.Optional(
          Type.String({ maxLength: 2048, description: 'The description of the new resource.' }),
        ),
        ClientRequestToken: Type.Optional(
          Type.String({
            pattern: '^[a-zA-Z0-9-_]+$',
            minLength: 1,
            maxLength: 64,
            description:
              'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
          }),
        ),
        LoRaWAN: Type.Object(
          {
            RfRegion: Type.Optional(SupportedRfRegionSchema),
            DlClass: Type.Optional(DlClassSchema),
          },
          { description: 'The LoRaWAN information that is to be used with the multicast group.' },
        ),
        Tags: Type.Optional(
          Type.Array(TagSchema, {
            minItems: 0,
            maxItems: 200,
            description:
              'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/multicast-groups/:Id',
    tbValidator(
      'param',
      Type.Object({
        Id: Type.String({ maxLength: 256, description: 'The ID of the multicast group.' }),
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
    '/multicast-groups/:Id',
    tbValidator(
      'param',
      Type.Object({
        Id: Type.String({ maxLength: 256, description: 'The ID of the multicast group.' }),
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
    '/multicast-groups/:Id',
    tbValidator(
      'param',
      Type.Object({
        Id: Type.String({ maxLength: 256, description: 'The ID of the multicast group.' }),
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
        Name: Type.Optional(
          Type.String({ maxLength: 256, description: 'The name of the multicast group.' }),
        ),
        Description: Type.Optional(
          Type.String({ maxLength: 2048, description: 'The description of the new resource.' }),
        ),
        LoRaWAN: Type.Optional(
          Type.Object(
            {
              RfRegion: Type.Optional(SupportedRfRegionSchema),
              DlClass: Type.Optional(DlClassSchema),
            },
            { description: 'The LoRaWAN information that is to be used with the multicast group.' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/multicast-groups/:Id/wireless-devices/:WirelessDeviceId',
    tbValidator(
      'param',
      Type.Object({
        Id: Type.String({ maxLength: 256, description: 'The ID of the multicast group.' }),
        WirelessDeviceId: Type.String({
          maxLength: 256,
          description: 'The ID of the wireless device.',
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
    '/multicast-groups/:Id/data',
    tbValidator(
      'param',
      Type.Object({
        Id: Type.String({ maxLength: 256, description: 'The ID of the multicast group.' }),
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
        PayloadData: Type.String({
          pattern: '^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$',
          maxLength: 2048,
          description: 'The binary to be sent to the end device, encoded in base64.',
        }),
        WirelessMetadata: Type.Object(
          { LoRaWAN: Type.Optional(LoRaWANMulticastMetadataSchema) },
          { description: 'Wireless metadata that is to be sent to multicast group.' },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/multicast-groups/:Id/bulk',
    tbValidator(
      'param',
      Type.Object({
        Id: Type.String({ maxLength: 256, description: 'The ID of the multicast group.' }),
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
        QueryString: Type.Optional(
          Type.String({
            maxLength: 4096,
            description:
              'Query string used to search for wireless devices as part of the bulk associate and disassociate process.',
          }),
        ),
        Tags: Type.Optional(
          Type.Array(TagSchema, {
            minItems: 0,
            maxItems: 200,
            description:
              'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/multicast-groups/:Id/bulk',
    tbValidator(
      'param',
      Type.Object({
        Id: Type.String({ maxLength: 256, description: 'The ID of the multicast group.' }),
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
        QueryString: Type.Optional(
          Type.String({
            maxLength: 4096,
            description:
              'Query string used to search for wireless devices as part of the bulk associate and disassociate process.',
          }),
        ),
        Tags: Type.Optional(
          Type.Array(TagSchema, {
            minItems: 0,
            maxItems: 200,
            description:
              'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
