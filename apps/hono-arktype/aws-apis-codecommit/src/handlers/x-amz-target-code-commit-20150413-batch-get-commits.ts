import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { BatchGetCommitsInputSchema } from '../components'

export const xAmzTargetCodeCommit20150413BatchGetCommitsHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.BatchGetCommits',
  sValidator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeCommit_20150413.BatchGetCommits'",
    }),
  ),
  sValidator('json', BatchGetCommitsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
