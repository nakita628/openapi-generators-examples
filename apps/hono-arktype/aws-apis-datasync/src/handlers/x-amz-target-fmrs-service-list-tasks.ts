import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ListTasksRequestSchema } from '../components'

export const xAmzTargetFmrsServiceListTasksHandler = new Hono().post(
  '/#X-Amz-Target=FmrsService.ListTasks',
  sValidator('query', type({ 'MaxResults?': 'string', 'NextToken?': 'string' })),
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
      'x-amz-target': "'FmrsService.ListTasks'",
    }),
  ),
  sValidator('json', ListTasksRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
