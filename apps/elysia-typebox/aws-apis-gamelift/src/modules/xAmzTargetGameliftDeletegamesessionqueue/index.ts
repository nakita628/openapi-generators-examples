import { Elysia } from 'elysia'
import {
  DeleteGameSessionQueueInputSchema,
  DeleteGameSessionQueueOutputSchema,
  GameSessionQueueNameOrArnSchema,
  InternalServiceExceptionSchema,
  InvalidRequestExceptionSchema,
  NotFoundExceptionSchema,
  TaggingFailedExceptionSchema,
  UnauthorizedExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetGameliftDeletegamesessionqueueModel } from './model'

export const xAmzTargetGameliftDeletegamesessionqueue = new Elysia()
  .model({
    DeleteGameSessionQueueInput: DeleteGameSessionQueueInputSchema,
    DeleteGameSessionQueueOutput: DeleteGameSessionQueueOutputSchema,
    GameSessionQueueNameOrArn: GameSessionQueueNameOrArnSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    NotFoundException: NotFoundExceptionSchema,
    TaggingFailedException: TaggingFailedExceptionSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
  })
  .post('/#X-Amz-Target=GameLift.DeleteGameSessionQueue', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetGameliftDeletegamesessionqueueModel.DeleteGameSessionQueueHeaders,
    body: 'DeleteGameSessionQueueInput',
    response: {
      200: 'DeleteGameSessionQueueOutput',
      480: 'InternalServiceException',
      481: 'InvalidRequestException',
      482: 'NotFoundException',
      483: 'UnauthorizedException',
      484: 'TaggingFailedException',
    },
    detail: {
      tags: [],
      description:
        'Deletes a game session queue. Once a queue is successfully deleted, unfulfilled <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/API_StartGameSessionPlacement.html">StartGameSessionPlacement</a> requests that reference the queue will fail. To delete a queue, specify the queue name.',
      operationId: 'DeleteGameSessionQueue',
    },
  })
