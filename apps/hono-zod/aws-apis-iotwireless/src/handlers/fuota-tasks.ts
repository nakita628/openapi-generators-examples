import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { TagSchema, SupportedRfRegionSchema, StartTimeSchema } from '../components'

export const fuotaTasksHandler = new Hono()
  .put(
    '/fuota-tasks/:Id/multicast-group',
    sValidator(
      'param',
      z.object({ Id: z.string().max(256).meta({ description: 'The ID of a FUOTA task.' }) }),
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
        MulticastGroupId: z
          .string()
          .max(256)
          .meta({ description: 'The ID of the multicast group.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/fuota-tasks/:Id/wireless-device',
    sValidator(
      'param',
      z.object({ Id: z.string().max(256).meta({ description: 'The ID of a FUOTA task.' }) }),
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
    '/fuota-tasks',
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
    '/fuota-tasks',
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
          .meta({ description: 'The name of a FUOTA task.' })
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
          .object({ RfRegion: SupportedRfRegionSchema.exactOptional() })
          .meta({ description: 'The LoRaWAN information used with a FUOTA task.' })
          .exactOptional(),
        FirmwareUpdateImage: z
          .string()
          .min(1)
          .max(4096)
          .meta({
            description:
              'The S3 URI points to a firmware update image that is to be used with a FUOTA task.',
          }),
        FirmwareUpdateRole: z
          .string()
          .min(1)
          .max(2048)
          .meta({ description: 'The firmware update role that is to be used with a FUOTA task.' }),
        Tags: z
          .array(TagSchema)
          .min(0)
          .max(200)
          .meta({
            description:
              'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
          })
          .exactOptional(),
        RedundancyPercent: z
          .int()
          .min(0)
          .max(100)
          .meta({
            description:
              'The percentage of added redundant fragments. For example, if firmware file is 100 bytes and fragment size is 10 bytes, with <code>RedundancyPercent</code> set to 50(%), the final number of encoded fragments is (100 / 10) + (100 / 10 * 50%) = 15.',
          })
          .exactOptional(),
        FragmentSizeBytes: z
          .int()
          .min(1)
          .meta({
            description:
              'The size of each fragment in bytes. Currently only supported in fuota tasks with multicast groups.',
          })
          .exactOptional(),
        FragmentIntervalMS: z
          .int()
          .min(1)
          .meta({
            description:
              "The interval of sending fragments in milliseconds. Currently the interval will be rounded to the nearest second. Note that this interval only controls the timing when the cloud sends the fragments down. The actual delay of receiving fragments at device side depends on the device's class and the communication delay with the cloud.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fuota-tasks/:Id',
    sValidator(
      'param',
      z.object({ Id: z.string().max(256).meta({ description: 'The ID of a FUOTA task.' }) }),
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
    '/fuota-tasks/:Id',
    sValidator(
      'param',
      z.object({ Id: z.string().max(256).meta({ description: 'The ID of a FUOTA task.' }) }),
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
          .object({ StartTime: StartTimeSchema.exactOptional() })
          .meta({ description: 'The LoRaWAN information used to start a FUOTA task.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/fuota-tasks/:Id',
    sValidator(
      'param',
      z.object({ Id: z.string().max(256).meta({ description: 'The ID of a FUOTA task.' }) }),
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
    '/fuota-tasks/:Id',
    sValidator(
      'param',
      z.object({ Id: z.string().max(256).meta({ description: 'The ID of a FUOTA task.' }) }),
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
          .meta({ description: 'The name of a FUOTA task.' })
          .exactOptional(),
        Description: z
          .string()
          .max(2048)
          .meta({ description: 'The description of the new resource.' })
          .exactOptional(),
        LoRaWAN: z
          .object({ RfRegion: SupportedRfRegionSchema.exactOptional() })
          .meta({ description: 'The LoRaWAN information used with a FUOTA task.' })
          .exactOptional(),
        FirmwareUpdateImage: z
          .string()
          .min(1)
          .max(4096)
          .meta({
            description:
              'The S3 URI points to a firmware update image that is to be used with a FUOTA task.',
          })
          .exactOptional(),
        FirmwareUpdateRole: z
          .string()
          .min(1)
          .max(2048)
          .meta({ description: 'The firmware update role that is to be used with a FUOTA task.' })
          .exactOptional(),
        RedundancyPercent: z
          .int()
          .min(0)
          .max(100)
          .meta({
            description:
              'The percentage of added redundant fragments. For example, if firmware file is 100 bytes and fragment size is 10 bytes, with <code>RedundancyPercent</code> set to 50(%), the final number of encoded fragments is (100 / 10) + (100 / 10 * 50%) = 15.',
          })
          .exactOptional(),
        FragmentSizeBytes: z
          .int()
          .min(1)
          .meta({
            description:
              'The size of each fragment in bytes. Currently only supported in fuota tasks with multicast groups.',
          })
          .exactOptional(),
        FragmentIntervalMS: z
          .int()
          .min(1)
          .meta({
            description:
              "The interval of sending fragments in milliseconds. Currently the interval will be rounded to the nearest second. Note that this interval only controls the timing when the cloud sends the fragments down. The actual delay of receiving fragments at device side depends on the device's class and the communication delay with the cloud.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/fuota-tasks/:Id/multicast-groups/:MulticastGroupId',
    sValidator(
      'param',
      z.object({
        Id: z.string().max(256).meta({ description: 'The ID of a FUOTA task.' }),
        MulticastGroupId: z
          .string()
          .max(256)
          .meta({ description: 'The ID of the multicast group.' }),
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
    '/fuota-tasks/:Id/wireless-devices/:WirelessDeviceId',
    sValidator(
      'param',
      z.object({
        Id: z.string().max(256).meta({ description: 'The ID of a FUOTA task.' }),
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
  .get(
    '/fuota-tasks/:Id/multicast-groups',
    sValidator(
      'param',
      z.object({ Id: z.string().max(256).meta({ description: 'The ID of a FUOTA task.' }) }),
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
