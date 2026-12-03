import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  NoSuchOrganizationConfigRuleExceptionSchema,
  OrganizationAccessDeniedExceptionSchema,
  InvalidLimitExceptionSchema,
  InvalidNextTokenExceptionSchema,
  GetOrganizationConfigRuleDetailedStatusResponseSchema,
  GetOrganizationConfigRuleDetailedStatusRequestSchema,
} from '../components'

export const xAmzTargetStarlingDoveServiceGetOrganizationConfigRuleDetailedStatusHandler =
  new Hono().post(
    '/#X-Amz-Target=StarlingDoveService.GetOrganizationConfigRuleDetailedStatus',
    describeRoute({
      operationId: 'GetOrganizationConfigRuleDetailedStatus',
      description:
        'Returns detailed status for each member account within an organization for a given organization Config rule.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(GetOrganizationConfigRuleDetailedStatusResponseSchema),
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
    validator('query', type({ 'Limit?': 'string', 'NextToken?': 'string' })),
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
        'x-amz-target': "'StarlingDoveService.GetOrganizationConfigRuleDetailedStatus'",
      }),
    ),
    validator('json', GetOrganizationConfigRuleDetailedStatusRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
