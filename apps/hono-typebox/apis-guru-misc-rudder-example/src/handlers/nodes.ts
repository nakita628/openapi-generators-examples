import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { NodeAddSchema, NodeSettingsSchema } from '../components'

export const nodesHandler = new Hono()
  .get(
    '/nodes',
    tbValidator(
      'query',
      Type.Object({
        include: Type.Optional(Type.String({ examples: ['minimal'], default: 'default' })),
        composition: Type.Optional(
          Type.Union([Type.Literal('and'), Type.Literal('or')], {
            examples: ['and'],
            default: 'and',
          }),
        ),
        select: Type.Optional(Type.String({ default: 'node' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/nodes', tbValidator('json', NodeAddSchema), (c) => { throw new Error('Not implemented') })
  .post('/nodes/applyPolicy', (c) => { throw new Error('Not implemented') })
  .get(
    '/nodes/pending',
    tbValidator(
      'query',
      Type.Object({
        include: Type.Optional(Type.String({ examples: ['minimal'], default: 'default' })),
        composition: Type.Optional(
          Type.Union([Type.Literal('and'), Type.Literal('or')], {
            examples: ['and'],
            default: 'and',
          }),
        ),
        select: Type.Optional(Type.String({ default: 'node' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/nodes/pending/:nodeId',
    tbValidator(
      'param',
      Type.Object({ nodeId: Type.String({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }) }),
    ),
    tbValidator(
      'json',
      Type.Object({
        status: Type.Optional(
          Type.Union([Type.Literal('accepted'), Type.Literal('refused')], {
            description: 'New status of the pending node',
            examples: ['accepted'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nodes/status',
    tbValidator(
      'query',
      Type.Object({
        ids: Type.Optional(
          Type.String({
            examples: ['8403353b-42c4-46f5-a08d-bc77a1a0bad9,root'],
            default: 'default',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nodes/:nodeId',
    tbValidator(
      'param',
      Type.Object({ nodeId: Type.String({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        include: Type.Optional(Type.String({ examples: ['minimal'], default: 'default' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/nodes/:nodeId',
    tbValidator(
      'param',
      Type.Object({ nodeId: Type.String({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }) }),
    ),
    tbValidator('json', NodeSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/nodes/:nodeId',
    tbValidator(
      'param',
      Type.Object({ nodeId: Type.String({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        mode: Type.Optional(
          Type.Union([Type.Literal('move'), Type.Literal('erase')], {
            examples: ['move'],
            default: 'move',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/nodes/:nodeId/applyPolicy',
    tbValidator(
      'param',
      Type.Object({ nodeId: Type.String({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/nodes/:nodeId/fetchData',
    tbValidator(
      'param',
      Type.Object({ nodeId: Type.String({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/nodes/:nodeId/fetchData/:datasourceId',
    tbValidator(
      'param',
      Type.Object({
        nodeId: Type.String({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
        datasourceId: Type.String({ examples: ['test-data-source'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nodes/:nodeId/inheritedProperties',
    tbValidator(
      'param',
      Type.Object({ nodeId: Type.String({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
