import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetNotebookMetadataInputSchema } from '../components'

export const xAmzTargetAmazonAthenaGetNotebookMetadataHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.GetNotebookMetadata',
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
      'x-amz-target': "'AmazonAthena.GetNotebookMetadata'",
    }),
  ),
  sValidator('json', GetNotebookMetadataInputSchema),
  (c) => { throw new Error('Not implemented') },
)
