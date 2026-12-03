import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  OrganizationAccessDeniedExceptionSchema,
  NoSuchOrganizationConformancePackExceptionSchema,
  InvalidLimitExceptionSchema,
  InvalidNextTokenExceptionSchema,
  DescribeOrganizationConformancePackStatusesResponseSchema,
  DescribeOrganizationConformancePackStatusesRequestSchema,
} from '../components'

export const xAmzTargetStarlingDoveServiceDescribeOrganizationConformancePackStatusesHandler =
  new Hono().post(
    '/#X-Amz-Target=StarlingDoveService.DescribeOrganizationConformancePackStatuses',
    describeRoute({
      operationId: 'DescribeOrganizationConformancePackStatuses',
      description:
        '<p>Provides organization conformance pack deployment status for an organization. </p> <note> <p>The status is not considered successful until organization conformance pack is successfully deployed in all the member accounts with an exception of excluded accounts.</p> <p>When you specify the limit and the next token, you receive a paginated response. Limit and next token are not applicable if you specify organization conformance pack names. They are only applicable, when you request all the organization conformance packs.</p> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(DescribeOrganizationConformancePackStatusesResponseSchema),
            },
          },
        },
        '480': {
          description: 'NoSuchOrganizationConformancePackException',
          content: {
            'application/json': {
              schema: resolver(NoSuchOrganizationConformancePackExceptionSchema),
            },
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
        'x-amz-target': "'StarlingDoveService.DescribeOrganizationConformancePackStatuses'",
      }),
    ),
    validator('json', DescribeOrganizationConformancePackStatusesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
