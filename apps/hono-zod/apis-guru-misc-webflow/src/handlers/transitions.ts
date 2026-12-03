import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        transitionType: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        maxResults: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transitions',
    sValidator('header', z.object({ 'content-type': z.string() })),
    sValidator('json', PostTransitionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/transitions', sValidator('json', EmptySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/transitions/:transitionId',
    sValidator('param', z.object({ transitionId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/transitions/:transitionId',
    sValidator('param', z.object({ transitionId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/transitions/:transitionId',
    sValidator('param', z.object({ transitionId: z.string() })),
    sValidator('json', EmptySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/transitions/:transitionId',
    sValidator('param', z.object({ transitionId: z.string() })),
    sValidator('header', z.object({ 'content-type': z.string() })),
    sValidator('json', PatchTransitionIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/transitions/:transitionId/executions',
    sValidator('param', z.object({ transitionId: z.string() })),
    sValidator(
      'query',
      z.object({
        nextToken: z.string().exactOptional(),
        order: z.string().exactOptional(),
        executionId: z.string().exactOptional(),
        status: z.string().exactOptional(),
        maxResults: z.string().exactOptional(),
        sortBy: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transitions/:transitionId/executions',
    sValidator('param', z.object({ transitionId: z.string() })),
    sValidator('header', z.object({ 'content-type': z.string() })),
    sValidator('json', PostTransitionExecutionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/transitions/:transitionId/executions',
    sValidator('param', z.object({ transitionId: z.string() })),
    sValidator('json', EmptySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/transitions/:transitionId/executions/:executionId',
    sValidator('param', z.object({ transitionId: z.string(), executionId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/transitions/:transitionId/executions/:executionId',
    sValidator('param', z.object({ transitionId: z.string(), executionId: z.string() })),
    sValidator('json', EmptySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/transitions/:transitionId/executions/:executionId',
    sValidator('param', z.object({ transitionId: z.string(), executionId: z.string() })),
    sValidator('header', z.object({ 'content-type': z.string() })),
    sValidator('json', PatchTransistionExecutionIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transitions/:transitionId/executions/:executionId/heartbeats',
    sValidator('param', z.object({ transitionId: z.string(), executionId: z.string() })),
    sValidator('header', z.object({ 'content-type': z.string() })),
    sValidator('json', PostHeartbeatsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/transitions/:transitionId/executions/:executionId/heartbeats',
    sValidator('param', z.object({ transitionId: z.string(), executionId: z.string() })),
    sValidator('json', EmptySchema),
    (c) => { throw new Error('Not implemented') },
  )
