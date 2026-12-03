import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { NodeAddSchema, NodeSettingsSchema } from '../components'

export const nodesHandler = new Hono()
  .get(
    '/nodes',
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .default('default')
          .meta({ examples: ['minimal'] })
          .exactOptional(),
        composition: z
          .enum(['and', 'or'])
          .default('and')
          .meta({ examples: ['and'] })
          .exactOptional(),
        select: z.string().default('node').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/nodes', sValidator('json', NodeAddSchema), (c) => { throw new Error('Not implemented') })
  .post('/nodes/applyPolicy', (c) => { throw new Error('Not implemented') })
  .get(
    '/nodes/pending',
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .default('default')
          .meta({ examples: ['minimal'] })
          .exactOptional(),
        composition: z
          .enum(['and', 'or'])
          .default('and')
          .meta({ examples: ['and'] })
          .exactOptional(),
        select: z.string().default('node').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/nodes/pending/:nodeId',
    sValidator(
      'param',
      z.object({ nodeId: z.string().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }) }),
    ),
    sValidator(
      'json',
      z.object({
        status: z
          .enum(['accepted', 'refused'])
          .meta({ description: 'New status of the pending node', examples: ['accepted'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nodes/status',
    sValidator(
      'query',
      z.object({
        ids: z
          .string()
          .default('default')
          .meta({ examples: ['8403353b-42c4-46f5-a08d-bc77a1a0bad9,root'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nodes/:nodeId',
    sValidator(
      'param',
      z.object({ nodeId: z.string().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }) }),
    ),
    sValidator(
      'query',
      z.object({
        include: z
          .string()
          .default('default')
          .meta({ examples: ['minimal'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/nodes/:nodeId',
    sValidator(
      'param',
      z.object({ nodeId: z.string().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }) }),
    ),
    sValidator('json', NodeSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/nodes/:nodeId',
    sValidator(
      'param',
      z.object({ nodeId: z.string().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }) }),
    ),
    sValidator(
      'query',
      z.object({
        mode: z
          .enum(['move', 'erase'])
          .default('move')
          .meta({ examples: ['move'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/nodes/:nodeId/applyPolicy',
    sValidator(
      'param',
      z.object({ nodeId: z.string().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/nodes/:nodeId/fetchData',
    sValidator(
      'param',
      z.object({ nodeId: z.string().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/nodes/:nodeId/fetchData/:datasourceId',
    sValidator(
      'param',
      z.object({
        nodeId: z.string().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
        datasourceId: z.string().meta({ examples: ['test-data-source'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nodes/:nodeId/inheritedProperties',
    sValidator(
      'param',
      z.object({ nodeId: z.string().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
