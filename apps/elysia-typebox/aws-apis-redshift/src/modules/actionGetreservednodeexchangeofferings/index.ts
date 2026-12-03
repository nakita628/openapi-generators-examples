import { Elysia, t } from 'elysia'
import { ActionGetreservednodeexchangeofferingsModel } from './model'

export const actionGetreservednodeexchangeofferings = new Elysia()
  .get('/#Action=GetReservedNodeExchangeOfferings', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetreservednodeexchangeofferingsModel.GET_GetReservedNodeExchangeOfferingsQuery,
    headers:
      ActionGetreservednodeexchangeofferingsModel.GET_GetReservedNodeExchangeOfferingsHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Returns an array of DC2 ReservedNodeOfferings that matches the payment type, term, and usage price of the given DC1 reserved node.',
      operationId: 'GET_GetReservedNodeExchangeOfferings',
    },
  })
  .post('/#Action=GetReservedNodeExchangeOfferings', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetreservednodeexchangeofferingsModel.POST_GetReservedNodeExchangeOfferingsQuery,
    headers:
      ActionGetreservednodeexchangeofferingsModel.POST_GetReservedNodeExchangeOfferingsHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Returns an array of DC2 ReservedNodeOfferings that matches the payment type, term, and usage price of the given DC1 reserved node.',
      operationId: 'POST_GetReservedNodeExchangeOfferings',
    },
  })
