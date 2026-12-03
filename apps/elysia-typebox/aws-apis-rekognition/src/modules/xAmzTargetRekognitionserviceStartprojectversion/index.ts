import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  InferenceUnitsSchema,
  InternalServerErrorSchema,
  InvalidParameterExceptionSchema,
  LimitExceededExceptionSchema,
  ProjectVersionArnSchema,
  ProjectVersionStatusSchema,
  ProvisionedThroughputExceededExceptionSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
  StartProjectVersionRequestSchema,
  StartProjectVersionResponseSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetRekognitionserviceStartprojectversionModel } from './model'

export const xAmzTargetRekognitionserviceStartprojectversion = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    InferenceUnits: InferenceUnitsSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ProjectVersionArn: ProjectVersionArnSchema,
    ProjectVersionStatus: ProjectVersionStatusSchema,
    ProvisionedThroughputExceededException: ProvisionedThroughputExceededExceptionSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    StartProjectVersionRequest: StartProjectVersionRequestSchema,
    StartProjectVersionResponse: StartProjectVersionResponseSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .post('/#X-Amz-Target=RekognitionService.StartProjectVersion', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetRekognitionserviceStartprojectversionModel.StartProjectVersionHeaders,
    body: 'StartProjectVersionRequest',
    response: {
      200: 'StartProjectVersionResponse',
      480: 'ResourceNotFoundException',
      481: 'ResourceInUseException',
      482: 'LimitExceededException',
      483: 'InvalidParameterException',
      484: 'AccessDeniedException',
      485: 'InternalServerError',
      486: 'ThrottlingException',
      487: 'ProvisionedThroughputExceededException',
    },
    detail: {
      tags: [],
      description:
        '<p>Starts the running of the version of a model. Starting a model takes a while to complete. To check the current state of the model, use <a>DescribeProjectVersions</a>.</p> <p>Once the model is running, you can detect custom labels in new images by calling <a>DetectCustomLabels</a>.</p> <note> <p>You are charged for the amount of time that the model is running. To stop a running model, call <a>StopProjectVersion</a>.</p> </note> <p>For more information, see <i>Running a trained Amazon Rekognition Custom Labels model</i> in the Amazon Rekognition Custom Labels Guide.</p> <p>This operation requires permissions to perform the <code>rekognition:StartProjectVersion</code> action.</p>',
      operationId: 'StartProjectVersion',
    },
  })
