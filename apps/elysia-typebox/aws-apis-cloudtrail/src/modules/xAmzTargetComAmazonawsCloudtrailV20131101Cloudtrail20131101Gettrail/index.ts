import { Elysia } from 'elysia'
import {
  BooleanSchema,
  CloudTrailARNInvalidExceptionSchema,
  GetTrailRequestSchema,
  GetTrailResponseSchema,
  InvalidTrailNameExceptionSchema,
  OperationNotPermittedExceptionSchema,
  StringSchema,
  TrailSchema,
  TrailNotFoundExceptionSchema,
  UnsupportedOperationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetComAmazonawsCloudtrailV20131101Cloudtrail20131101GettrailModel } from './model'

export const xAmzTargetComAmazonawsCloudtrailV20131101Cloudtrail20131101Gettrail = new Elysia()
  .model({
    Boolean: BooleanSchema,
    CloudTrailARNInvalidException: CloudTrailARNInvalidExceptionSchema,
    GetTrailRequest: GetTrailRequestSchema,
    GetTrailResponse: GetTrailResponseSchema,
    InvalidTrailNameException: InvalidTrailNameExceptionSchema,
    OperationNotPermittedException: OperationNotPermittedExceptionSchema,
    String: StringSchema,
    Trail: TrailSchema,
    TrailNotFoundException: TrailNotFoundExceptionSchema,
    UnsupportedOperationException: UnsupportedOperationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.GetTrail',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetComAmazonawsCloudtrailV20131101Cloudtrail20131101GettrailModel.GetTrailHeaders,
      body: 'GetTrailRequest',
      response: {
        200: 'GetTrailResponse',
        480: 'CloudTrailARNInvalidException',
        481: 'TrailNotFoundException',
        482: 'InvalidTrailNameException',
        483: 'UnsupportedOperationException',
        484: 'OperationNotPermittedException',
      },
      detail: {
        tags: [],
        description: 'Returns settings information for a specified trail.',
        operationId: 'GetTrail',
      },
    },
  )
