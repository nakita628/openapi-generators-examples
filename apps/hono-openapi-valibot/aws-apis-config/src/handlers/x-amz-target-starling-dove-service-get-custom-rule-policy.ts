import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  NoSuchConfigRuleExceptionSchema,
  GetCustomRulePolicyResponseSchema,
  GetCustomRulePolicyRequestSchema,
} from '../components'

export const xAmzTargetStarlingDoveServiceGetCustomRulePolicyHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.GetCustomRulePolicy',
  describeRoute({
    operationId: 'GetCustomRulePolicy',
    description:
      'Returns the policy definition containing the logic for your Config Custom Policy rule.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetCustomRulePolicyResponseSchema) } },
      },
      '480': {
        description: 'NoSuchConfigRuleException',
        content: { 'application/json': { schema: resolver(NoSuchConfigRuleExceptionSchema) } },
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
      'x-amz-target': v.literal('StarlingDoveService.GetCustomRulePolicy'),
    }),
  ),
  validator('json', GetCustomRulePolicyRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
