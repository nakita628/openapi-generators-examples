import { Elysia } from 'elysia'
import {
  AmountSchema,
  CurrencyCodeSchema,
  DescribeSavingsPlanRatesResponseSchema,
  ListOfStringsSchema,
  PaginationTokenSchema,
  ResourceNotFoundExceptionSchema,
  SavingsPlanIdSchema,
  SavingsPlanProductTypeSchema,
  SavingsPlanRateSchema,
  SavingsPlanRateFilterSchema,
  SavingsPlanRateFilterNameSchema,
  SavingsPlanRateListSchema,
  SavingsPlanRateOperationSchema,
  SavingsPlanRateServiceCodeSchema,
  SavingsPlanRateUnitSchema,
  SavingsPlanRateUsageTypeSchema,
  StringSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { DescribesavingsplanratesModel } from './model'

export const describesavingsplanrates = new Elysia()
  .model({
    Amount: AmountSchema,
    CurrencyCode: CurrencyCodeSchema,
    DescribeSavingsPlanRatesResponse: DescribeSavingsPlanRatesResponseSchema,
    ListOfStrings: ListOfStringsSchema,
    PaginationToken: PaginationTokenSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SavingsPlanId: SavingsPlanIdSchema,
    SavingsPlanProductType: SavingsPlanProductTypeSchema,
    SavingsPlanRate: SavingsPlanRateSchema,
    SavingsPlanRateFilter: SavingsPlanRateFilterSchema,
    SavingsPlanRateFilterName: SavingsPlanRateFilterNameSchema,
    SavingsPlanRateList: SavingsPlanRateListSchema,
    SavingsPlanRateOperation: SavingsPlanRateOperationSchema,
    SavingsPlanRateServiceCode: SavingsPlanRateServiceCodeSchema,
    SavingsPlanRateUnit: SavingsPlanRateUnitSchema,
    SavingsPlanRateUsageType: SavingsPlanRateUsageTypeSchema,
    String: StringSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/DescribeSavingsPlanRates', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: DescribesavingsplanratesModel.DescribeSavingsPlanRatesHeaders,
    body: DescribesavingsplanratesModel.DescribeSavingsPlanRatesBody,
    response: {
      200: 'DescribeSavingsPlanRatesResponse',
      480: 'ResourceNotFoundException',
      481: 'ValidationException',
    },
    detail: {
      tags: [],
      description: 'Describes the specified Savings Plans rates.',
      operationId: 'DescribeSavingsPlanRates',
    },
  })
