import { Elysia } from 'elysia'
import {
  FailureReasonSchema,
  ImageArnSchema,
  ImageNameSchema,
  ImageVersionSchema,
  ImageVersionArnSchema,
  ImageVersionNumberSchema,
  ImageVersionSortBySchema,
  ImageVersionSortOrderSchema,
  ImageVersionStatusSchema,
  ImageVersionsSchema,
  ListImageVersionsRequestSchema,
  ListImageVersionsResponseSchema,
  MaxResultsSchema,
  NextTokenSchema,
  ResourceNotFoundSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerListimageversionsModel } from './model'

export const xAmzTargetSagemakerListimageversions = new Elysia()
  .model({
    FailureReason: FailureReasonSchema,
    ImageArn: ImageArnSchema,
    ImageName: ImageNameSchema,
    ImageVersion: ImageVersionSchema,
    ImageVersionArn: ImageVersionArnSchema,
    ImageVersionNumber: ImageVersionNumberSchema,
    ImageVersionSortBy: ImageVersionSortBySchema,
    ImageVersionSortOrder: ImageVersionSortOrderSchema,
    ImageVersionStatus: ImageVersionStatusSchema,
    ImageVersions: ImageVersionsSchema,
    ListImageVersionsRequest: ListImageVersionsRequestSchema,
    ListImageVersionsResponse: ListImageVersionsResponseSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    ResourceNotFound: ResourceNotFoundSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=SageMaker.ListImageVersions', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetSagemakerListimageversionsModel.ListImageVersionsQuery,
    headers: XAmzTargetSagemakerListimageversionsModel.ListImageVersionsHeaders,
    body: 'ListImageVersionsRequest',
    response: { 200: 'ListImageVersionsResponse', 480: 'ResourceNotFound' },
    detail: {
      tags: [],
      description:
        'Lists the versions of a specified image and their properties. The list can be filtered by creation time or modified time.',
      operationId: 'ListImageVersions',
    },
  })
