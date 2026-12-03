import { Elysia } from 'elysia'
import {
  InternalServerErrorSchema,
  InvalidGatewayRequestExceptionSchema,
  RemoveTagsFromResourceInputSchema,
  RemoveTagsFromResourceOutputSchema,
  ResourceARNSchema,
  TagKeySchema,
  TagKeysSchema,
} from '../../components/schemas'
import { XAmzTargetStoragegateway20130630RemovetagsfromresourceModel } from './model'

export const xAmzTargetStoragegateway20130630Removetagsfromresource = new Elysia()
  .model({
    InternalServerError: InternalServerErrorSchema,
    InvalidGatewayRequestException: InvalidGatewayRequestExceptionSchema,
    RemoveTagsFromResourceInput: RemoveTagsFromResourceInputSchema,
    RemoveTagsFromResourceOutput: RemoveTagsFromResourceOutputSchema,
    ResourceARN: ResourceARNSchema,
    TagKey: TagKeySchema,
    TagKeys: TagKeysSchema,
  })
  .post(
    '/#X-Amz-Target=StorageGateway_20130630.RemoveTagsFromResource',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetStoragegateway20130630RemovetagsfromresourceModel.RemoveTagsFromResourceHeaders,
      body: 'RemoveTagsFromResourceInput',
      response: {
        200: 'RemoveTagsFromResourceOutput',
        480: 'InvalidGatewayRequestException',
        481: 'InternalServerError',
      },
      detail: {
        tags: [],
        description:
          'Removes one or more tags from the specified resource. This operation is supported in storage gateways of all types.',
        operationId: 'RemoveTagsFromResource',
      },
    },
  )
