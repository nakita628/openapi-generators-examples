import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { NodeStatusChangeSchema } from '../components'

export const nodesHandler = new Hono()
  .get(
    '/nodes',
    tbValidator(
      'query',
      Type.Object({ clusterID: Type.Optional(Type.String({ format: 'uuid' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nodes/:nodeID',
    tbValidator('param', Type.Object({ nodeID: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ clusterID: Type.Optional(Type.String({ format: 'uuid' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/nodes/:nodeID',
    tbValidator('param', Type.Object({ nodeID: Type.String() })),
    tbValidator('json', NodeStatusChangeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/nodes/:nodeID/sandboxes',
    tbValidator('param', Type.Object({ nodeID: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ clusterID: Type.Optional(Type.String({ format: 'uuid' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
