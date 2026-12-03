import { Elysia } from 'elysia'
import {
  BuyerSchema,
  ContactInformationSchema,
  DealTermsSchema,
  DealTermsGuaranteedFixedPriceTermsSchema,
  DealTermsGuaranteedFixedPriceTermsBillingInfoSchema,
  DealTermsNonGuaranteedAuctionTermsSchema,
  DealTermsNonGuaranteedFixedPriceTermsSchema,
  DealTermsRubiconNonGuaranteedTermsSchema,
  DeliveryControlSchema,
  DeliveryControlFrequencyCapSchema,
  DimensionSchema,
  DimensionDimensionValueSchema,
  GetOffersResponseSchema,
  MarketplaceDealPartySchema,
  MarketplaceLabelSchema,
  PriceSchema,
  PricePerBuyerSchema,
  ProductSchema,
  PublisherProvidedForecastSchema,
  SellerSchema,
  SharedTargetingSchema,
  TargetingValueSchema,
  TargetingValueCreativeSizeSchema,
  TargetingValueDayPartTargetingSchema,
  TargetingValueDayPartTargetingDayPartSchema,
  TargetingValueDemogAgeCriteriaSchema,
  TargetingValueDemogGenderCriteriaSchema,
  TargetingValueRequestPlatformTargetingSchema,
  TargetingValueSizeSchema,
} from '../../components/schemas'
import { ProductsModel } from './model'

export const products = new Elysia()
  .model({
    Buyer: BuyerSchema,
    ContactInformation: ContactInformationSchema,
    DealTerms: DealTermsSchema,
    DealTermsGuaranteedFixedPriceTerms: DealTermsGuaranteedFixedPriceTermsSchema,
    DealTermsGuaranteedFixedPriceTermsBillingInfo:
      DealTermsGuaranteedFixedPriceTermsBillingInfoSchema,
    DealTermsNonGuaranteedAuctionTerms: DealTermsNonGuaranteedAuctionTermsSchema,
    DealTermsNonGuaranteedFixedPriceTerms: DealTermsNonGuaranteedFixedPriceTermsSchema,
    DealTermsRubiconNonGuaranteedTerms: DealTermsRubiconNonGuaranteedTermsSchema,
    DeliveryControl: DeliveryControlSchema,
    DeliveryControlFrequencyCap: DeliveryControlFrequencyCapSchema,
    Dimension: DimensionSchema,
    DimensionDimensionValue: DimensionDimensionValueSchema,
    GetOffersResponse: GetOffersResponseSchema,
    MarketplaceDealParty: MarketplaceDealPartySchema,
    MarketplaceLabel: MarketplaceLabelSchema,
    Price: PriceSchema,
    PricePerBuyer: PricePerBuyerSchema,
    Product: ProductSchema,
    PublisherProvidedForecast: PublisherProvidedForecastSchema,
    Seller: SellerSchema,
    SharedTargeting: SharedTargetingSchema,
    TargetingValue: TargetingValueSchema,
    TargetingValueCreativeSize: TargetingValueCreativeSizeSchema,
    TargetingValueDayPartTargeting: TargetingValueDayPartTargetingSchema,
    TargetingValueDayPartTargetingDayPart: TargetingValueDayPartTargetingDayPartSchema,
    TargetingValueDemogAgeCriteria: TargetingValueDemogAgeCriteriaSchema,
    TargetingValueDemogGenderCriteria: TargetingValueDemogGenderCriteriaSchema,
    TargetingValueRequestPlatformTargeting: TargetingValueRequestPlatformTargetingSchema,
    TargetingValueSize: TargetingValueSizeSchema,
  })
  .get('/products/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: ProductsModel.adexchangebuyerProductsSearchQuery,
    response: { 200: 'GetOffersResponse' },
    detail: {
      tags: ['products'],
      description: 'Gets the requested product.',
      operationId: 'adexchangebuyer.products.search',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adexchange.buyer'],
          Oauth2c: ['https://www.googleapis.com/auth/adexchange.buyer'],
        },
      ],
    },
  })
  .get('/products/:productId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProductsModel.adexchangebuyerProductsGetParams,
    query: ProductsModel.adexchangebuyerProductsGetQuery,
    response: { 200: 'Product' },
    detail: {
      tags: ['products'],
      description: 'Gets the requested product by id.',
      operationId: 'adexchangebuyer.products.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adexchange.buyer'],
          Oauth2c: ['https://www.googleapis.com/auth/adexchange.buyer'],
        },
      ],
    },
  })
