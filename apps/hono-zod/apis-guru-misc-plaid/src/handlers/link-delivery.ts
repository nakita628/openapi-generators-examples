import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { LinkDeliveryCreateRequestSchema, LinkDeliveryGetRequestSchema } from '../components'

export const linkDeliveryHandler = new Hono()
  .post('/link_delivery/create', sValidator('json', LinkDeliveryCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/link_delivery/get', sValidator('json', LinkDeliveryGetRequestSchema), (c) => { throw new Error('Not implemented') })
