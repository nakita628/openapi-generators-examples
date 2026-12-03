import { Elysia } from 'elysia'
import {
  BandIdSchema,
  BasicErrorModelSchema,
  BookingEngineIdSchema,
  MerchantNetPriceFromSchema,
  MerchantNetPriceFromFormattedSchema,
  OnRequestPeriodSchema,
  OnSaleSchema,
  PhotoObjectSchema,
  PriceSchema,
  PriceFormattedSchema,
  RatingSchema,
  RatingCountsSchema,
  ReviewCountSchema,
  ReviewObjectSchema,
  ReviewsSchema,
  RrpSchema,
  RrpFormattedSchema,
  SavingAmountSchema,
  SavingAmountFormatedSchema,
  SpecialOfferSchema,
  SpecialOfferAvailableSchema,
  TranslationLevelSchema,
  WebURLSchema,
} from '../../components/schemas'
import { ProductModel } from './model'

export const product = new Elysia()
  .model({
    BandId: BandIdSchema,
    BasicErrorModel: BasicErrorModelSchema,
    BookingEngineId: BookingEngineIdSchema,
    MerchantNetPriceFrom: MerchantNetPriceFromSchema,
    MerchantNetPriceFromFormatted: MerchantNetPriceFromFormattedSchema,
    OnRequestPeriod: OnRequestPeriodSchema,
    OnSale: OnSaleSchema,
    PhotoObject: PhotoObjectSchema,
    Price: PriceSchema,
    PriceFormatted: PriceFormattedSchema,
    Rating: RatingSchema,
    RatingCounts: RatingCountsSchema,
    ReviewCount: ReviewCountSchema,
    ReviewObject: ReviewObjectSchema,
    Reviews: ReviewsSchema,
    Rrp: RrpSchema,
    RrpFormatted: RrpFormattedSchema,
    SavingAmount: SavingAmountSchema,
    SavingAmountFormated: SavingAmountFormatedSchema,
    SpecialOffer: SpecialOfferSchema,
    SpecialOfferAvailable: SpecialOfferAvailableSchema,
    TranslationLevel: TranslationLevelSchema,
    WebURL: WebURLSchema,
  })
  .get('/product', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ProductModel.productQuery,
    headers: ProductModel.productHeaders,
    response: { 200: ProductModel.productResponse200 },
    detail: {
      tags: ['Product services'],
      summary: '/product',
      description:
        'Get product information\nThis service provides all product details required for a product display page, as well as information required for price checks and booking, such as: \n- age bands\n- tour grades\n- language options \n- booking questions\n- hotel pickup flags\n\n**currencyCode (in query):** \n- use this parameter to specify the currency in which product pricing should be displayed\n- the default currency is the currency of your account; or, if you have multi-currency enabled, US dollars\n- "multi-currency" allows pricing and booking in various currencies - please speak to the business development team if you\'d like this enabled\n- **Note**: you will be billed in the currency in which the booking was made\n\n**Product photos**\n\n&lt;mark&gt;**&lt;u&gt;Update 13 Feb 2020&lt;/u&gt;**: All supplier-provided photos for the selected product are now available in the `productPhotos` array in this endpoint\'s response. Previously, only two supplier-provided photos were available – one in the `productPhotos` array and one in `thumbnailHiResURL`. &lt;/mark&gt;\n\n**Videos**\n\n- Videos are no longer provided via this API\n',
      operationId: 'product',
    },
  })
  .get('/product/photos', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ProductModel.productPhotosQuery,
    headers: ProductModel.productPhotosHeaders,
    response: { 200: ProductModel.productPhotosResponse200 },
    detail: {
      tags: ['Product services'],
      summary: '/product/photos',
      description: 'Get photos of a product submitted by users',
      operationId: 'productPhotos',
    },
  })
  .get('/product/reviews', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ProductModel.productReviewsQuery,
    headers: ProductModel.productReviewsHeaders,
    response: { 200: ProductModel.productReviewsResponse200 },
    detail: {
      tags: ['Product services'],
      summary: '/product/reviews',
      description:
        'Get user-submitted reviews of a product\n\n**Note**: \n- The number of reviews that you can obtain via this service will depend on whether your account is limited in terms of the number of reviews you are entitled to receive. \n- The number of reviews available through this service is given in the `reviewCount` element in the response from [/product](#operation/product)\n- Please speak to your account manager if you wish to receive more reviews. If your account is not limited, you will be able to receive all available reviews for this product.\n- Only reviews in the language specified in the Accept-Language request header will be returned\n\n**Example:** "Get the first three reviews for product `5010SYDNEY` sorted by rating in ascending order":\n\n```javascript\nhttps://viatorapi.sandbox.viator.com/service/product/reviews?sortOrder=REVIEW_RATING_A&amp;topX=1-3&amp;code=5010SYDNEY&amp;showUnavailable=false\n```\n',
      operationId: 'productReviews',
    },
  })
