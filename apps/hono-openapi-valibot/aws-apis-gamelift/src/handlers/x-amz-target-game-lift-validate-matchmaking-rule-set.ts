import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidRequestExceptionSchema,
  InternalServiceExceptionSchema,
  UnsupportedRegionExceptionSchema,
  ValidateMatchmakingRuleSetOutputSchema,
  ValidateMatchmakingRuleSetInputSchema,
} from '../components'

export const xAmzTargetGameLiftValidateMatchmakingRuleSetHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.ValidateMatchmakingRuleSet',
  describeRoute({
    operationId: 'ValidateMatchmakingRuleSet',
    description:
      '<p>Validates the syntax of a matchmaking rule or rule set. This operation checks that the rule set is using syntactically correct JSON and that it conforms to allowed property expressions. To validate syntax, provide a rule set JSON string.</p> <p> <b>Learn more</b> </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/flexmatchguide/match-rulesets.html">Build a rule set</a> </p> </li> </ul>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(ValidateMatchmakingRuleSetOutputSchema) },
        },
      },
      '480': {
        description: 'InternalServiceException',
        content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
      },
      '481': {
        description: 'UnsupportedRegionException',
        content: { 'application/json': { schema: resolver(UnsupportedRegionExceptionSchema) } },
      },
      '482': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('GameLift.ValidateMatchmakingRuleSet'),
    }),
  ),
  validator('json', ValidateMatchmakingRuleSetInputSchema),
  (c) => { throw new Error('Not implemented') },
)
