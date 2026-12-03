import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { GetRepositoryInputSchema } from '../components'

export const xAmzTargetCodeCommit20150413GetRepositoryHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.GetRepository',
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
      'x-amz-target': v.literal('CodeCommit_20150413.GetRepository'),
    }),
  ),
  sValidator('json', GetRepositoryInputSchema),
  (c) => { throw new Error('Not implemented') },
)
