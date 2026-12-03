import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { TestRepositoryTriggersInputSchema } from '../components'

export const xAmzTargetCodeCommit20150413TestRepositoryTriggersHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.TestRepositoryTriggers',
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
      'x-amz-target': "'CodeCommit_20150413.TestRepositoryTriggers'",
    }),
  ),
  sValidator('json', TestRepositoryTriggersInputSchema),
  (c) => { throw new Error('Not implemented') },
)
