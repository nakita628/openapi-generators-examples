import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ExportNotebookInputSchema } from '../components'

export const xAmzTargetAmazonAthenaExportNotebookHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.ExportNotebook',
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
      'x-amz-target': "'AmazonAthena.ExportNotebook'",
    }),
  ),
  sValidator('json', ExportNotebookInputSchema),
  (c) => { throw new Error('Not implemented') },
)
