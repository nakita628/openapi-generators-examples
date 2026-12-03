import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { EmptySchema } from '../components'

export const logsHandler = new Hono()
  .get(
    '/logs',
    sValidator(
      'query',
      type({
        'workflowId?': 'string',
        'nextToken?': 'string',
        'order?': 'string',
        'transitionExecutionId?': 'string',
        'transitionId?': 'string',
        'maxResults?': 'string',
        'workflowExecutionId?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/logs', sValidator('json', EmptySchema), (c) => { throw new Error('Not implemented') })
  .get('/logs/:logId', sValidator('param', type({ logId: 'string' })), (c) => { throw new Error('Not implemented') })
  .options(
    '/logs/:logId',
    sValidator('param', type({ logId: 'string' })),
    sValidator('json', EmptySchema),
    (c) => { throw new Error('Not implemented') },
  )
