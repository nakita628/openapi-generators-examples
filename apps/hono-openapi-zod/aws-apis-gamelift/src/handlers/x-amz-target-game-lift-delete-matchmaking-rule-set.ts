import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidRequestExceptionSchema,
  NotFoundExceptionSchema,
  InternalServiceExceptionSchema,
  UnsupportedRegionExceptionSchema,
  TaggingFailedExceptionSchema,
  DeleteMatchmakingRuleSetOutputSchema,
  DeleteMatchmakingRuleSetInputSchema,
} from '../components'

export const xAmzTargetGameLiftDeleteMatchmakingRuleSetHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.DeleteMatchmakingRuleSet',
  describeRoute({
    operationId: 'DeleteMatchmakingRuleSet',
    description:
      '<p>Deletes an existing matchmaking rule set. To delete the rule set, provide the rule set name. Rule sets cannot be deleted if they are currently being used by a matchmaking configuration. </p> <p> <b>Learn more</b> </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/flexmatchguide/match-rulesets.html">Build a rule set</a> </p> </li> </ul>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeleteMatchmakingRuleSetOutputSchema) } },
      },
      '480': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
      '481': {
        description: 'InternalServiceException',
        content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
      },
      '482': {
        description: 'UnsupportedRegionException',
        content: { 'application/json': { schema: resolver(UnsupportedRegionExceptionSchema) } },
      },
      '483': {
        description: 'NotFoundException',
        content: { 'application/json': { schema: resolver(NotFoundExceptionSchema) } },
      },
      '484': {
        description: 'TaggingFailedException',
        content: { 'application/json': { schema: resolver(TaggingFailedExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('GameLift.DeleteMatchmakingRuleSet'),
    }),
  ),
  validator('json', DeleteMatchmakingRuleSetInputSchema),
  (c) => { throw new Error('Not implemented') },
)
