import { Elysia } from 'elysia'
import {
  DeleteTagsRequestSchema,
  DeleteTagsResultSchema,
  InvalidParameterValuesExceptionSchema,
  NonEmptyStringSchema,
  ResourceNotFoundExceptionSchema,
  TagKeyListSchema,
} from '../../components/schemas'
import { XAmzTargetWorkspacesserviceDeletetagsModel } from './model'

export const xAmzTargetWorkspacesserviceDeletetags = new Elysia()
  .model({
    DeleteTagsRequest: DeleteTagsRequestSchema,
    DeleteTagsResult: DeleteTagsResultSchema,
    InvalidParameterValuesException: InvalidParameterValuesExceptionSchema,
    NonEmptyString: NonEmptyStringSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TagKeyList: TagKeyListSchema,
  })
  .post('/#X-Amz-Target=WorkspacesService.DeleteTags', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetWorkspacesserviceDeletetagsModel.DeleteTagsHeaders,
    body: 'DeleteTagsRequest',
    response: {
      200: 'DeleteTagsResult',
      480: 'ResourceNotFoundException',
      481: 'InvalidParameterValuesException',
    },
    detail: {
      tags: [],
      description: 'Deletes the specified tags from the specified WorkSpaces resource.',
      operationId: 'DeleteTags',
    },
  })
