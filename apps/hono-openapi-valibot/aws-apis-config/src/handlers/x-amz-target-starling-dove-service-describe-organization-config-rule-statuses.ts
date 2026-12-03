import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  NoSuchOrganizationConfigRuleExceptionSchema,
  OrganizationAccessDeniedExceptionSchema,
  InvalidLimitExceptionSchema,
  InvalidNextTokenExceptionSchema,
  DescribeOrganizationConfigRuleStatusesResponseSchema,
  DescribeOrganizationConfigRuleStatusesRequestSchema,
} from '../components'

export const xAmzTargetStarlingDoveServiceDescribeOrganizationConfigRuleStatusesHandler =
  new Hono().post(
    '/#X-Amz-Target=StarlingDoveService.DescribeOrganizationConfigRuleStatuses',
    describeRoute({
      operationId: 'DescribeOrganizationConfigRuleStatuses',
      description:
        '<p>Provides organization Config rule deployment status for an organization.</p> <note> <p>The status is not considered successful until organization Config rule is successfully deployed in all the member accounts with an exception of excluded accounts.</p> <p>When you specify the limit and the next token, you receive a paginated response. Limit and next token are not applicable if you specify organization Config rule names. It is only applicable, when you request all the organization Config rules.</p> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(DescribeOrganizationConfigRuleStatusesResponseSchema),
            },
          },
        },
        '480': {
          description: 'NoSuchOrganizationConfigRuleException',
          content: {
            'application/json': { schema: resolver(NoSuchOrganizationConfigRuleExceptionSchema) },
          },
        },
        '481': {
          description: 'InvalidLimitException',
          content: { 'application/json': { schema: resolver(InvalidLimitExceptionSchema) } },
        },
        '482': {
          description: 'InvalidNextTokenException',
          content: { 'application/json': { schema: resolver(InvalidNextTokenExceptionSchema) } },
        },
        '483': {
          description: 'OrganizationAccessDeniedException',
          content: {
            'application/json': { schema: resolver(OrganizationAccessDeniedExceptionSchema) },
          },
        },
      },
    }),
    validator('query', v.partial(v.object({ Limit: v.string(), NextToken: v.string() }))),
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
        'x-amz-target': v.literal('StarlingDoveService.DescribeOrganizationConfigRuleStatuses'),
      }),
    ),
    validator('json', DescribeOrganizationConfigRuleStatusesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
