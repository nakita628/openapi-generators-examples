import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  EmptySchema,
  PatchTransistionExecutionIdSchema,
  PatchTransitionIdSchema,
  PostHeartbeatsSchema,
  PostTransitionExecutionSchema,
  PostTransitionsSchema,
} from '../components'

export const transitionsHandler = new Hono()
  .get(
    '/transitions',
    sValidator(
      'query',
      v.partial(
        v.object({ transitionType: v.string(), nextToken: v.string(), maxResults: v.string() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transitions',
    sValidator('header', v.object({ 'content-type': v.string() })),
    sValidator('json', PostTransitionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/transitions', sValidator('json', EmptySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/transitions/:transitionId',
    sValidator('param', v.object({ transitionId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/transitions/:transitionId',
    sValidator('param', v.object({ transitionId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/transitions/:transitionId',
    sValidator('param', v.object({ transitionId: v.string() })),
    sValidator('json', EmptySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/transitions/:transitionId',
    sValidator('param', v.object({ transitionId: v.string() })),
    sValidator('header', v.object({ 'content-type': v.string() })),
    sValidator('json', PatchTransitionIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/transitions/:transitionId/executions',
    sValidator('param', v.object({ transitionId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          nextToken: v.string(),
          order: v.string(),
          executionId: v.string(),
          status: v.string(),
          maxResults: v.string(),
          sortBy: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transitions/:transitionId/executions',
    sValidator('param', v.object({ transitionId: v.string() })),
    sValidator('header', v.object({ 'content-type': v.string() })),
    sValidator('json', PostTransitionExecutionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/transitions/:transitionId/executions',
    sValidator('param', v.object({ transitionId: v.string() })),
    sValidator('json', EmptySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/transitions/:transitionId/executions/:executionId',
    sValidator('param', v.object({ transitionId: v.string(), executionId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/transitions/:transitionId/executions/:executionId',
    sValidator('param', v.object({ transitionId: v.string(), executionId: v.string() })),
    sValidator('json', EmptySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/transitions/:transitionId/executions/:executionId',
    sValidator('param', v.object({ transitionId: v.string(), executionId: v.string() })),
    sValidator('header', v.object({ 'content-type': v.string() })),
    sValidator('json', PatchTransistionExecutionIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transitions/:transitionId/executions/:executionId/heartbeats',
    sValidator('param', v.object({ transitionId: v.string(), executionId: v.string() })),
    sValidator('header', v.object({ 'content-type': v.string() })),
    sValidator('json', PostHeartbeatsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/transitions/:transitionId/executions/:executionId/heartbeats',
    sValidator('param', v.object({ transitionId: v.string(), executionId: v.string() })),
    sValidator('json', EmptySchema),
    (c) => { throw new Error('Not implemented') },
  )
