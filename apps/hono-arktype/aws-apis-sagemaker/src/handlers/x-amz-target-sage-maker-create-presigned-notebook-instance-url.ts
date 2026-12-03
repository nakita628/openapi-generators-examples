import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreatePresignedNotebookInstanceUrlInputSchema } from '../components'

export const xAmzTargetSageMakerCreatePresignedNotebookInstanceUrlHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.CreatePresignedNotebookInstanceUrl',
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
      'x-amz-target': "'SageMaker.CreatePresignedNotebookInstanceUrl'",
    }),
  ),
  sValidator('json', CreatePresignedNotebookInstanceUrlInputSchema),
  (c) => { throw new Error('Not implemented') },
)
