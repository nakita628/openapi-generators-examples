import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { NodeStatusChangeSchema } from '../components'

export const nodesHandler = new Hono()
  .get('/nodes', sValidator('query', z.object({ clusterID: z.uuid().exactOptional() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/nodes/:nodeID',
    sValidator('param', z.object({ nodeID: z.string() })),
    sValidator('query', z.object({ clusterID: z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/nodes/:nodeID',
    sValidator('param', z.object({ nodeID: z.string() })),
    sValidator('json', NodeStatusChangeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nodes/:nodeID/sandboxes',
    sValidator('param', z.object({ nodeID: z.string() })),
    sValidator('query', z.object({ clusterID: z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
