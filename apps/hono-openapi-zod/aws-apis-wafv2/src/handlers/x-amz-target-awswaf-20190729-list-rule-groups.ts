import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  WAFInternalErrorExceptionSchema,
  WAFInvalidParameterExceptionSchema,
  WAFInvalidOperationExceptionSchema,
  ListRuleGroupsResponseSchema,
  ListRuleGroupsRequestSchema,
} from '../components'

export const xAmzTargetAwswaf20190729ListRuleGroupsHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20190729.ListRuleGroups',
  describeRoute({
    operationId: 'ListRuleGroups',
    description:
      'Retrieves an array of <a>RuleGroupSummary</a> objects for the rule groups that you manage. ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListRuleGroupsResponseSchema) } },
      },
      '480': {
        description: 'WAFInternalErrorException',
        content: { 'application/json': { schema: resolver(WAFInternalErrorExceptionSchema) } },
      },
      '481': {
        description: 'WAFInvalidParameterException',
        content: { 'application/json': { schema: resolver(WAFInvalidParameterExceptionSchema) } },
      },
      '482': {
        description: 'WAFInvalidOperationException',
        content: { 'application/json': { schema: resolver(WAFInvalidOperationExceptionSchema) } },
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
      'x-amz-target': z.literal('AWSWAF_20190729.ListRuleGroups'),
    }),
  ),
  validator('json', ListRuleGroupsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
