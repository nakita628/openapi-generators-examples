import { Elysia } from 'elysia'
import {
  BasicErrorModelSchema,
  BookingEngineIdSchema,
  CurrencyCodeSchema,
  MerchantNetPriceFromSchema,
  MerchantNetPriceFromFormattedSchema,
  OnRequestPeriodSchema,
  OnSaleSchema,
  PriceSchema,
  PriceFormattedSchema,
  RatingSchema,
  ReviewCountSchema,
  RrpSchema,
  RrpFormattedSchema,
  SavingAmountSchema,
  SavingAmountFormatedSchema,
  SpecialOfferAvailableSchema,
  TranslationLevelSchema,
  WebURLSchema,
} from '../../components/schemas'
import { AvailableModel } from './model'

export const available = new Elysia()
  .model({
    BasicErrorModel: BasicErrorModelSchema,
    BookingEngineId: BookingEngineIdSchema,
    CurrencyCode: CurrencyCodeSchema,
    MerchantNetPriceFrom: MerchantNetPriceFromSchema,
    MerchantNetPriceFromFormatted: MerchantNetPriceFromFormattedSchema,
    OnRequestPeriod: OnRequestPeriodSchema,
    OnSale: OnSaleSchema,
    Price: PriceSchema,
    PriceFormatted: PriceFormattedSchema,
    Rating: RatingSchema,
    ReviewCount: ReviewCountSchema,
    Rrp: RrpSchema,
    RrpFormatted: RrpFormattedSchema,
    SavingAmount: SavingAmountSchema,
    SavingAmountFormated: SavingAmountFormatedSchema,
    SpecialOfferAvailable: SpecialOfferAvailableSchema,
    TranslationLevel: TranslationLevelSchema,
    WebURL: WebURLSchema,
  })
  .post('/available/products', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AvailableModel.availableProductsHeaders,
    body: AvailableModel.availableProductsBody,
    response: { 200: AvailableModel.availableProductsResponse200 },
    detail: {
      tags: ['Product services'],
      summary: '/available/products',
      description:
        'Find products that are available\n\n This endpoint returns available products filtered by product code, date range or number of adult travelers\n\n\n - **Note**: Availability data is limited to a period of **12 months** into the future from the present time on the production server and **6 months** on the sandbox server. \n \n',
      operationId: 'availableProducts',
    },
  })
