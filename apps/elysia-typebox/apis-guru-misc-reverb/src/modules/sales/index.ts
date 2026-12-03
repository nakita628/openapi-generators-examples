import { Elysia, t } from 'elysia'
import { SalesModel } from './model'

export const sales = new Elysia()
  .get('/sales/reverb', () => { throw new Error('Not implemented') }, {
    response: { default: t.Void() },
    detail: {
      tags: ['sales'],
      summary: 'View upcoming and live Reverb official sales.',
      description: 'View upcoming and live Reverb official sales.',
      operationId: 'getSalesReverb',
      security: [{ oauth2: ['read_listings'] }],
    },
  })
  .get('/sales/seller', () => { throw new Error('Not implemented') }, {
    response: { default: t.Void() },
    detail: {
      tags: ['sales'],
      summary: 'View your created sales.',
      description: 'View your created sales.',
      operationId: 'getSalesSeller',
      security: [{ oauth2: ['read_listings'] }],
    },
  })
  .post('/sales/:sale_id/listings', ({ params }) => { throw new Error('Not implemented') }, {
    params: SalesModel.postSalesBySale_idListingsParams,
    response: { default: t.Void() },
    detail: {
      tags: ['sales'],
      summary: 'Add listings to a sale',
      description: 'Add listings to a sale',
      operationId: 'postSalesBySale_idListings',
      security: [{ oauth2: ['write_listings'] }],
    },
  })
  .delete('/sales/:sale_id/listings', ({ params }) => { throw new Error('Not implemented') }, {
    params: SalesModel.deleteSalesBySale_idListingsParams,
    response: { default: t.Void() },
    detail: {
      tags: ['sales'],
      summary: 'Remove a listing from a sale',
      description: 'Remove a listing from a sale',
      operationId: 'deleteSalesBySale_idListings',
      security: [{ oauth2: ['write_listings'] }],
    },
  })
  .get('/sales/:sale_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SalesModel.getSalesBySale_idParams,
    response: { default: t.Void() },
    detail: { tags: ['sales'], operationId: 'getSalesBySale_id' },
  })
