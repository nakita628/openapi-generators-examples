import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const largedataHandler = new Hono()
  .post(
    '/largedata/v4',
    sValidator('header', z.object({ 'x-request-id': z.uuid().exactOptional() })),
    sValidator(
      'json',
      z
        .object({
          description: z
            .string()
            .min(1)
            .max(1000)
            .meta({ description: 'Large data object description' })
            .exactOptional(),
          name: z
            .string()
            .min(1)
            .max(50)
            .meta({ description: 'Large data object name' })
            .exactOptional(),
        })
        .meta({
          description: 'Data upload creation request',
          examples: [{ description: 'Description for my large data', name: 'My large data' }],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/largedata/v4/devices/:trackingId/metadata',
    sValidator(
      'param',
      z.object({
        trackingId: z
          .string()
          .min(1)
          .max(50)
          .meta({
            description:
              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
          }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        pageToken: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-request-id': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/largedata/v4/health', (c) => { throw new Error('Not implemented') })
  .get('/largedata/v4/version', (c) => { throw new Error('Not implemented') })
  .post(
    '/largedata/v4/:dataId',
    sValidator(
      'param',
      z.object({
        dataId: z
          .string()
          .regex(/^DATA-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ description: 'Large data object identifier' }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        abort: z
          .stringbool()
          .default(false)
          .meta({ description: 'Flag telling if the data upload should be aborted' })
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-request-id': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/largedata/v4/:dataId',
    sValidator(
      'param',
      z.object({
        dataId: z
          .string()
          .regex(/^DATA-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ description: 'Large data object identifier' }),
      }),
    ),
    sValidator('header', z.object({ 'x-request-id': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/largedata/v4/:dataId/data',
    sValidator(
      'param',
      z.object({
        dataId: z
          .string()
          .regex(/^DATA-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ description: 'Large data object identifier' }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .meta({
            description: 'Byte offset to the data to be downloaded (inclusive, starts at zero)',
          })
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(10485760),
          )
          .meta({ description: 'Number of bytes of the data to download' })
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-request-id': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/largedata/v4/:dataId/metadata',
    sValidator(
      'param',
      z.object({
        dataId: z
          .string()
          .regex(/^DATA-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ description: 'Large data object identifier' }),
      }),
    ),
    sValidator('header', z.object({ 'x-request-id': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/largedata/v4/:dataId/parts',
    sValidator(
      'param',
      z.object({
        dataId: z
          .string()
          .regex(/^DATA-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ description: 'Large data object identifier' }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        pageToken: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-request-id': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/largedata/v4/:dataId/parts/:partNumber',
    sValidator(
      'param',
      z.object({
        dataId: z
          .string()
          .regex(/^DATA-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ description: 'Large data object identifier' }),
        partNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(10000),
          )
          .meta({ description: 'Part number for a large data object' }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        md5: z
          .string()
          .length(32)
          .meta({ description: 'MD5 digest of the data (hexadecimal representation)' })
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-request-id': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
