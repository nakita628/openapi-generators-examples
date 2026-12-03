import { Elysia } from 'elysia'
import {
  ConcurrentModificationExceptionSchema,
  LimitExceededExceptionSchema,
  ProjectIdSchema,
  ProjectNotFoundExceptionSchema,
  TagProjectRequestSchema,
  TagProjectResultSchema,
  TagValueSchema,
  TagsSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetCodestar20170419TagprojectModel } from './model'

export const xAmzTargetCodestar20170419Tagproject = new Elysia()
  .model({
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ProjectId: ProjectIdSchema,
    ProjectNotFoundException: ProjectNotFoundExceptionSchema,
    TagProjectRequest: TagProjectRequestSchema,
    TagProjectResult: TagProjectResultSchema,
    TagValue: TagValueSchema,
    Tags: TagsSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=CodeStar_20170419.TagProject', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetCodestar20170419TagprojectModel.TagProjectHeaders,
    body: 'TagProjectRequest',
    response: {
      200: 'TagProjectResult',
      480: 'ProjectNotFoundException',
      481: 'ValidationException',
      482: 'LimitExceededException',
      483: 'ConcurrentModificationException',
    },
    detail: { tags: [], description: 'Adds tags to a project.', operationId: 'TagProject' },
  })
