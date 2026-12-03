import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { S3StorageSchema } from '../components'

export const actionBundleInstanceHandler = new Hono()
  .get(
    '/#Action=BundleInstance',
    sValidator(
      'query',
      v.object({
        InstanceId: v.string(),
        Storage: v.pipe(
          v.partial(
            v.object({
              S3: v.intersect([
                S3StorageSchema,
                v.pipe(v.any(), v.description('An Amazon S3 storage location.')),
              ]),
            }),
          ),
          v.description('Describes the storage location for an instance store-backed AMI.'),
        ),
        DryRun: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        Action: v.literal('BundleInstance'),
        Version: v.literal('2016-11-15'),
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
  .post(
    '/#Action=BundleInstance',
    sValidator(
      'query',
      v.object({ Action: v.literal('BundleInstance'), Version: v.literal('2016-11-15') }),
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
