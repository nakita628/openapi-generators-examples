import { Elysia } from 'elysia'
import {
  FeatureMetadataSchema,
  FeatureMetadataMapSchema,
  FeatureStatusSchema,
  GetResourceMetadataRequestSchema,
  GetResourceMetadataResponseSchema,
  InternalServiceErrorSchema,
  InvalidArgumentExceptionSchema,
  NotAuthorizedExceptionSchema,
  RequestStringSchema,
  ServiceTypeSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetPerformanceinsightsv20180227GetresourcemetadataModel } from './model'

export const xAmzTargetPerformanceinsightsv20180227Getresourcemetadata = new Elysia()
  .model({
    FeatureMetadata: FeatureMetadataSchema,
    FeatureMetadataMap: FeatureMetadataMapSchema,
    FeatureStatus: FeatureStatusSchema,
    GetResourceMetadataRequest: GetResourceMetadataRequestSchema,
    GetResourceMetadataResponse: GetResourceMetadataResponseSchema,
    InternalServiceError: InternalServiceErrorSchema,
    InvalidArgumentException: InvalidArgumentExceptionSchema,
    NotAuthorizedException: NotAuthorizedExceptionSchema,
    RequestString: RequestStringSchema,
    ServiceType: ServiceTypeSchema,
    String: StringSchema,
  })
  .post(
    '/#X-Amz-Target=PerformanceInsightsv20180227.GetResourceMetadata',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetPerformanceinsightsv20180227GetresourcemetadataModel.GetResourceMetadataHeaders,
      body: 'GetResourceMetadataRequest',
      response: {
        200: 'GetResourceMetadataResponse',
        480: 'InvalidArgumentException',
        481: 'InternalServiceError',
        482: 'NotAuthorizedException',
      },
      detail: {
        tags: [],
        description:
          'Retrieve the metadata for different features. For example, the metadata might indicate that a feature is turned on or off on a specific DB instance. ',
        operationId: 'GetResourceMetadata',
      },
    },
  )
