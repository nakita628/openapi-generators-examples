import { Elysia, t } from 'elysia'
import {
  MainImageSchema,
  OfferSchema,
  OffersPerSalesChannelSchema,
  Sku2Schema,
} from '../../components/schemas'
import { OfferManagerModel } from './model'

export const offerManager = new Elysia()
  .model({
    MainImage: MainImageSchema,
    Offer: OfferSchema,
    OffersPerSalesChannel: OffersPerSalesChannelSchema,
    Sku2: Sku2Schema,
  })
  .get('/offer-manager/pvt/offers', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: OfferManagerModel.GetofferslistQuery,
    headers: OfferManagerModel.GetofferslistHeaders,
    response: { 200: OfferManagerModel.GetofferslistResponse200 },
    detail: {
      tags: ['Matched Offers'],
      summary: 'Get Matched Offers List',
      description:
        "Offers are seller's products and SKUs that were sent to the marketplace, and already have their price and inventory level configured. \n\n This endpoint retrieves the available offers in a marketplace. It differs from the Get Suggestions endpoints, since it retrieves products that were already matched by the marketplace, and are currently in its catalog. \n\nIt is possible to filter the search through the following parameters: \n\n- rows \n- sort \n\n- start \n\n- fq",
      operationId: 'Getofferslist',
    },
  })
  .get('/offer-manager/pvt/product/:productId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: OfferManagerModel.GetProductoffersParams,
    query: OfferManagerModel.GetProductoffersQuery,
    headers: OfferManagerModel.GetProductoffersHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Matched Offers'],
      summary: "Get Matched Offer's Data by Product ID",
      description:
        "Offers are seller products and SKUs that were sent to the marketplace, and already have their price and inventory level configured. \n\nThis endpoint retrieves the available offers for a speciic Product ID in the marketplace's catalog. It differs from the Get Suggestions endpoints, since it retrieves products that were already matched by the marketplace operator, and are currently active in its catalog. \n\nThe call returns a list of offers for that ID, that contain the following data: \n\n- Seller that sells the SKU \n\n- Correspondent SKU ID \n\n- SKU's price value \n\n- Inventory level \n\n- Sales channel (or [trade policy](https://help.vtex.com/en/tutorial/como-funciona-uma-politica-comercial--6Xef8PZiFm40kg2STrMkMV#master-data)) that it is available at.",
      operationId: 'GetProductoffers',
    },
  })
  .get('/offer-manager/pvt/product/:productId/sku/:skuId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: OfferManagerModel.GetSKUoffersParams,
    query: OfferManagerModel.GetSKUoffersQuery,
    headers: OfferManagerModel.GetSKUoffersHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Matched Offers'],
      summary: "Get Matched Offer's Data by SKU ID",
      description:
        "Offers are seller products and SKUs that were sent to the marketplace, and already have their price and inventory level configured. \n\nThis endpoint retrieves the available offers for a speciic SKU ID in the marketplace's catalog. It differs from the Get Suggestions endpoints, since it retrieves products that were already matched by the marketplace operator, and are currently active in its catalog. \n\nThe call returns a list of offers for that ID, that contain the following data: \n\n- Seller that sells the SKU \n\n- Correspondent SKU ID \n\n- SKU's price value \n\n- Inventory level \n\n- Sales channel (or [trade policy](https://help.vtex.com/en/tutorial/como-funciona-uma-politica-comercial--6Xef8PZiFm40kg2STrMkMV#master-data)) that it is available at.",
      operationId: 'GetSKUoffers',
    },
  })
