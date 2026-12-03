import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  NoSuchOrganizationConfigRuleExceptionSchema,
  OrganizationAccessDeniedExceptionSchema,
  GetOrganizationCustomRulePolicyResponseSchema,
  GetOrganizationCustomRulePolicyRequestSchema,
} from '../components'

export const xAmzTargetStarlingDoveServiceGetOrganizationCustomRulePolicyHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.GetOrganizationCustomRulePolicy',
  describeRoute({
    operationId: 'GetOrganizationCustomRulePolicy',
    description:
      'Returns the policy definition containing the logic for your organization Config Custom Policy rule.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(GetOrganizationCustomRulePolicyResponseSchema) },
        },
      },
      '480': {
        description: 'NoSuchOrganizationConfigRuleException',
        content: {
          'application/json': { schema: resolver(NoSuchOrganizationConfigRuleExceptionSchema) },
        },
      },
      '481': {
        description: 'OrganizationAccessDeniedException',
        content: {
          'application/json': { schema: resolver(OrganizationAccessDeniedExceptionSchema) },
        },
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
      'x-amz-target': v.literal('StarlingDoveService.GetOrganizationCustomRulePolicy'),
    }),
  ),
  validator('json', GetOrganizationCustomRulePolicyRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
