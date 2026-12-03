import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { EmptySchema } from '../components'

export const logsHandler = new Hono()
  .get(
    '/logs',
    sValidator(
      'query',
      z.object({
        workflowId: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        order: z.string().exactOptional(),
        transitionExecutionId: z.string().exactOptional(),
        transitionId: z.string().exactOptional(),
        maxResults: z.string().exactOptional(),
        workflowExecutionId: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/logs', sValidator('json', EmptySchema), (c) => { throw new Error('Not implemented') })
  .get('/logs/:logId', sValidator('param', z.object({ logId: z.string() })), (c) => { throw new Error('Not implemented') })
  .options(
    '/logs/:logId',
    sValidator('param', z.object({ logId: z.string() })),
    sValidator('json', EmptySchema),
    (c) => { throw new Error('Not implemented') },
  )
