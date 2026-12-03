import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  DeleteProjectVersionRequestSchema,
  DeleteProjectVersionResponseSchema,
  InternalServerErrorSchema,
  InvalidParameterExceptionSchema,
  ProjectVersionArnSchema,
  ProjectVersionStatusSchema,
  ProvisionedThroughputExceededExceptionSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetRekognitionserviceDeleteprojectversionModel } from './model'

export const xAmzTargetRekognitionserviceDeleteprojectversion = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    DeleteProjectVersionRequest: DeleteProjectVersionRequestSchema,
    DeleteProjectVersionResponse: DeleteProjectVersionResponseSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    ProjectVersionArn: ProjectVersionArnSchema,
    ProjectVersionStatus: ProjectVersionStatusSchema,
    ProvisionedThroughputExceededException: ProvisionedThroughputExceededExceptionSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .post('/#X-Amz-Target=RekognitionService.DeleteProjectVersion', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetRekognitionserviceDeleteprojectversionModel.DeleteProjectVersionHeaders,
    body: 'DeleteProjectVersionRequest',
    response: {
      200: 'DeleteProjectVersionResponse',
      480: 'ResourceNotFoundException',
      481: 'ResourceInUseException',
      482: 'InvalidParameterException',
      483: 'AccessDeniedException',
      484: 'InternalServerError',
      485: 'ThrottlingException',
      486: 'ProvisionedThroughputExceededException',
    },
    detail: {
      tags: [],
      description:
        "<p>Deletes an Amazon Rekognition Custom Labels model. </p> <p>You can't delete a model if it is running or if it is training. To check the status of a model, use the <code>Status</code> field returned from <a>DescribeProjectVersions</a>. To stop a running model call <a>StopProjectVersion</a>. If the model is training, wait until it finishes.</p> <p>This operation requires permissions to perform the <code>rekognition:DeleteProjectVersion</code> action. </p>",
      operationId: 'DeleteProjectVersion',
    },
  })
