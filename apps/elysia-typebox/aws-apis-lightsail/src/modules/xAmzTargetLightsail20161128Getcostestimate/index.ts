import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  CostEstimateSchema,
  CostEstimatesSchema,
  CurrencySchema,
  EstimateByTimeSchema,
  EstimatesByTimeSchema,
  GetCostEstimateRequestSchema,
  GetCostEstimateResultSchema,
  InvalidInputExceptionSchema,
  IsoDateSchema,
  NonEmptyStringSchema,
  NotFoundExceptionSchema,
  PricingUnitSchema,
  ResourceBudgetEstimateSchema,
  ResourceNameSchema,
  ResourceTypeSchema,
  ResourcesBudgetEstimateSchema,
  ServiceExceptionSchema,
  TimePeriodSchema,
  UnauthenticatedExceptionSchema,
  DoubleSchema,
} from '../../components/schemas'
import { XAmzTargetLightsail20161128GetcostestimateModel } from './model'

export const xAmzTargetLightsail20161128Getcostestimate = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    CostEstimate: CostEstimateSchema,
    CostEstimates: CostEstimatesSchema,
    Currency: CurrencySchema,
    EstimateByTime: EstimateByTimeSchema,
    EstimatesByTime: EstimatesByTimeSchema,
    GetCostEstimateRequest: GetCostEstimateRequestSchema,
    GetCostEstimateResult: GetCostEstimateResultSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    IsoDate: IsoDateSchema,
    NonEmptyString: NonEmptyStringSchema,
    NotFoundException: NotFoundExceptionSchema,
    PricingUnit: PricingUnitSchema,
    ResourceBudgetEstimate: ResourceBudgetEstimateSchema,
    ResourceName: ResourceNameSchema,
    ResourceType: ResourceTypeSchema,
    ResourcesBudgetEstimate: ResourcesBudgetEstimateSchema,
    ServiceException: ServiceExceptionSchema,
    TimePeriod: TimePeriodSchema,
    UnauthenticatedException: UnauthenticatedExceptionSchema,
    Double: DoubleSchema,
  })
  .post('/#X-Amz-Target=Lightsail_20161128.GetCostEstimate', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetLightsail20161128GetcostestimateModel.GetCostEstimateHeaders,
    body: 'GetCostEstimateRequest',
    response: {
      200: 'GetCostEstimateResult',
      480: 'AccessDeniedException',
      481: 'InvalidInputException',
      482: 'NotFoundException',
      483: 'ServiceException',
      484: 'UnauthenticatedException',
    },
    detail: {
      tags: [],
      description:
        'Retrieves information about the cost estimate for a specified resource. A cost estimate will not generate for a resource that has been deleted.',
      operationId: 'GetCostEstimate',
    },
  })
