import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { LinkDeliveryCreateRequestSchema, LinkDeliveryGetRequestSchema } from '../components'

export const linkDeliveryHandler = new Hono()
  .post('/link_delivery/create', tbValidator('json', LinkDeliveryCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/link_delivery/get', tbValidator('json', LinkDeliveryGetRequestSchema), (c) => { throw new Error('Not implemented') })
