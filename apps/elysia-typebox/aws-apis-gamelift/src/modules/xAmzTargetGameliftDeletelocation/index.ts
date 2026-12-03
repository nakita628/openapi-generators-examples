import { Elysia } from 'elysia'
import {
  CustomLocationNameOrArnModelSchema,
  DeleteLocationInputSchema,
  DeleteLocationOutputSchema,
  InternalServiceExceptionSchema,
  InvalidRequestExceptionSchema,
  NotFoundExceptionSchema,
  UnauthorizedExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetGameliftDeletelocationModel } from './model'

export const xAmzTargetGameliftDeletelocation = new Elysia()
  .model({
    CustomLocationNameOrArnModel: CustomLocationNameOrArnModelSchema,
    DeleteLocationInput: DeleteLocationInputSchema,
    DeleteLocationOutput: DeleteLocationOutputSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    NotFoundException: NotFoundExceptionSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
  })
  .post('/#X-Amz-Target=GameLift.DeleteLocation', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetGameliftDeletelocationModel.DeleteLocationHeaders,
    body: 'DeleteLocationInput',
    response: {
      200: 'DeleteLocationOutput',
      480: 'UnauthorizedException',
      481: 'InvalidRequestException',
      482: 'NotFoundException',
      483: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes a custom location.</p> <p>Before deleting a custom location, review any fleets currently using the custom location and deregister the location if it is in use. For more information see, <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/API_DeregisterCompute.html">DeregisterCompute</a>.</p>',
      operationId: 'DeleteLocation',
    },
  })
