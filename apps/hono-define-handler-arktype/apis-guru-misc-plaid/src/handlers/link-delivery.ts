import { Hono } from 'hono'
import { postLinkDeliveryCreateHandler, postLinkDeliveryGetHandler } from '../routes'

export const linkDeliveryHandler = new Hono()
  .post(
    '/link_delivery/create',
    postLinkDeliveryCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/link_delivery/get',
    postLinkDeliveryGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
