import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { MergeBranchesByThreeWayInputSchema } from '../components'

export const xAmzTargetCodeCommit20150413MergeBranchesByThreeWayHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.MergeBranchesByThreeWay',
  sValidator(
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('CodeCommit_20150413.MergeBranchesByThreeWay'),
    }),
  ),
  sValidator('json', MergeBranchesByThreeWayInputSchema),
  (c) => { throw new Error('Not implemented') },
)
