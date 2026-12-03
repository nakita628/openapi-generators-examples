import { Elysia } from 'elysia'
import {
  ListTrailsRequestSchema,
  ListTrailsResponseSchema,
  OperationNotPermittedExceptionSchema,
  StringSchema,
  TrailInfoSchema,
  TrailsSchema,
  UnsupportedOperationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetComAmazonawsCloudtrailV20131101Cloudtrail20131101ListtrailsModel } from './model'

export const xAmzTargetComAmazonawsCloudtrailV20131101Cloudtrail20131101Listtrails = new Elysia()
  .model({
    ListTrailsRequest: ListTrailsRequestSchema,
    ListTrailsResponse: ListTrailsResponseSchema,
    OperationNotPermittedException: OperationNotPermittedExceptionSchema,
    String: StringSchema,
    TrailInfo: TrailInfoSchema,
    Trails: TrailsSchema,
    UnsupportedOperationException: UnsupportedOperationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.ListTrails',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetComAmazonawsCloudtrailV20131101Cloudtrail20131101ListtrailsModel.ListTrailsQuery,
      headers:
        XAmzTargetComAmazonawsCloudtrailV20131101Cloudtrail20131101ListtrailsModel.ListTrailsHeaders,
      body: 'ListTrailsRequest',
      response: {
        200: 'ListTrailsResponse',
        480: 'UnsupportedOperationException',
        481: 'OperationNotPermittedException',
      },
      detail: {
        tags: [],
        description: 'Lists trails that are in the current account.',
        operationId: 'ListTrails',
      },
    },
  )
