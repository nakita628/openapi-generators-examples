import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreatePresignedNotebookUrlRequestSchema } from '../components'

export const xAmzTargetAmazonAthenaCreatePresignedNotebookUrlHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.CreatePresignedNotebookUrl',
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
      'x-amz-target': "'AmazonAthena.CreatePresignedNotebookUrl'",
    }),
  ),
  sValidator('json', CreatePresignedNotebookUrlRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
