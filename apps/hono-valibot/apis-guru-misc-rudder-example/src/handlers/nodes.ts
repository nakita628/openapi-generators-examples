import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { NodeAddSchema, NodeSettingsSchema } from '../components'

export const nodesHandler = new Hono()
  .get(
    '/nodes',
    sValidator(
      'query',
      v.object({
        include: v.pipe(v.optional(v.string(), 'default'), v.metadata({ examples: ['minimal'] })),
        composition: v.pipe(
          v.optional(v.picklist(['and', 'or']), 'and'),
          v.metadata({ examples: ['and'] }),
        ),
        select: v.optional(v.string(), 'node'),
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
      v.object({
        include: v.pipe(v.optional(v.string(), 'default'), v.metadata({ examples: ['minimal'] })),
        composition: v.pipe(
          v.optional(v.picklist(['and', 'or']), 'and'),
          v.metadata({ examples: ['and'] }),
        ),
        select: v.optional(v.string(), 'node'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/nodes/pending/:nodeId',
    sValidator(
      'param',
      v.object({
        nodeId: v.pipe(
          v.string(),
          v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
        ),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          status: v.pipe(
            v.picklist(['accepted', 'refused']),
            v.description('New status of the pending node'),
            v.metadata({ examples: ['accepted'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nodes/status',
    sValidator(
      'query',
      v.object({
        ids: v.pipe(
          v.optional(v.string(), 'default'),
          v.metadata({ examples: ['8403353b-42c4-46f5-a08d-bc77a1a0bad9,root'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nodes/:nodeId',
    sValidator(
      'param',
      v.object({
        nodeId: v.pipe(
          v.string(),
          v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        include: v.pipe(v.optional(v.string(), 'default'), v.metadata({ examples: ['minimal'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/nodes/:nodeId',
    sValidator(
      'param',
      v.object({
        nodeId: v.pipe(
          v.string(),
          v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
        ),
      }),
    ),
    sValidator('json', NodeSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/nodes/:nodeId',
    sValidator(
      'param',
      v.object({
        nodeId: v.pipe(
          v.string(),
          v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        mode: v.pipe(
          v.optional(v.picklist(['move', 'erase']), 'move'),
          v.metadata({ examples: ['move'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/nodes/:nodeId/applyPolicy',
    sValidator(
      'param',
      v.object({
        nodeId: v.pipe(
          v.string(),
          v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/nodes/:nodeId/fetchData',
    sValidator(
      'param',
      v.object({
        nodeId: v.pipe(
          v.string(),
          v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/nodes/:nodeId/fetchData/:datasourceId',
    sValidator(
      'param',
      v.object({
        nodeId: v.pipe(
          v.string(),
          v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
        ),
        datasourceId: v.pipe(v.string(), v.metadata({ examples: ['test-data-source'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nodes/:nodeId/inheritedProperties',
    sValidator(
      'param',
      v.object({
        nodeId: v.pipe(
          v.string(),
          v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
