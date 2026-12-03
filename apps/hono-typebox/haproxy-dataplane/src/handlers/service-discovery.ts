import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { AwsRegionSchema, ConsulSchema } from '../components'

export const serviceDiscoveryHandler = new Hono()
  .get('/service_discovery/aws', (c) => { throw new Error('Not implemented') })
  .post('/service_discovery/aws', tbValidator('json', AwsRegionSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/service_discovery/aws/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/service_discovery/aws/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', AwsRegionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/service_discovery/aws/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/service_discovery/consul', (c) => { throw new Error('Not implemented') })
  .post('/service_discovery/consul', tbValidator('json', ConsulSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/service_discovery/consul/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/service_discovery/consul/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', ConsulSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/service_discovery/consul/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
