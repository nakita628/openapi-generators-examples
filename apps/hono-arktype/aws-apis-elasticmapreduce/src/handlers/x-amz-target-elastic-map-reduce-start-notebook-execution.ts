import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { StartNotebookExecutionInputSchema } from '../components'

export const xAmzTargetElasticMapReduceStartNotebookExecutionHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.StartNotebookExecution',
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
      'x-amz-target': "'ElasticMapReduce.StartNotebookExecution'",
    }),
  ),
  sValidator('json', StartNotebookExecutionInputSchema),
  (c) => { throw new Error('Not implemented') },
)
