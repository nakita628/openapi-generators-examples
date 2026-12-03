import { Elysia } from 'elysia'
import {
  ClientExceptionSchema,
  EntityDoesNotExistExceptionSchema,
  InvalidNextTokenExceptionSchema,
  InvalidParameterExceptionSchema,
  LimitSchema,
  ListTagsForResourceRequestSchema,
  ListTagsForResourceResultSchema,
  NextTokenSchema,
  ResourceIdSchema,
  ServiceExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagValueSchema,
  TagsSchema,
} from '../../components/schemas'
import { XAmzTargetDirectoryservice20150416ListtagsforresourceModel } from './model'

export const xAmzTargetDirectoryservice20150416Listtagsforresource = new Elysia()
  .model({
    ClientException: ClientExceptionSchema,
    EntityDoesNotExistException: EntityDoesNotExistExceptionSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    Limit: LimitSchema,
    ListTagsForResourceRequest: ListTagsForResourceRequestSchema,
    ListTagsForResourceResult: ListTagsForResourceResultSchema,
    NextToken: NextTokenSchema,
    ResourceId: ResourceIdSchema,
    ServiceException: ServiceExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagValue: TagValueSchema,
    Tags: TagsSchema,
  })
  .post(
    '/#X-Amz-Target=DirectoryService_20150416.ListTagsForResource',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: XAmzTargetDirectoryservice20150416ListtagsforresourceModel.ListTagsForResourceQuery,
      headers:
        XAmzTargetDirectoryservice20150416ListtagsforresourceModel.ListTagsForResourceHeaders,
      body: 'ListTagsForResourceRequest',
      response: {
        200: 'ListTagsForResourceResult',
        480: 'EntityDoesNotExistException',
        481: 'InvalidNextTokenException',
        482: 'InvalidParameterException',
        483: 'ClientException',
        484: 'ServiceException',
      },
      detail: {
        tags: [],
        description: 'Lists all tags on a directory.',
        operationId: 'ListTagsForResource',
      },
    },
  )
