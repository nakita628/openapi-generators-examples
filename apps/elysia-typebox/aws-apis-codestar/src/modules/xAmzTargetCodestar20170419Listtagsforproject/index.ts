import { Elysia } from 'elysia'
import {
  InvalidNextTokenExceptionSchema,
  ListTagsForProjectRequestSchema,
  ListTagsForProjectResultSchema,
  MaxResultsSchema,
  PaginationTokenSchema,
  ProjectIdSchema,
  ProjectNotFoundExceptionSchema,
  TagValueSchema,
  TagsSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetCodestar20170419ListtagsforprojectModel } from './model'

export const xAmzTargetCodestar20170419Listtagsforproject = new Elysia()
  .model({
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    ListTagsForProjectRequest: ListTagsForProjectRequestSchema,
    ListTagsForProjectResult: ListTagsForProjectResultSchema,
    MaxResults: MaxResultsSchema,
    PaginationToken: PaginationTokenSchema,
    ProjectId: ProjectIdSchema,
    ProjectNotFoundException: ProjectNotFoundExceptionSchema,
    TagValue: TagValueSchema,
    Tags: TagsSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=CodeStar_20170419.ListTagsForProject', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetCodestar20170419ListtagsforprojectModel.ListTagsForProjectHeaders,
    body: 'ListTagsForProjectRequest',
    response: {
      200: 'ListTagsForProjectResult',
      480: 'ProjectNotFoundException',
      481: 'ValidationException',
      482: 'InvalidNextTokenException',
    },
    detail: {
      tags: [],
      description: 'Gets the tags for a project.',
      operationId: 'ListTagsForProject',
    },
  })
