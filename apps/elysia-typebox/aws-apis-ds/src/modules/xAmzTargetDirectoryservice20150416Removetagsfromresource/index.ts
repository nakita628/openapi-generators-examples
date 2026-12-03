import { Elysia } from 'elysia'
import {
  ClientExceptionSchema,
  EntityDoesNotExistExceptionSchema,
  InvalidParameterExceptionSchema,
  RemoveTagsFromResourceRequestSchema,
  RemoveTagsFromResourceResultSchema,
  ResourceIdSchema,
  ServiceExceptionSchema,
  TagKeySchema,
  TagKeysSchema,
} from '../../components/schemas'
import { XAmzTargetDirectoryservice20150416RemovetagsfromresourceModel } from './model'

export const xAmzTargetDirectoryservice20150416Removetagsfromresource = new Elysia()
  .model({
    ClientException: ClientExceptionSchema,
    EntityDoesNotExistException: EntityDoesNotExistExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    RemoveTagsFromResourceRequest: RemoveTagsFromResourceRequestSchema,
    RemoveTagsFromResourceResult: RemoveTagsFromResourceResultSchema,
    ResourceId: ResourceIdSchema,
    ServiceException: ServiceExceptionSchema,
    TagKey: TagKeySchema,
    TagKeys: TagKeysSchema,
  })
  .post(
    '/#X-Amz-Target=DirectoryService_20150416.RemoveTagsFromResource',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetDirectoryservice20150416RemovetagsfromresourceModel.RemoveTagsFromResourceHeaders,
      body: 'RemoveTagsFromResourceRequest',
      response: {
        200: 'RemoveTagsFromResourceResult',
        480: 'EntityDoesNotExistException',
        481: 'InvalidParameterException',
        482: 'ClientException',
        483: 'ServiceException',
      },
      detail: {
        tags: [],
        description: 'Removes tags from a directory.',
        operationId: 'RemoveTagsFromResource',
      },
    },
  )
