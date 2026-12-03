import { Elysia } from 'elysia'
import {
  BooleanSchema,
  DescribeTrailsRequestSchema,
  DescribeTrailsResponseSchema,
  InvalidTrailNameExceptionSchema,
  NoManagementAccountSLRExistsExceptionSchema,
  OperationNotPermittedExceptionSchema,
  StringSchema,
  TrailSchema,
  TrailListSchema,
  TrailNameListSchema,
  UnsupportedOperationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetComAmazonawsCloudtrailV20131101Cloudtrail20131101DescribetrailsModel } from './model'

export const xAmzTargetComAmazonawsCloudtrailV20131101Cloudtrail20131101Describetrails =
  new Elysia()
    .model({
      Boolean: BooleanSchema,
      DescribeTrailsRequest: DescribeTrailsRequestSchema,
      DescribeTrailsResponse: DescribeTrailsResponseSchema,
      InvalidTrailNameException: InvalidTrailNameExceptionSchema,
      NoManagementAccountSLRExistsException: NoManagementAccountSLRExistsExceptionSchema,
      OperationNotPermittedException: OperationNotPermittedExceptionSchema,
      String: StringSchema,
      Trail: TrailSchema,
      TrailList: TrailListSchema,
      TrailNameList: TrailNameListSchema,
      UnsupportedOperationException: UnsupportedOperationExceptionSchema,
    })
    .post(
      '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.DescribeTrails',
      ({ headers, body }) => { throw new Error('Not implemented') },
      {
        headers:
          XAmzTargetComAmazonawsCloudtrailV20131101Cloudtrail20131101DescribetrailsModel.DescribeTrailsHeaders,
        body: 'DescribeTrailsRequest',
        response: {
          200: 'DescribeTrailsResponse',
          480: 'UnsupportedOperationException',
          481: 'OperationNotPermittedException',
          482: 'InvalidTrailNameException',
          483: 'NoManagementAccountSLRExistsException',
        },
        detail: {
          tags: [],
          description:
            'Retrieves settings for one or more trails associated with the current region for your account.',
          operationId: 'DescribeTrails',
        },
      },
    )
