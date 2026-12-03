import { Elysia } from 'elysia'
import {
  ProjectDescriptionSchema,
  ProjectIdSchema,
  ProjectNameSchema,
  ProjectNotFoundExceptionSchema,
  UpdateProjectRequestSchema,
  UpdateProjectResultSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetCodestar20170419UpdateprojectModel } from './model'

export const xAmzTargetCodestar20170419Updateproject = new Elysia()
  .model({
    ProjectDescription: ProjectDescriptionSchema,
    ProjectId: ProjectIdSchema,
    ProjectName: ProjectNameSchema,
    ProjectNotFoundException: ProjectNotFoundExceptionSchema,
    UpdateProjectRequest: UpdateProjectRequestSchema,
    UpdateProjectResult: UpdateProjectResultSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=CodeStar_20170419.UpdateProject', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetCodestar20170419UpdateprojectModel.UpdateProjectHeaders,
    body: 'UpdateProjectRequest',
    response: {
      200: 'UpdateProjectResult',
      480: 'ProjectNotFoundException',
      481: 'ValidationException',
    },
    detail: {
      tags: [],
      description: 'Updates a project in AWS CodeStar.',
      operationId: 'UpdateProject',
    },
  })
