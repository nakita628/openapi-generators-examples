import { Elysia } from 'elysia'
import {
  BooleanModelSchema,
  InternalServiceExceptionSchema,
  InvalidRequestExceptionSchema,
  RuleSetBodySchema,
  UnsupportedRegionExceptionSchema,
  ValidateMatchmakingRuleSetInputSchema,
  ValidateMatchmakingRuleSetOutputSchema,
} from '../../components/schemas'
import { XAmzTargetGameliftValidatematchmakingrulesetModel } from './model'

export const xAmzTargetGameliftValidatematchmakingruleset = new Elysia()
  .model({
    BooleanModel: BooleanModelSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    RuleSetBody: RuleSetBodySchema,
    UnsupportedRegionException: UnsupportedRegionExceptionSchema,
    ValidateMatchmakingRuleSetInput: ValidateMatchmakingRuleSetInputSchema,
    ValidateMatchmakingRuleSetOutput: ValidateMatchmakingRuleSetOutputSchema,
  })
  .post('/#X-Amz-Target=GameLift.ValidateMatchmakingRuleSet', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetGameliftValidatematchmakingrulesetModel.ValidateMatchmakingRuleSetHeaders,
    body: 'ValidateMatchmakingRuleSetInput',
    response: {
      200: 'ValidateMatchmakingRuleSetOutput',
      480: 'InternalServiceException',
      481: 'UnsupportedRegionException',
      482: 'InvalidRequestException',
    },
    detail: {
      tags: [],
      description:
        '<p>Validates the syntax of a matchmaking rule or rule set. This operation checks that the rule set is using syntactically correct JSON and that it conforms to allowed property expressions. To validate syntax, provide a rule set JSON string.</p> <p> <b>Learn more</b> </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/flexmatchguide/match-rulesets.html">Build a rule set</a> </p> </li> </ul>',
      operationId: 'ValidateMatchmakingRuleSet',
    },
  })
