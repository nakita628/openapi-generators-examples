import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const actionSetTypeConfigurationHandler = new Hono()
  .get(
    '/#Action=SetTypeConfiguration',
    sValidator(
      'query',
      v.object({
        TypeArn: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:([0-9]{12})?:type\/.+/,
            ),
            v.maxCodePoints(1024),
          ),
        ),
        Configuration: v.pipe(
          v.string(),
          v.regex(/[\s\S]+/),
          v.minCodePoints(1),
          v.maxCodePoints(204800),
        ),
        ConfigurationAlias: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9]{1,256}$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
        ),
        TypeName: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}/),
            v.minCodePoints(10),
            v.maxCodePoints(204),
          ),
        ),
        Type: v.optional(v.picklist(['RESOURCE', 'MODULE', 'HOOK'])),
        Action: v.literal('SetTypeConfiguration'),
        Version: v.literal('2010-05-15'),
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
    '/#Action=SetTypeConfiguration',
    sValidator(
      'query',
      v.object({ Action: v.literal('SetTypeConfiguration'), Version: v.literal('2010-05-15') }),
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
