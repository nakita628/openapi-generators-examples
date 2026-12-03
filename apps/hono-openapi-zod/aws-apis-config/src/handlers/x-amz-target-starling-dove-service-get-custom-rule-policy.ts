import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('StarlingDoveService.GetCustomRulePolicy'),
    }),
  ),
  validator('json', GetCustomRulePolicyRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
