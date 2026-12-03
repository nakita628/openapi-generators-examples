import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { GetMergeConflictsInputSchema } from '../components'

export const xAmzTargetCodeCommit20150413GetMergeConflictsHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.GetMergeConflicts',
  sValidator('query', v.partial(v.object({ maxConflictFiles: v.string(), nextToken: v.string() }))),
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
      'x-amz-target': v.literal('CodeCommit_20150413.GetMergeConflicts'),
    }),
  ),
  sValidator('json', GetMergeConflictsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
