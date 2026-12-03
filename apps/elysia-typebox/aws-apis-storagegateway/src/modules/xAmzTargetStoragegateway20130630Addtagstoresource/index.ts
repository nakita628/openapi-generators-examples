import { Elysia } from 'elysia'
import {
  AddTagsToResourceInputSchema,
  AddTagsToResourceOutputSchema,
  InternalServerErrorSchema,
  InvalidGatewayRequestExceptionSchema,
  ResourceARNSchema,
  TagSchema,
  TagKeySchema,
  TagValueSchema,
  TagsSchema,
} from '../../components/schemas'
import { XAmzTargetStoragegateway20130630AddtagstoresourceModel } from './model'

export const xAmzTargetStoragegateway20130630Addtagstoresource = new Elysia()
  .model({
    AddTagsToResourceInput: AddTagsToResourceInputSchema,
    AddTagsToResourceOutput: AddTagsToResourceOutputSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidGatewayRequestException: InvalidGatewayRequestExceptionSchema,
    ResourceARN: ResourceARNSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagValue: TagValueSchema,
    Tags: TagsSchema,
  })
  .post('/#X-Amz-Target=StorageGateway_20130630.AddTagsToResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetStoragegateway20130630AddtagstoresourceModel.AddTagsToResourceHeaders,
    body: 'AddTagsToResourceInput',
    response: {
      200: 'AddTagsToResourceOutput',
      480: 'InvalidGatewayRequestException',
      481: 'InternalServerError',
    },
    detail: {
      tags: [],
      description:
        '<p>Adds one or more tags to the specified resource. You use tags to add metadata to resources, which you can use to categorize these resources. For example, you can categorize resources by purpose, owner, environment, or team. Each tag consists of a key and a value, which you define. You can add tags to the following Storage Gateway resources:</p> <ul> <li> <p>Storage gateways of all types</p> </li> <li> <p>Storage volumes</p> </li> <li> <p>Virtual tapes</p> </li> <li> <p>NFS and SMB file shares</p> </li> <li> <p>File System associations</p> </li> </ul> <p>You can create a maximum of 50 tags for each resource. Virtual tapes and storage volumes that are recovered to a new gateway maintain their tags.</p>',
      operationId: 'AddTagsToResource',
    },
  })
