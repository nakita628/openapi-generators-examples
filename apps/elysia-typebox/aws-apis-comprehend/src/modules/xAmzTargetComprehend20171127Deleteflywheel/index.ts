import { Elysia } from 'elysia'
import {
  ComprehendFlywheelArnSchema,
  DeleteFlywheelRequestSchema,
  DeleteFlywheelResponseSchema,
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ResourceUnavailableExceptionSchema,
  TooManyRequestsExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetComprehend20171127DeleteflywheelModel } from './model'

export const xAmzTargetComprehend20171127Deleteflywheel = new Elysia()
  .model({
    ComprehendFlywheelArn: ComprehendFlywheelArnSchema,
    DeleteFlywheelRequest: DeleteFlywheelRequestSchema,
    DeleteFlywheelResponse: DeleteFlywheelResponseSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ResourceUnavailableException: ResourceUnavailableExceptionSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
  })
  .post('/#X-Amz-Target=Comprehend_20171127.DeleteFlywheel', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetComprehend20171127DeleteflywheelModel.DeleteFlywheelHeaders,
    body: 'DeleteFlywheelRequest',
    response: {
      200: 'DeleteFlywheelResponse',
      480: 'InvalidRequestException',
      481: 'TooManyRequestsException',
      482: 'ResourceNotFoundException',
      483: 'ResourceUnavailableException',
      484: 'ResourceInUseException',
      485: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes a flywheel. When you delete the flywheel, Amazon Comprehend does not delete the data lake or the model associated with the flywheel.</p> <p>For more information about flywheels, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/flywheels-about.html"> Flywheel overview</a> in the <i>Amazon Comprehend Developer Guide</i>.</p>',
      operationId: 'DeleteFlywheel',
    },
  })
