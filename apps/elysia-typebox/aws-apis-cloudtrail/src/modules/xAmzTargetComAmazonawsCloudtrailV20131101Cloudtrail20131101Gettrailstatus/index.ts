import { Elysia } from 'elysia'
import {
  BooleanSchema,
  CloudTrailARNInvalidExceptionSchema,
  DateSchema,
  GetTrailStatusRequestSchema,
  GetTrailStatusResponseSchema,
  InvalidTrailNameExceptionSchema,
  OperationNotPermittedExceptionSchema,
  StringSchema,
  TrailNotFoundExceptionSchema,
  UnsupportedOperationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetComAmazonawsCloudtrailV20131101Cloudtrail20131101GettrailstatusModel } from './model'

export const xAmzTargetComAmazonawsCloudtrailV20131101Cloudtrail20131101Gettrailstatus =
  new Elysia()
    .model({
      Boolean: BooleanSchema,
      CloudTrailARNInvalidException: CloudTrailARNInvalidExceptionSchema,
      Date: DateSchema,
      GetTrailStatusRequest: GetTrailStatusRequestSchema,
      GetTrailStatusResponse: GetTrailStatusResponseSchema,
      InvalidTrailNameException: InvalidTrailNameExceptionSchema,
      OperationNotPermittedException: OperationNotPermittedExceptionSchema,
      String: StringSchema,
      TrailNotFoundException: TrailNotFoundExceptionSchema,
      UnsupportedOperationException: UnsupportedOperationExceptionSchema,
    })
    .post(
      '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.GetTrailStatus',
      ({ headers, body }) => { throw new Error('Not implemented') },
      {
        headers:
          XAmzTargetComAmazonawsCloudtrailV20131101Cloudtrail20131101GettrailstatusModel.GetTrailStatusHeaders,
        body: 'GetTrailStatusRequest',
        response: {
          200: 'GetTrailStatusResponse',
          480: 'CloudTrailARNInvalidException',
          481: 'TrailNotFoundException',
          482: 'InvalidTrailNameException',
          483: 'UnsupportedOperationException',
          484: 'OperationNotPermittedException',
        },
        detail: {
          tags: [],
          description:
            'Returns a JSON-formatted list of information about the specified trail. Fields include information on delivery errors, Amazon SNS and Amazon S3 errors, and start and stop logging times for each trail. This operation returns trail status from a single region. To return trail status from all regions, you must call the operation on each region.',
          operationId: 'GetTrailStatus',
        },
      },
    )
