import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    validator(
      'query',
      z.object({ Limit: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    ),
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
        'x-amz-target': z.literal('StarlingDoveService.GetOrganizationConfigRuleDetailedStatus'),
      }),
    ),
    validator('json', GetOrganizationConfigRuleDetailedStatusRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
