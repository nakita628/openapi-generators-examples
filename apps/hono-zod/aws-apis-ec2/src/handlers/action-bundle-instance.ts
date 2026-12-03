import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { S3StorageSchema } from '../components'

export const actionBundleInstanceHandler = new Hono()
  .get(
    '/#Action=BundleInstance',
    sValidator(
      'query',
      z.object({
        InstanceId: z.string(),
        Storage: z
          .object({
            S3: z
              .intersection(
                S3StorageSchema,
                z.any().meta({ description: 'An Amazon S3 storage location.' }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'Describes the storage location for an instance store-backed AMI.',
          }),
        DryRun: z.stringbool().exactOptional(),
        Action: z.literal('BundleInstance'),
        Version: z.literal('2016-11-15'),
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
    '/#Action=BundleInstance',
    sValidator(
      'query',
      z.object({ Action: z.literal('BundleInstance'), Version: z.literal('2016-11-15') }),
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
