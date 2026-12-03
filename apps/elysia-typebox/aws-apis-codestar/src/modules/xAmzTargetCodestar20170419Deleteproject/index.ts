import { Elysia } from 'elysia'
import {
  ClientRequestTokenSchema,
  ConcurrentModificationExceptionSchema,
  DeleteProjectRequestSchema,
  DeleteProjectResultSchema,
  DeleteStackSchema,
  InvalidServiceRoleExceptionSchema,
  ProjectArnSchema,
  ProjectIdSchema,
  StackIdSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetCodestar20170419DeleteprojectModel } from './model'

export const xAmzTargetCodestar20170419Deleteproject = new Elysia()
  .model({
    ClientRequestToken: ClientRequestTokenSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    DeleteProjectRequest: DeleteProjectRequestSchema,
    DeleteProjectResult: DeleteProjectResultSchema,
    DeleteStack: DeleteStackSchema,
    InvalidServiceRoleException: InvalidServiceRoleExceptionSchema,
    ProjectArn: ProjectArnSchema,
    ProjectId: ProjectIdSchema,
    StackId: StackIdSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=CodeStar_20170419.DeleteProject', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetCodestar20170419DeleteprojectModel.DeleteProjectHeaders,
    body: 'DeleteProjectRequest',
    response: {
      200: 'DeleteProjectResult',
      480: 'ConcurrentModificationException',
      481: 'ValidationException',
      482: 'InvalidServiceRoleException',
    },
    detail: {
      tags: [],
      description:
        'Deletes a project, including project resources. Does not delete users associated with the project, but does delete the IAM roles that allowed access to the project.',
      operationId: 'DeleteProject',
    },
  })
