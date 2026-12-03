import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeleteBranchInputSchema } from '../components'

export const xAmzTargetCodeCommit20150413DeleteBranchHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.DeleteBranch',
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
      'x-amz-target': "'CodeCommit_20150413.DeleteBranch'",
    }),
  ),
  sValidator('json', DeleteBranchInputSchema),
  (c) => { throw new Error('Not implemented') },
)
