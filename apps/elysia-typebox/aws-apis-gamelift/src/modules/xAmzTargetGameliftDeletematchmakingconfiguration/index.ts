import { Elysia } from 'elysia'
import {
  DeleteMatchmakingConfigurationInputSchema,
  DeleteMatchmakingConfigurationOutputSchema,
  InternalServiceExceptionSchema,
  InvalidRequestExceptionSchema,
  MatchmakingConfigurationNameSchema,
  NotFoundExceptionSchema,
  TaggingFailedExceptionSchema,
  UnsupportedRegionExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetGameliftDeletematchmakingconfigurationModel } from './model'

export const xAmzTargetGameliftDeletematchmakingconfiguration = new Elysia()
  .model({
    DeleteMatchmakingConfigurationInput: DeleteMatchmakingConfigurationInputSchema,
    DeleteMatchmakingConfigurationOutput: DeleteMatchmakingConfigurationOutputSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    MatchmakingConfigurationName: MatchmakingConfigurationNameSchema,
    NotFoundException: NotFoundExceptionSchema,
    TaggingFailedException: TaggingFailedExceptionSchema,
    UnsupportedRegionException: UnsupportedRegionExceptionSchema,
  })
  .post('/#X-Amz-Target=GameLift.DeleteMatchmakingConfiguration', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetGameliftDeletematchmakingconfigurationModel.DeleteMatchmakingConfigurationHeaders,
    body: 'DeleteMatchmakingConfigurationInput',
    response: {
      200: 'DeleteMatchmakingConfigurationOutput',
      480: 'InvalidRequestException',
      481: 'NotFoundException',
      482: 'InternalServiceException',
      483: 'UnsupportedRegionException',
      484: 'TaggingFailedException',
    },
    detail: {
      tags: [],
      description:
        'Permanently removes a FlexMatch matchmaking configuration. To delete, specify the configuration name. A matchmaking configuration cannot be deleted if it is being used in any active matchmaking tickets.',
      operationId: 'DeleteMatchmakingConfiguration',
    },
  })
