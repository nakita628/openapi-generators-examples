import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { TagSchema, StreamFileSchema } from '../components'

export const streamsHandler = new Hono()
  .get(
    '/streams/:streamId',
    sValidator(
      'param',
      z.object({
        streamId: z
          .string()
          .regex(/[a-zA-Z0-9_-]+/)
          .min(1)
          .max(128),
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
  .put(
    '/streams/:streamId',
    sValidator(
      'param',
      z.object({
        streamId: z
          .string()
          .regex(/[a-zA-Z0-9_-]+/)
          .min(1)
          .max(128),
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
    sValidator(
      'json',
      z.object({
        description: z
          .string()
          .regex(/[^\p{C}]+/u)
          .max(2028)
          .meta({ description: 'The description of the stream.' })
          .exactOptional(),
        files: z
          .array(StreamFileSchema)
          .min(1)
          .max(50)
          .meta({ description: 'The files associated with the stream.' })
          .exactOptional(),
        roleArn: z
          .string()
          .min(20)
          .max(2048)
          .meta({
            description:
              'An IAM role that allows the IoT service principal assumes to access your S3 files.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/streams/:streamId',
    sValidator(
      'param',
      z.object({
        streamId: z
          .string()
          .regex(/[a-zA-Z0-9_-]+/)
          .min(1)
          .max(128),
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
    sValidator(
      'json',
      z.object({
        description: z
          .string()
          .regex(/[^\p{C}]+/u)
          .max(2028)
          .meta({ description: 'A description of the stream.' })
          .exactOptional(),
        files: z
          .array(StreamFileSchema)
          .min(1)
          .max(50)
          .meta({ description: 'The files to stream.' }),
        roleArn: z
          .string()
          .min(20)
          .max(2048)
          .meta({
            description:
              'An IAM role that allows the IoT service principal to access your S3 files.',
          }),
        tags: z
          .array(TagSchema)
          .meta({ description: 'Metadata which can be used to manage streams.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/streams/:streamId',
    sValidator(
      'param',
      z.object({
        streamId: z
          .string()
          .regex(/[a-zA-Z0-9_-]+/)
          .min(1)
          .max(128),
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
    '/streams',
    sValidator(
      'query',
      z.object({
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .exactOptional(),
        nextToken: z.string().exactOptional(),
        isAscendingOrder: z.stringbool().exactOptional(),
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
