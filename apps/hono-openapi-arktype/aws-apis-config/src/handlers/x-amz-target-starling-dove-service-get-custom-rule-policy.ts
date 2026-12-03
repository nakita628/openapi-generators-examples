import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'StarlingDoveService.GetCustomRulePolicy'",
    }),
  ),
  validator('json', GetCustomRulePolicyRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
