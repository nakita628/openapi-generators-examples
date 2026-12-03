import { Elysia } from 'elysia'
import {
  AddTagsToResourceRequestSchema,
  AddTagsToResourceResultSchema,
  ClientExceptionSchema,
  EntityDoesNotExistExceptionSchema,
  InvalidParameterExceptionSchema,
  ResourceIdSchema,
  ServiceExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagLimitExceededExceptionSchema,
  TagValueSchema,
  TagsSchema,
} from '../../components/schemas'
import { XAmzTargetDirectoryservice20150416AddtagstoresourceModel } from './model'

export const xAmzTargetDirectoryservice20150416Addtagstoresource = new Elysia()
  .model({
    AddTagsToResourceRequest: AddTagsToResourceRequestSchema,
    AddTagsToResourceResult: AddTagsToResourceResultSchema,
    ClientException: ClientExceptionSchema,
    EntityDoesNotExistException: EntityDoesNotExistExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    ResourceId: ResourceIdSchema,
    ServiceException: ServiceExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagLimitExceededException: TagLimitExceededExceptionSchema,
    TagValue: TagValueSchema,
    Tags: TagsSchema,
  })
  .post('/#X-Amz-Target=DirectoryService_20150416.AddTagsToResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetDirectoryservice20150416AddtagstoresourceModel.AddTagsToResourceHeaders,
    body: 'AddTagsToResourceRequest',
    response: {
      200: 'AddTagsToResourceResult',
      480: 'EntityDoesNotExistException',
      481: 'InvalidParameterException',
      482: 'TagLimitExceededException',
      483: 'ClientException',
      484: 'ServiceException',
    },
    detail: {
      tags: [],
      description:
        'Adds or overwrites one or more tags for the specified directory. Each directory can have a maximum of 50 tags. Each tag consists of a key and optional value. Tag keys must be unique to each resource.',
      operationId: 'AddTagsToResource',
    },
  })
