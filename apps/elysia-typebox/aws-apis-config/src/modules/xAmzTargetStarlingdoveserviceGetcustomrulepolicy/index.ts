import { Elysia } from 'elysia'
import {
  ConfigRuleNameSchema,
  GetCustomRulePolicyRequestSchema,
  GetCustomRulePolicyResponseSchema,
  NoSuchConfigRuleExceptionSchema,
  PolicyTextSchema,
} from '../../components/schemas'
import { XAmzTargetStarlingdoveserviceGetcustomrulepolicyModel } from './model'

export const xAmzTargetStarlingdoveserviceGetcustomrulepolicy = new Elysia()
  .model({
    ConfigRuleName: ConfigRuleNameSchema,
    GetCustomRulePolicyRequest: GetCustomRulePolicyRequestSchema,
    GetCustomRulePolicyResponse: GetCustomRulePolicyResponseSchema,
    NoSuchConfigRuleException: NoSuchConfigRuleExceptionSchema,
    PolicyText: PolicyTextSchema,
  })
  .post('/#X-Amz-Target=StarlingDoveService.GetCustomRulePolicy', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetStarlingdoveserviceGetcustomrulepolicyModel.GetCustomRulePolicyHeaders,
    body: 'GetCustomRulePolicyRequest',
    response: { 200: 'GetCustomRulePolicyResponse', 480: 'NoSuchConfigRuleException' },
    detail: {
      tags: [],
      description:
        'Returns the policy definition containing the logic for your Config Custom Policy rule.',
      operationId: 'GetCustomRulePolicy',
    },
  })
