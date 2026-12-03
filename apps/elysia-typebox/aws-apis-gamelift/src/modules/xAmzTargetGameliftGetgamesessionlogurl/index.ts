import { Elysia } from 'elysia'
import {
  ArnStringModelSchema,
  GetGameSessionLogUrlInputSchema,
  GetGameSessionLogUrlOutputSchema,
  InternalServiceExceptionSchema,
  InvalidRequestExceptionSchema,
  NonZeroAndMaxStringSchema,
  NotFoundExceptionSchema,
  UnauthorizedExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetGameliftGetgamesessionlogurlModel } from './model'

export const xAmzTargetGameliftGetgamesessionlogurl = new Elysia()
  .model({
    ArnStringModel: ArnStringModelSchema,
    GetGameSessionLogUrlInput: GetGameSessionLogUrlInputSchema,
    GetGameSessionLogUrlOutput: GetGameSessionLogUrlOutputSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    NonZeroAndMaxString: NonZeroAndMaxStringSchema,
    NotFoundException: NotFoundExceptionSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
  })
  .post('/#X-Amz-Target=GameLift.GetGameSessionLogUrl', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetGameliftGetgamesessionlogurlModel.GetGameSessionLogUrlHeaders,
    body: 'GetGameSessionLogUrlInput',
    response: {
      200: 'GetGameSessionLogUrlOutput',
      480: 'InternalServiceException',
      481: 'NotFoundException',
      482: 'UnauthorizedException',
      483: 'InvalidRequestException',
    },
    detail: {
      tags: [],
      description:
        '<p>Retrieves the location of stored game session logs for a specified game session. When a game session is terminated, Amazon GameLift automatically stores the logs in Amazon S3 and retains them for 14 days. Use this URL to download the logs.</p> <note> <p>See the <a href="https://docs.aws.amazon.com/general/latest/gr/aws_service_limits.html#limits_gamelift">Amazon Web Services Service Limits</a> page for maximum log file sizes. Log files that exceed this limit are not saved.</p> </note> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets">All APIs by task</a> </p>',
      operationId: 'GetGameSessionLogUrl',
    },
  })
