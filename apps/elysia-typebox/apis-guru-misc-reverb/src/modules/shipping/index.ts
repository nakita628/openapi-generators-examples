import { Elysia, t } from 'elysia'
import { ShippingModel } from './model'

export const shipping = new Elysia()
  .get('/shipping/providers', () => { throw new Error('Not implemented') }, {
    response: { default: t.Void() },
    detail: {
      tags: ['shipping'],
      summary: 'List of supported shipping providers',
      description: 'List of supported shipping providers',
      operationId: 'getShippingProviders',
    },
  })
  .get('/shipping/regions', () => { throw new Error('Not implemented') }, {
    response: { default: t.Void() },
    detail: { tags: ['shipping'], operationId: 'getShippingRegions' },
  })
