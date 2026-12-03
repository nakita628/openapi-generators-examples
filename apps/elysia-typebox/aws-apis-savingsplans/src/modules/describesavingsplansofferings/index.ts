import { Elysia } from 'elysia'
import {
  CurrencyCodeSchema,
  DescribeSavingsPlansOfferingsResponseSchema,
  FilterValuesListSchema,
  InternalServerExceptionSchema,
  JsonSafeFilterValueStringSchema,
  PaginationTokenSchema,
  SavingsPlanDescriptionSchema,
  SavingsPlanOfferingSchema,
  SavingsPlanOfferingFilterAttributeSchema,
  SavingsPlanOfferingFilterElementSchema,
  SavingsPlanOfferingsListSchema,
  SavingsPlanOperationSchema,
  SavingsPlanPaymentOptionSchema,
  SavingsPlanProductTypeSchema,
  SavingsPlanProductTypeListSchema,
  SavingsPlanServiceCodeSchema,
  SavingsPlanTypeSchema,
  SavingsPlanUsageTypeSchema,
  SavingsPlansDurationSchema,
  UUIDSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { DescribesavingsplansofferingsModel } from './model'

export const describesavingsplansofferings = new Elysia()
  .model({
    CurrencyCode: CurrencyCodeSchema,
    DescribeSavingsPlansOfferingsResponse: DescribeSavingsPlansOfferingsResponseSchema,
    FilterValuesList: FilterValuesListSchema,
    InternalServerException: InternalServerExceptionSchema,
    JsonSafeFilterValueString: JsonSafeFilterValueStringSchema,
    PaginationToken: PaginationTokenSchema,
    SavingsPlanDescription: SavingsPlanDescriptionSchema,
    SavingsPlanOffering: SavingsPlanOfferingSchema,
    SavingsPlanOfferingFilterAttribute: SavingsPlanOfferingFilterAttributeSchema,
    SavingsPlanOfferingFilterElement: SavingsPlanOfferingFilterElementSchema,
    SavingsPlanOfferingsList: SavingsPlanOfferingsListSchema,
    SavingsPlanOperation: SavingsPlanOperationSchema,
    SavingsPlanPaymentOption: SavingsPlanPaymentOptionSchema,
    SavingsPlanProductType: SavingsPlanProductTypeSchema,
    SavingsPlanProductTypeList: SavingsPlanProductTypeListSchema,
    SavingsPlanServiceCode: SavingsPlanServiceCodeSchema,
    SavingsPlanType: SavingsPlanTypeSchema,
    SavingsPlanUsageType: SavingsPlanUsageTypeSchema,
    SavingsPlansDuration: SavingsPlansDurationSchema,
    UUID: UUIDSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/DescribeSavingsPlansOfferings', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: DescribesavingsplansofferingsModel.DescribeSavingsPlansOfferingsHeaders,
    body: DescribesavingsplansofferingsModel.DescribeSavingsPlansOfferingsBody,
    response: {
      200: 'DescribeSavingsPlansOfferingsResponse',
      480: 'ValidationException',
      481: 'InternalServerException',
    },
    detail: {
      tags: [],
      description: 'Describes the specified Savings Plans offerings.',
      operationId: 'DescribeSavingsPlansOfferings',
    },
  })
