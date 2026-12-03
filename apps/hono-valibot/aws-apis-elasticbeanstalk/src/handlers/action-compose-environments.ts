import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { VersionLabelSchema } from '../components'

export const actionComposeEnvironmentsHandler = new Hono()
  .get(
    '/#Action=ComposeEnvironments',
    sValidator(
      'query',
      v.object({
        ApplicationName: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100))),
        GroupName: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(19))),
        VersionLabels: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(VersionLabelSchema),
          ),
        ),
        Action: v.literal('ComposeEnvironments'),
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
    '/#Action=ComposeEnvironments',
    sValidator(
      'query',
      v.object({ Action: v.literal('ComposeEnvironments'), Version: v.literal('2010-12-01') }),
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
