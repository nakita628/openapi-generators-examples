import { Elysia } from 'elysia'
import {
  DetailStatusSchema,
  DimensionKeyDetailSchema,
  DimensionKeyDetailListSchema,
  GetDimensionKeyDetailsRequestSchema,
  GetDimensionKeyDetailsResponseSchema,
  IdentifierStringSchema,
  InternalServiceErrorSchema,
  InvalidArgumentExceptionSchema,
  NotAuthorizedExceptionSchema,
  RequestStringSchema,
  RequestedDimensionListSchema,
  ServiceTypeSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetPerformanceinsightsv20180227GetdimensionkeydetailsModel } from './model'

export const xAmzTargetPerformanceinsightsv20180227Getdimensionkeydetails = new Elysia()
  .model({
    DetailStatus: DetailStatusSchema,
    DimensionKeyDetail: DimensionKeyDetailSchema,
    DimensionKeyDetailList: DimensionKeyDetailListSchema,
    GetDimensionKeyDetailsRequest: GetDimensionKeyDetailsRequestSchema,
    GetDimensionKeyDetailsResponse: GetDimensionKeyDetailsResponseSchema,
    IdentifierString: IdentifierStringSchema,
    InternalServiceError: InternalServiceErrorSchema,
    InvalidArgumentException: InvalidArgumentExceptionSchema,
    NotAuthorizedException: NotAuthorizedExceptionSchema,
    RequestString: RequestStringSchema,
    RequestedDimensionList: RequestedDimensionListSchema,
    ServiceType: ServiceTypeSchema,
    String: StringSchema,
  })
  .post(
    '/#X-Amz-Target=PerformanceInsightsv20180227.GetDimensionKeyDetails',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetPerformanceinsightsv20180227GetdimensionkeydetailsModel.GetDimensionKeyDetailsHeaders,
      body: 'GetDimensionKeyDetailsRequest',
      response: {
        200: 'GetDimensionKeyDetailsResponse',
        480: 'InvalidArgumentException',
        481: 'InternalServiceError',
        482: 'NotAuthorizedException',
      },
      detail: {
        tags: [],
        description:
          "Get the attributes of the specified dimension group for a DB instance or data source. For example, if you specify a SQL ID, <code>GetDimensionKeyDetails</code> retrieves the full text of the dimension <code>db.sql.statement</code> associated with this ID. This operation is useful because <code>GetResourceMetrics</code> and <code>DescribeDimensionKeys</code> don't support retrieval of large SQL statement text.",
        operationId: 'GetDimensionKeyDetails',
      },
    },
  )
