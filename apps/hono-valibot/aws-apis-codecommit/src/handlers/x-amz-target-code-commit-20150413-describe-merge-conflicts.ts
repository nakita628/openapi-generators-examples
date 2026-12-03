import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { DescribeMergeConflictsInputSchema } from '../components'

export const xAmzTargetCodeCommit20150413DescribeMergeConflictsHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.DescribeMergeConflicts',
  sValidator('query', v.partial(v.object({ maxMergeHunks: v.string(), nextToken: v.string() }))),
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
      'x-amz-target': v.literal('CodeCommit_20150413.DescribeMergeConflicts'),
    }),
  ),
  sValidator('json', DescribeMergeConflictsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
