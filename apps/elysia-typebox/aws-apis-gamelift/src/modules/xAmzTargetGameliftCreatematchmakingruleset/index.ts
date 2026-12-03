import { Elysia } from 'elysia'
import {
  CreateMatchmakingRuleSetInputSchema,
  CreateMatchmakingRuleSetOutputSchema,
  InternalServiceExceptionSchema,
  InvalidRequestExceptionSchema,
  LimitExceededExceptionSchema,
  MatchmakingIdStringModelSchema,
  MatchmakingRuleSetSchema,
  MatchmakingRuleSetArnSchema,
  RuleSetBodySchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
  TaggingFailedExceptionSchema,
  TimestampSchema,
  UnsupportedRegionExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetGameliftCreatematchmakingrulesetModel } from './model'

export const xAmzTargetGameliftCreatematchmakingruleset = new Elysia()
  .model({
    CreateMatchmakingRuleSetInput: CreateMatchmakingRuleSetInputSchema,
    CreateMatchmakingRuleSetOutput: CreateMatchmakingRuleSetOutputSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    MatchmakingIdStringModel: MatchmakingIdStringModelSchema,
    MatchmakingRuleSet: MatchmakingRuleSetSchema,
    MatchmakingRuleSetArn: MatchmakingRuleSetArnSchema,
    RuleSetBody: RuleSetBodySchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
    TaggingFailedException: TaggingFailedExceptionSchema,
    Timestamp: TimestampSchema,
    UnsupportedRegionException: UnsupportedRegionExceptionSchema,
  })
  .post('/#X-Amz-Target=GameLift.CreateMatchmakingRuleSet', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetGameliftCreatematchmakingrulesetModel.CreateMatchmakingRuleSetHeaders,
    body: 'CreateMatchmakingRuleSetInput',
    response: {
      200: 'CreateMatchmakingRuleSetOutput',
      480: 'InvalidRequestException',
      481: 'LimitExceededException',
      482: 'InternalServiceException',
      483: 'UnsupportedRegionException',
      484: 'TaggingFailedException',
    },
    detail: {
      tags: [],
      description:
        '<p>Creates a new rule set for FlexMatch matchmaking. A rule set describes the type of match to create, such as the number and size of teams. It also sets the parameters for acceptable player matches, such as minimum skill level or character type.</p> <p>To create a matchmaking rule set, provide unique rule set name and the rule set body in JSON format. Rule sets must be defined in the same Region as the matchmaking configuration they are used with.</p> <p>Since matchmaking rule sets cannot be edited, it is a good idea to check the rule set syntax using <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/API_ValidateMatchmakingRuleSet.html">ValidateMatchmakingRuleSet</a> before creating a new rule set.</p> <p> <b>Learn more</b> </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/flexmatchguide/match-rulesets.html">Build a rule set</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/flexmatchguide/match-configuration.html">Design a matchmaker</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/flexmatchguide/match-intro.html">Matchmaking with FlexMatch</a> </p> </li> </ul>',
      operationId: 'CreateMatchmakingRuleSet',
    },
  })
