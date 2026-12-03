import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ListActionExecutionsInputSchema } from '../components'

export const xAmzTargetCodePipeline20150709ListActionExecutionsHandler = new Hono().post(
  '/#X-Amz-Target=CodePipeline_20150709.ListActionExecutions',
  sValidator('query', type({ 'maxResults?': 'string', 'nextToken?': 'string' })),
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
      'x-amz-target': "'CodePipeline_20150709.ListActionExecutions'",
    }),
  ),
  sValidator('json', ListActionExecutionsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
