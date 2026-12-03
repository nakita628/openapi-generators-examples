import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeMergeConflictsInputSchema } from '../components'

export const xAmzTargetCodeCommit20150413DescribeMergeConflictsHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.DescribeMergeConflicts',
  sValidator('query', type({ 'maxMergeHunks?': 'string', 'nextToken?': 'string' })),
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
      'x-amz-target': "'CodeCommit_20150413.DescribeMergeConflicts'",
    }),
  ),
  sValidator('json', DescribeMergeConflictsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
