import { Elysia } from 'elysia'
import {
  InternalServerErrorSchema,
  InvalidGatewayRequestExceptionSchema,
  ListTagsForResourceInputSchema,
  ListTagsForResourceOutputSchema,
  MarkerSchema,
  PositiveIntObjectSchema,
  ResourceARNSchema,
  TagSchema,
  TagKeySchema,
  TagValueSchema,
  TagsSchema,
} from '../../components/schemas'
import { XAmzTargetStoragegateway20130630ListtagsforresourceModel } from './model'

export const xAmzTargetStoragegateway20130630Listtagsforresource = new Elysia()
  .model({
    InternalServerError: InternalServerErrorSchema,
    InvalidGatewayRequestException: InvalidGatewayRequestExceptionSchema,
    ListTagsForResourceInput: ListTagsForResourceInputSchema,
    ListTagsForResourceOutput: ListTagsForResourceOutputSchema,
    Marker: MarkerSchema,
    PositiveIntObject: PositiveIntObjectSchema,
    ResourceARN: ResourceARNSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagValue: TagValueSchema,
    Tags: TagsSchema,
  })
  .post(
    '/#X-Amz-Target=StorageGateway_20130630.ListTagsForResource',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: XAmzTargetStoragegateway20130630ListtagsforresourceModel.ListTagsForResourceQuery,
      headers: XAmzTargetStoragegateway20130630ListtagsforresourceModel.ListTagsForResourceHeaders,
      body: 'ListTagsForResourceInput',
      response: {
        200: 'ListTagsForResourceOutput',
        480: 'InvalidGatewayRequestException',
        481: 'InternalServerError',
      },
      detail: {
        tags: [],
        description:
          'Lists the tags that have been added to the specified resource. This operation is supported in storage gateways of all types.',
        operationId: 'ListTagsForResource',
      },
    },
  )
