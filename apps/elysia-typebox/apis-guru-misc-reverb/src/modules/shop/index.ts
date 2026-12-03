import { Elysia, t } from 'elysia'
import { ShopModel } from './model'

export const shop = new Elysia()
  .get('/shop', () => { throw new Error('Not implemented') }, {
    response: { default: t.Void() },
    detail: {
      tags: ['shop'],
      summary: 'Get your own shop details',
      description: 'Get your own shop details',
      operationId: 'getShop',
      security: [{ oauth2: ['read_profile'] }],
    },
  })
  .put('/shop', ({ body }) => { throw new Error('Not implemented') }, {
    body: ShopModel.putShopBody,
    response: { default: t.Void() },
    detail: {
      tags: ['shop'],
      summary: 'Update your shop profile',
      description: 'Update your shop profile',
      operationId: 'putShop',
      security: [{ oauth2: ['write_profile'] }],
    },
  })
  .get('/shop/listing_conditions', () => { throw new Error('Not implemented') }, {
    response: { default: t.Void() },
    detail: {
      tags: ['shop'],
      summary: 'List of supported product conditions',
      description: 'List of supported product conditions',
      operationId: 'getShopListing_conditions',
      security: [{ oauth2: ['read_profile'] }],
    },
  })
  .get('/shop/payment_methods', () => { throw new Error('Not implemented') }, {
    response: { default: t.Void() },
    detail: {
      tags: ['shop'],
      summary: 'Get accepted payment methods',
      description: 'Get accepted payment methods',
      operationId: 'getShopPayment_methods',
      security: [{ oauth2: ['read_profile'] }],
    },
  })
  .get('/shop/vacation', () => { throw new Error('Not implemented') }, {
    response: { default: t.Void() },
    detail: {
      tags: ['shop'],
      summary: 'Returns shop vacation status',
      description: 'Returns shop vacation status',
      operationId: 'getShopVacation',
      security: [{ oauth2: ['read_profile'] }],
    },
  })
  .post('/shop/vacation', () => { throw new Error('Not implemented') }, {
    response: { default: t.Void() },
    detail: {
      tags: ['shop'],
      summary:
        'Enable vacation mode. All listings will be unavailable until vacation mode is turned off.',
      description:
        'Enable vacation mode. All listings will be unavailable until vacation mode is turned off.',
      operationId: 'postShopVacation',
      security: [{ oauth2: ['write_profile'] }],
    },
  })
  .delete('/shop/vacation', () => { throw new Error('Not implemented') }, {
    response: { default: t.Void() },
    detail: {
      tags: ['shop'],
      summary: 'Disable vacation mode. All listings will be re-enabled.',
      description: 'Disable vacation mode. All listings will be re-enabled.',
      operationId: 'deleteShopVacation',
      security: [{ oauth2: ['write_profile'] }],
    },
  })
