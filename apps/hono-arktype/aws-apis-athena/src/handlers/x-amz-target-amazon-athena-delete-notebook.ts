import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeleteNotebookInputSchema } from '../components'

export const xAmzTargetAmazonAthenaDeleteNotebookHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.DeleteNotebook',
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
      'x-amz-target': "'AmazonAthena.DeleteNotebook'",
    }),
  ),
  sValidator('json', DeleteNotebookInputSchema),
  (c) => { throw new Error('Not implemented') },
)
