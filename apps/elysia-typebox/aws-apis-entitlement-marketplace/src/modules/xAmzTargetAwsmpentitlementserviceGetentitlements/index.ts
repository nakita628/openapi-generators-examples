import { Elysia } from 'elysia'
import {
  BooleanSchema,
  DoubleSchema,
  EntitlementSchema,
  EntitlementListSchema,
  EntitlementValueSchema,
  ErrorMessageSchema,
  FilterValueSchema,
  FilterValueListSchema,
  GetEntitlementFiltersSchema,
  GetEntitlementsRequestSchema,
  GetEntitlementsResultSchema,
  IntegerSchema,
  InternalServiceErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  NonEmptyStringSchema,
  ProductCodeSchema,
  StringSchema,
  ThrottlingExceptionSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetAwsmpentitlementserviceGetentitlementsModel } from './model'

export const xAmzTargetAwsmpentitlementserviceGetentitlements = new Elysia()
  .model({
    Boolean: BooleanSchema,
    Double: DoubleSchema,
    Entitlement: EntitlementSchema,
    EntitlementList: EntitlementListSchema,
    EntitlementValue: EntitlementValueSchema,
    ErrorMessage: ErrorMessageSchema,
    FilterValue: FilterValueSchema,
    FilterValueList: FilterValueListSchema,
    GetEntitlementFilters: GetEntitlementFiltersSchema,
    GetEntitlementsRequest: GetEntitlementsRequestSchema,
    GetEntitlementsResult: GetEntitlementsResultSchema,
    Integer: IntegerSchema,
    InternalServiceErrorException: InternalServiceErrorExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    NonEmptyString: NonEmptyStringSchema,
    ProductCode: ProductCodeSchema,
    String: StringSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=AWSMPEntitlementService.GetEntitlements', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsmpentitlementserviceGetentitlementsModel.GetEntitlementsHeaders,
    body: 'GetEntitlementsRequest',
    response: {
      200: 'GetEntitlementsResult',
      480: 'InvalidParameterException',
      481: 'ThrottlingException',
      482: 'InternalServiceErrorException',
    },
    detail: {
      tags: [],
      description:
        'GetEntitlements retrieves entitlement values for a given product. The results can be filtered based on customer identifier or product dimensions.',
      operationId: 'GetEntitlements',
    },
  })
