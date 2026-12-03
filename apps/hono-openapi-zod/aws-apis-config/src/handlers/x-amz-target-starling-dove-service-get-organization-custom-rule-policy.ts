import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('StarlingDoveService.GetOrganizationCustomRulePolicy'),
    }),
  ),
  validator('json', GetOrganizationCustomRulePolicyRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
