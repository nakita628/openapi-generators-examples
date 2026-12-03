import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { EmptySchema } from '../components'

export const logsHandler = new Hono()
  .get(
    '/logs',
    sValidator(
      'query',
      v.partial(
        v.object({
          workflowId: v.string(),
          nextToken: v.string(),
          order: v.string(),
          transitionExecutionId: v.string(),
          transitionId: v.string(),
          maxResults: v.string(),
          workflowExecutionId: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/logs', sValidator('json', EmptySchema), (c) => { throw new Error('Not implemented') })
  .get('/logs/:logId', sValidator('param', v.object({ logId: v.string() })), (c) => { throw new Error('Not implemented') })
  .options(
    '/logs/:logId',
    sValidator('param', v.object({ logId: v.string() })),
    sValidator('json', EmptySchema),
    (c) => { throw new Error('Not implemented') },
  )
