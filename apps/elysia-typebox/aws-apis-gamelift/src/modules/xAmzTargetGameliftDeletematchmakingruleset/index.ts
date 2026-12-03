import { Elysia } from 'elysia'
import {
  DeleteMatchmakingRuleSetInputSchema,
  DeleteMatchmakingRuleSetOutputSchema,
  InternalServiceExceptionSchema,
  InvalidRequestExceptionSchema,
  MatchmakingRuleSetNameSchema,
  NotFoundExceptionSchema,
  TaggingFailedExceptionSchema,
  UnsupportedRegionExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetGameliftDeletematchmakingrulesetModel } from './model'

export const xAmzTargetGameliftDeletematchmakingruleset = new Elysia()
  .model({
    DeleteMatchmakingRuleSetInput: DeleteMatchmakingRuleSetInputSchema,
    DeleteMatchmakingRuleSetOutput: DeleteMatchmakingRuleSetOutputSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    MatchmakingRuleSetName: MatchmakingRuleSetNameSchema,
    NotFoundException: NotFoundExceptionSchema,
    TaggingFailedException: TaggingFailedExceptionSchema,
    UnsupportedRegionException: UnsupportedRegionExceptionSchema,
  })
  .post('/#X-Amz-Target=GameLift.DeleteMatchmakingRuleSet', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetGameliftDeletematchmakingrulesetModel.DeleteMatchmakingRuleSetHeaders,
    body: 'DeleteMatchmakingRuleSetInput',
    response: {
      200: 'DeleteMatchmakingRuleSetOutput',
      480: 'InvalidRequestException',
      481: 'InternalServiceException',
      482: 'UnsupportedRegionException',
      483: 'NotFoundException',
      484: 'TaggingFailedException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes an existing matchmaking rule set. To delete the rule set, provide the rule set name. Rule sets cannot be deleted if they are currently being used by a matchmaking configuration. </p> <p> <b>Learn more</b> </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/flexmatchguide/match-rulesets.html">Build a rule set</a> </p> </li> </ul>',
      operationId: 'DeleteMatchmakingRuleSet',
    },
  })
