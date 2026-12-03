import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { LinkDeliveryCreateRequestSchema, LinkDeliveryGetRequestSchema } from '../components'

export const linkDeliveryHandler = new Hono()
  .post(
    '/link_delivery/create',
    sValidator('json', Schema.toStandardSchemaV1(LinkDeliveryCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/link_delivery/get',
    sValidator('json', Schema.toStandardSchemaV1(LinkDeliveryGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
