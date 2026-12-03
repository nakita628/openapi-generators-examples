import { Elysia } from 'elysia'
import {
  ConcurrentModificationExceptionSchema,
  LimitExceededExceptionSchema,
  ProjectIdSchema,
  ProjectNotFoundExceptionSchema,
  TagKeySchema,
  TagKeysSchema,
  UntagProjectRequestSchema,
  UntagProjectResultSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetCodestar20170419UntagprojectModel } from './model'

export const xAmzTargetCodestar20170419Untagproject = new Elysia()
  .model({
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ProjectId: ProjectIdSchema,
    ProjectNotFoundException: ProjectNotFoundExceptionSchema,
    TagKey: TagKeySchema,
    TagKeys: TagKeysSchema,
    UntagProjectRequest: UntagProjectRequestSchema,
    UntagProjectResult: UntagProjectResultSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=CodeStar_20170419.UntagProject', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetCodestar20170419UntagprojectModel.UntagProjectHeaders,
    body: 'UntagProjectRequest',
    response: {
      200: 'UntagProjectResult',
      480: 'ProjectNotFoundException',
      481: 'ValidationException',
      482: 'LimitExceededException',
      483: 'ConcurrentModificationException',
    },
    detail: { tags: [], description: 'Removes tags from a project.', operationId: 'UntagProject' },
  })
