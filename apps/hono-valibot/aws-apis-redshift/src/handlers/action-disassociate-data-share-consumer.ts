import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const actionDisassociateDataShareConsumerHandler = new Hono()
  .get(
    '/#Action=DisassociateDataShareConsumer',
    sValidator(
      'query',
      v.object({
        DataShareArn: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        DisassociateEntireAccount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        ConsumerArn: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        ConsumerRegion: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        Action: v.literal('DisassociateDataShareConsumer'),
        Version: v.literal('2012-12-01'),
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
    '/#Action=DisassociateDataShareConsumer',
    sValidator(
      'query',
      v.object({
        Action: v.literal('DisassociateDataShareConsumer'),
        Version: v.literal('2012-12-01'),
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
