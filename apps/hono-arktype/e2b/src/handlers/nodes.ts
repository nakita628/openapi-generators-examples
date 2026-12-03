import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { NodeStatusChangeSchema } from '../components'

export const nodesHandler = new Hono()
  .get('/nodes', sValidator('query', type({ 'clusterID?': 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/nodes/:nodeID',
    sValidator('param', type({ nodeID: 'string' })),
    sValidator('query', type({ 'clusterID?': 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/nodes/:nodeID',
    sValidator('param', type({ nodeID: 'string' })),
    sValidator('json', NodeStatusChangeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nodes/:nodeID/sandboxes',
    sValidator('param', type({ nodeID: 'string' })),
    sValidator('query', type({ 'clusterID?': 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
