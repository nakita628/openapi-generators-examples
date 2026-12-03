import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const actionGetServiceLinkedRoleDeletionStatusHandler = new Hono()
  .get(
    '/#Action=GetServiceLinkedRoleDeletionStatus',
    sValidator(
      'query',
      v.object({
        DeletionTaskId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1000)),
        Action: v.literal('GetServiceLinkedRoleDeletionStatus'),
        Version: v.literal('2010-05-08'),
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
    '/#Action=GetServiceLinkedRoleDeletionStatus',
    sValidator(
      'query',
      v.object({
        Action: v.literal('GetServiceLinkedRoleDeletionStatus'),
        Version: v.literal('2010-05-08'),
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
