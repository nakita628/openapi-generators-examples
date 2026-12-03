import { Elysia } from 'elysia'
import {
  CurrencySchema,
  DomainPriceSchema,
  DomainPriceListSchema,
  DomainPriceNameSchema,
  InvalidInputSchema,
  ListPricesRequestSchema,
  ListPricesResponseSchema,
  PageMarkerSchema,
  PageMaxItemsSchema,
  PriceSchema,
  PriceWithCurrencySchema,
  TldNameSchema,
  UnsupportedTLDSchema,
} from '../../components/schemas'
import { XAmzTargetRoute53domainsV20140515ListpricesModel } from './model'

export const xAmzTargetRoute53domainsV20140515Listprices = new Elysia()
  .model({
    Currency: CurrencySchema,
    DomainPrice: DomainPriceSchema,
    DomainPriceList: DomainPriceListSchema,
    DomainPriceName: DomainPriceNameSchema,
    InvalidInput: InvalidInputSchema,
    ListPricesRequest: ListPricesRequestSchema,
    ListPricesResponse: ListPricesResponseSchema,
    PageMarker: PageMarkerSchema,
    PageMaxItems: PageMaxItemsSchema,
    Price: PriceSchema,
    PriceWithCurrency: PriceWithCurrencySchema,
    TldName: TldNameSchema,
    UnsupportedTLD: UnsupportedTLDSchema,
  })
  .post('/#X-Amz-Target=Route53Domains_v20140515.ListPrices', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetRoute53domainsV20140515ListpricesModel.ListPricesQuery,
    headers: XAmzTargetRoute53domainsV20140515ListpricesModel.ListPricesHeaders,
    body: 'ListPricesRequest',
    response: { 200: 'ListPricesResponse', 480: 'InvalidInput', 481: 'UnsupportedTLD' },
    detail: {
      tags: [],
      description:
        '<p>Lists the following prices for either all the TLDs supported by Route 53, or the specified TLD:</p> <ul> <li> <p>Registration</p> </li> <li> <p>Transfer</p> </li> <li> <p>Owner change</p> </li> <li> <p>Domain renewal</p> </li> <li> <p>Domain restoration</p> </li> </ul>',
      operationId: 'ListPrices',
    },
  })
