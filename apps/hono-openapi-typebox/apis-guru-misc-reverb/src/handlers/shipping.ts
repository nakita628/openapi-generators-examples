import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const shippingHandler = new Hono()
  .get(
    '/shipping/providers',
    describeRoute({
      description: 'List of supported shipping providers',
      responses: { default: { description: 'Unexpected error' } },
      summary: 'List of supported shipping providers',
      tags: ['shipping'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shipping/regions',
    describeRoute({
      responses: { default: { description: 'Unexpected error' } },
      tags: ['shipping'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
