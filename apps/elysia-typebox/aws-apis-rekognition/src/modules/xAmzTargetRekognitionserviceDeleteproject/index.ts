import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  DeleteProjectRequestSchema,
  DeleteProjectResponseSchema,
  InternalServerErrorSchema,
  InvalidParameterExceptionSchema,
  ProjectArnSchema,
  ProjectStatusSchema,
  ProvisionedThroughputExceededExceptionSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetRekognitionserviceDeleteprojectModel } from './model'

export const xAmzTargetRekognitionserviceDeleteproject = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    DeleteProjectRequest: DeleteProjectRequestSchema,
    DeleteProjectResponse: DeleteProjectResponseSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    ProjectArn: ProjectArnSchema,
    ProjectStatus: ProjectStatusSchema,
    ProvisionedThroughputExceededException: ProvisionedThroughputExceededExceptionSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .post('/#X-Amz-Target=RekognitionService.DeleteProject', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetRekognitionserviceDeleteprojectModel.DeleteProjectHeaders,
    body: 'DeleteProjectRequest',
    response: {
      200: 'DeleteProjectResponse',
      480: 'ResourceInUseException',
      481: 'ResourceNotFoundException',
      482: 'InvalidParameterException',
      483: 'AccessDeniedException',
      484: 'InternalServerError',
      485: 'ThrottlingException',
      486: 'ProvisionedThroughputExceededException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes an Amazon Rekognition Custom Labels project. To delete a project you must first delete all models associated with the project. To delete a model, see <a>DeleteProjectVersion</a>.</p> <p> <code>DeleteProject</code> is an asynchronous operation. To check if the project is deleted, call <a>DescribeProjects</a>. The project is deleted when the project no longer appears in the response. Be aware that deleting a given project will also delete any <code>ProjectPolicies</code> associated with that project.</p> <p>This operation requires permissions to perform the <code>rekognition:DeleteProject</code> action. </p>',
      operationId: 'DeleteProject',
    },
  })
