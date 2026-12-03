import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { LogicalResourceIdSchema } from '../components'

export const actionDeleteStackHandler = new Hono()
  .get(
    '/#Action=DeleteStack',
    sValidator(
      'query',
      v.object({
        StackName: v.string(),
        RetainResources: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(LogicalResourceIdSchema),
          ),
        ),
        RoleARN: v.optional(v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048))),
        ClientRequestToken: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[a-zA-Z0-9][-a-zA-Z0-9]*/),
            v.minCodePoints(1),
            v.maxCodePoints(128),
          ),
        ),
        Action: v.literal('DeleteStack'),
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
    '/#Action=DeleteStack',
    sValidator(
      'query',
      v.object({ Action: v.literal('DeleteStack'), Version: v.literal('2010-05-15') }),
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
