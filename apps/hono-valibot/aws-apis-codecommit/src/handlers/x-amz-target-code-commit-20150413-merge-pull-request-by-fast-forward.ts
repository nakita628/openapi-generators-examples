import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { MergePullRequestByFastForwardInputSchema } from '../components'

export const xAmzTargetCodeCommit20150413MergePullRequestByFastForwardHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.MergePullRequestByFastForward',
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
      'x-amz-target': v.literal('CodeCommit_20150413.MergePullRequestByFastForward'),
    }),
  ),
  sValidator('json', MergePullRequestByFastForwardInputSchema),
  (c) => { throw new Error('Not implemented') },
)
