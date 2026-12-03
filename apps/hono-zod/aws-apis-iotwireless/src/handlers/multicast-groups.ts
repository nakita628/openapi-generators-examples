import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
    sValidator(
      'param',
      z.object({ Id: z.string().max(256).meta({ description: 'The ID of the multicast group.' }) }),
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
        WirelessDeviceId: z
          .string()
          .max(256)
          .meta({ description: 'The ID of the wireless device.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/multicast-groups/:Id/session',
    sValidator(
      'param',
      z.object({ Id: z.string().max(256).meta({ description: 'The ID of the multicast group.' }) }),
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
  .put(
    '/multicast-groups/:Id/session',
    sValidator(
      'param',
      z.object({ Id: z.string().max(256).meta({ description: 'The ID of the multicast group.' }) }),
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
        LoRaWAN: z
          .object({
            DlDr: DlDrSchema.exactOptional(),
            DlFreq: DlFreqSchema.exactOptional(),
            SessionStartTime: SessionStartTimeTimestampSchema.exactOptional(),
            SessionTimeout: SessionTimeoutSchema.exactOptional(),
            PingSlotPeriod: z
              .intersection(
                PingSlotPeriodSchema,
                z.any().meta({ description: 'The PingSlotPeriod value.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The LoRaWAN information used with the multicast session.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/multicast-groups/:Id/session',
    sValidator(
      'param',
      z.object({ Id: z.string().max(256).meta({ description: 'The ID of the multicast group.' }) }),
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
    '/multicast-groups',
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
    '/multicast-groups',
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
        Name: z
          .string()
          .max(256)
          .meta({ description: 'The name of the multicast group.' })
          .exactOptional(),
        Description: z
          .string()
          .max(2048)
          .meta({ description: 'The description of the new resource.' })
          .exactOptional(),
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
            RfRegion: SupportedRfRegionSchema.exactOptional(),
            DlClass: DlClassSchema.exactOptional(),
          })
          .meta({
            description: 'The LoRaWAN information that is to be used with the multicast group.',
          }),
        Tags: z
          .array(TagSchema)
          .min(0)
          .max(200)
          .meta({
            description:
              'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/multicast-groups/:Id',
    sValidator(
      'param',
      z.object({ Id: z.string().max(256).meta({ description: 'The ID of the multicast group.' }) }),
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
    '/multicast-groups/:Id',
    sValidator(
      'param',
      z.object({ Id: z.string().max(256).meta({ description: 'The ID of the multicast group.' }) }),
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
    '/multicast-groups/:Id',
    sValidator(
      'param',
      z.object({ Id: z.string().max(256).meta({ description: 'The ID of the multicast group.' }) }),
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
        Name: z
          .string()
          .max(256)
          .meta({ description: 'The name of the multicast group.' })
          .exactOptional(),
        Description: z
          .string()
          .max(2048)
          .meta({ description: 'The description of the new resource.' })
          .exactOptional(),
        LoRaWAN: z
          .object({
            RfRegion: SupportedRfRegionSchema.exactOptional(),
            DlClass: DlClassSchema.exactOptional(),
          })
          .meta({
            description: 'The LoRaWAN information that is to be used with the multicast group.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/multicast-groups/:Id/wireless-devices/:WirelessDeviceId',
    sValidator(
      'param',
      z.object({
        Id: z.string().max(256).meta({ description: 'The ID of the multicast group.' }),
        WirelessDeviceId: z
          .string()
          .max(256)
          .meta({ description: 'The ID of the wireless device.' }),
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
    '/multicast-groups/:Id/data',
    sValidator(
      'param',
      z.object({ Id: z.string().max(256).meta({ description: 'The ID of the multicast group.' }) }),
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
        PayloadData: z
          .string()
          .regex(/^(?:[A-Za-z0-9+\/]{4})*(?:[A-Za-z0-9+\/]{2}==|[A-Za-z0-9+\/]{3}=)?$/)
          .max(2048)
          .meta({ description: 'The binary to be sent to the end device, encoded in base64.' }),
        WirelessMetadata: z
          .object({ LoRaWAN: LoRaWANMulticastMetadataSchema.exactOptional() })
          .meta({ description: 'Wireless metadata that is to be sent to multicast group.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/multicast-groups/:Id/bulk',
    sValidator(
      'param',
      z.object({ Id: z.string().max(256).meta({ description: 'The ID of the multicast group.' }) }),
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
        QueryString: z
          .string()
          .max(4096)
          .meta({
            description:
              'Query string used to search for wireless devices as part of the bulk associate and disassociate process.',
          })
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/multicast-groups/:Id/bulk',
    sValidator(
      'param',
      z.object({ Id: z.string().max(256).meta({ description: 'The ID of the multicast group.' }) }),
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
        QueryString: z
          .string()
          .max(4096)
          .meta({
            description:
              'Query string used to search for wireless devices as part of the bulk associate and disassociate process.',
          })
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
