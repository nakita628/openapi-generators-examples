import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  OrganizationAccessDeniedExceptionSchema,
  NoSuchOrganizationConformancePackExceptionSchema,
  InvalidLimitExceptionSchema,
  InvalidNextTokenExceptionSchema,
  DescribeOrganizationConformancePacksResponseSchema,
  DescribeOrganizationConformancePacksRequestSchema,
} from '../components'

export const xAmzTargetStarlingDoveServiceDescribeOrganizationConformancePacksHandler =
  new Hono().post(
    '/#X-Amz-Target=StarlingDoveService.DescribeOrganizationConformancePacks',
    describeRoute({
      operationId: 'DescribeOrganizationConformancePacks',
      description:
        "<p>Returns a list of organization conformance packs. </p> <note> <p>When you specify the limit and the next token, you receive a paginated response. </p> <p>Limit and next token are not applicable if you specify organization conformance packs names. They are only applicable, when you request all the organization conformance packs. </p> <p> <i>For accounts within an organzation</i> </p> <p>If you deploy an organizational rule or conformance pack in an organization administrator account, and then establish a delegated administrator and deploy an organizational rule or conformance pack in the delegated administrator account, you won't be able to see the organizational rule or conformance pack in the organization administrator account from the delegated administrator account or see the organizational rule or conformance pack in the delegated administrator account from organization administrator account. The <code>DescribeOrganizationConfigRules</code> and <code>DescribeOrganizationConformancePacks</code> APIs can only see and interact with the organization-related resource that were deployed from within the account calling those APIs.</p> </note>",
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(DescribeOrganizationConformancePacksResponseSchema),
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
          description: 'InvalidNextTokenException',
          content: { 'application/json': { schema: resolver(InvalidNextTokenExceptionSchema) } },
        },
        '482': {
          description: 'InvalidLimitException',
          content: { 'application/json': { schema: resolver(InvalidLimitExceptionSchema) } },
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
        'x-amz-target': v.literal('StarlingDoveService.DescribeOrganizationConformancePacks'),
      }),
    ),
    validator('json', DescribeOrganizationConformancePacksRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
