import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  TagSchema,
  S3BucketSchema,
  S3KeySchema,
  ConfigurationOptionSettingSchema,
} from '../components'

export const actionCreatePlatformVersionHandler = new Hono()
  .get(
    '/#Action=CreatePlatformVersion',
    sValidator(
      'query',
      v.object({
        PlatformName: v.string(),
        PlatformVersion: v.string(),
        PlatformDefinitionBundle: v.pipe(
          v.partial(
            v.object({
              S3Bucket: v.intersect([
                S3BucketSchema,
                v.pipe(v.any(), v.description('The Amazon S3 bucket where the data is located.')),
              ]),
              S3Key: v.intersect([
                S3KeySchema,
                v.pipe(v.any(), v.description('The Amazon S3 key where the data is located.')),
              ]),
            }),
          ),
          v.description('The bucket and key of an item stored in Amazon S3.'),
        ),
        EnvironmentName: v.optional(v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(40))),
        OptionSettings: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(ConfigurationOptionSettingSchema),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TagSchema),
          ),
        ),
        Action: v.literal('CreatePlatformVersion'),
        Version: v.literal('2010-12-01'),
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
    '/#Action=CreatePlatformVersion',
    sValidator(
      'query',
      v.object({ Action: v.literal('CreatePlatformVersion'), Version: v.literal('2010-12-01') }),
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
