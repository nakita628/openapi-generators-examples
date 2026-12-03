import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { NodeAddSchema, NodeSettingsSchema } from '../components'

export const nodesHandler = new Hono()
  .get(
    '/nodes',
    sValidator(
      'query',
      type({ 'include?': 'string', 'composition?': "'and' | 'or'", 'select?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/nodes', sValidator('json', NodeAddSchema), (c) => { throw new Error('Not implemented') })
  .post('/nodes/applyPolicy', (c) => { throw new Error('Not implemented') })
  .get(
    '/nodes/pending',
    sValidator(
      'query',
      type({ 'include?': 'string', 'composition?': "'and' | 'or'", 'select?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/nodes/pending/:nodeId',
    sValidator('param', type({ nodeId: 'string' })),
    sValidator(
      'json',
      type({
        'status?': type("'accepted' | 'refused'").describe('New status of the pending node'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/nodes/status', sValidator('query', type({ ids: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/nodes/:nodeId',
    sValidator('param', type({ nodeId: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/nodes/:nodeId',
    sValidator('param', type({ nodeId: 'string' })),
    sValidator('json', NodeSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/nodes/:nodeId',
    sValidator('param', type({ nodeId: 'string' })),
    sValidator('query', type({ 'mode?': "'move' | 'erase'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/nodes/:nodeId/applyPolicy', sValidator('param', type({ nodeId: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/nodes/:nodeId/fetchData', sValidator('param', type({ nodeId: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/nodes/:nodeId/fetchData/:datasourceId',
    sValidator('param', type({ nodeId: 'string', datasourceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nodes/:nodeId/inheritedProperties',
    sValidator('param', type({ nodeId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
