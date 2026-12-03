import { Elysia } from 'elysia'
import {
  DescribeMatchmakingRuleSetsInputSchema,
  DescribeMatchmakingRuleSetsOutputSchema,
  InternalServiceExceptionSchema,
  InvalidRequestExceptionSchema,
  MatchmakingIdStringModelSchema,
  MatchmakingRuleSetSchema,
  MatchmakingRuleSetArnSchema,
  MatchmakingRuleSetListSchema,
  MatchmakingRuleSetNameSchema,
  MatchmakingRuleSetNameListSchema,
  NonZeroAndMaxStringSchema,
  NotFoundExceptionSchema,
  RuleSetBodySchema,
  RuleSetLimitSchema,
  TimestampSchema,
  UnsupportedRegionExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetGameliftDescribematchmakingrulesetsModel } from './model'

export const xAmzTargetGameliftDescribematchmakingrulesets = new Elysia()
  .model({
    DescribeMatchmakingRuleSetsInput: DescribeMatchmakingRuleSetsInputSchema,
    DescribeMatchmakingRuleSetsOutput: DescribeMatchmakingRuleSetsOutputSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    MatchmakingIdStringModel: MatchmakingIdStringModelSchema,
    MatchmakingRuleSet: MatchmakingRuleSetSchema,
    MatchmakingRuleSetArn: MatchmakingRuleSetArnSchema,
    MatchmakingRuleSetList: MatchmakingRuleSetListSchema,
    MatchmakingRuleSetName: MatchmakingRuleSetNameSchema,
    MatchmakingRuleSetNameList: MatchmakingRuleSetNameListSchema,
    NonZeroAndMaxString: NonZeroAndMaxStringSchema,
    NotFoundException: NotFoundExceptionSchema,
    RuleSetBody: RuleSetBodySchema,
    RuleSetLimit: RuleSetLimitSchema,
    Timestamp: TimestampSchema,
    UnsupportedRegionException: UnsupportedRegionExceptionSchema,
  })
  .post('/#X-Amz-Target=GameLift.DescribeMatchmakingRuleSets', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetGameliftDescribematchmakingrulesetsModel.DescribeMatchmakingRuleSetsQuery,
    headers: XAmzTargetGameliftDescribematchmakingrulesetsModel.DescribeMatchmakingRuleSetsHeaders,
    body: 'DescribeMatchmakingRuleSetsInput',
    response: {
      200: 'DescribeMatchmakingRuleSetsOutput',
      480: 'InvalidRequestException',
      481: 'InternalServiceException',
      482: 'NotFoundException',
      483: 'UnsupportedRegionException',
    },
    detail: {
      tags: [],
      description:
        '<p>Retrieves the details for FlexMatch matchmaking rule sets. You can request all existing rule sets for the Region, or provide a list of one or more rule set names. When requesting multiple items, use the pagination parameters to retrieve results as a set of sequential pages. If successful, a rule set is returned for each requested name. </p> <p> <b>Learn more</b> </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/flexmatchguide/match-rulesets.html">Build a rule set</a> </p> </li> </ul>',
      operationId: 'DescribeMatchmakingRuleSets',
    },
  })
