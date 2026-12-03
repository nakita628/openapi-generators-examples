import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
      type({ 'transitionType?': 'string', 'nextToken?': 'string', 'maxResults?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transitions',
    sValidator('header', type({ 'content-type': 'string' })),
    sValidator('json', PostTransitionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/transitions', sValidator('json', EmptySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/transitions/:transitionId',
    sValidator('param', type({ transitionId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/transitions/:transitionId',
    sValidator('param', type({ transitionId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/transitions/:transitionId',
    sValidator('param', type({ transitionId: 'string' })),
    sValidator('json', EmptySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/transitions/:transitionId',
    sValidator('param', type({ transitionId: 'string' })),
    sValidator('header', type({ 'content-type': 'string' })),
    sValidator('json', PatchTransitionIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/transitions/:transitionId/executions',
    sValidator('param', type({ transitionId: 'string' })),
    sValidator(
      'query',
      type({
        'nextToken?': 'string',
        'order?': 'string',
        'executionId?': 'string',
        'status?': 'string',
        'maxResults?': 'string',
        'sortBy?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transitions/:transitionId/executions',
    sValidator('param', type({ transitionId: 'string' })),
    sValidator('header', type({ 'content-type': 'string' })),
    sValidator('json', PostTransitionExecutionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/transitions/:transitionId/executions',
    sValidator('param', type({ transitionId: 'string' })),
    sValidator('json', EmptySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/transitions/:transitionId/executions/:executionId',
    sValidator('param', type({ transitionId: 'string', executionId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/transitions/:transitionId/executions/:executionId',
    sValidator('param', type({ transitionId: 'string', executionId: 'string' })),
    sValidator('json', EmptySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/transitions/:transitionId/executions/:executionId',
    sValidator('param', type({ transitionId: 'string', executionId: 'string' })),
    sValidator('header', type({ 'content-type': 'string' })),
    sValidator('json', PatchTransistionExecutionIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transitions/:transitionId/executions/:executionId/heartbeats',
    sValidator('param', type({ transitionId: 'string', executionId: 'string' })),
    sValidator('header', type({ 'content-type': 'string' })),
    sValidator('json', PostHeartbeatsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/transitions/:transitionId/executions/:executionId/heartbeats',
    sValidator('param', type({ transitionId: 'string', executionId: 'string' })),
    sValidator('json', EmptySchema),
    (c) => { throw new Error('Not implemented') },
  )
