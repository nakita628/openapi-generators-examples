import { Elysia } from 'elysia'
import {
  CloudNetworkProductOfferingSchema,
  CloudNetworkProductOfferingPartialSchema,
  ExchangeLanNetworkProductOfferingSchema,
  ExchangeLanNetworkProductOfferingPartialSchema,
  MP2MPNetworkProductOfferingSchema,
  MP2MPNetworkProductOfferingPartialSchema,
  P2MPNetworkProductOfferingSchema,
  P2MPNetworkProductOfferingPartialSchema,
  P2PNetworkProductOfferingSchema,
  P2PNetworkProductOfferingPartialSchema,
  ProblemResponseSchema,
  ProblemResponsePartialSchema,
  ProductOfferingSchema,
  ProductOfferingPartialSchema,
} from '../../components/schemas'
import { ProductOfferingsModel } from './model'

export const productOfferings = new Elysia()
  .model({
    CloudNetworkProductOffering: CloudNetworkProductOfferingSchema,
    CloudNetworkProductOfferingPartial: CloudNetworkProductOfferingPartialSchema,
    ExchangeLanNetworkProductOffering: ExchangeLanNetworkProductOfferingSchema,
    ExchangeLanNetworkProductOfferingPartial: ExchangeLanNetworkProductOfferingPartialSchema,
    MP2MPNetworkProductOffering: MP2MPNetworkProductOfferingSchema,
    MP2MPNetworkProductOfferingPartial: MP2MPNetworkProductOfferingPartialSchema,
    P2MPNetworkProductOffering: P2MPNetworkProductOfferingSchema,
    P2MPNetworkProductOfferingPartial: P2MPNetworkProductOfferingPartialSchema,
    P2PNetworkProductOffering: P2PNetworkProductOfferingSchema,
    P2PNetworkProductOfferingPartial: P2PNetworkProductOfferingPartialSchema,
    ProblemResponse: ProblemResponseSchema,
    ProblemResponsePartial: ProblemResponsePartialSchema,
    ProductOffering: ProductOfferingSchema,
    ProductOfferingPartial: ProductOfferingPartialSchema,
  })
  .get('/product-offerings', ({ query }) => { throw new Error('Not implemented') }, {
    query: ProductOfferingsModel.product_offerings_listQuery,
    response: {
      200: ProductOfferingsModel.product_offerings_listResponse200,
      400: ProductOfferingsModel.product_offerings_listResponse400,
      401: ProductOfferingsModel.product_offerings_listResponse401,
      403: ProductOfferingsModel.product_offerings_listResponse403,
    },
    detail: {
      tags: ['product-offerings'],
      description: 'List all (filtered) products-offerings available on the platform',
      operationId: 'product_offerings_list',
    },
  })
  .get('/product-offerings/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProductOfferingsModel.product_offerings_readParams,
    response: {
      200: 'ProductOffering',
      401: ProductOfferingsModel.product_offerings_readResponse401,
      403: ProductOfferingsModel.product_offerings_readResponse403,
      404: ProductOfferingsModel.product_offerings_readResponse404,
    },
    detail: {
      tags: ['product-offerings'],
      description: 'Get a single products-offering by id.',
      operationId: 'product_offerings_read',
    },
  })
