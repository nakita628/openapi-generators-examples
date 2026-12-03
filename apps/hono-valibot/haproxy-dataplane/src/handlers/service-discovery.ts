import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { AwsRegionSchema, ConsulSchema } from '../components'

export const serviceDiscoveryHandler = new Hono()
  .get('/service_discovery/aws', (c) => { throw new Error('Not implemented') })
  .post('/service_discovery/aws', sValidator('json', AwsRegionSchema), (c) => { throw new Error('Not implemented') })
  .get('/service_discovery/aws/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/service_discovery/aws/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', AwsRegionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/service_discovery/aws/:id',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/service_discovery/consul', (c) => { throw new Error('Not implemented') })
  .post('/service_discovery/consul', sValidator('json', ConsulSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/service_discovery/consul/:id',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/service_discovery/consul/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', ConsulSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/service_discovery/consul/:id',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
