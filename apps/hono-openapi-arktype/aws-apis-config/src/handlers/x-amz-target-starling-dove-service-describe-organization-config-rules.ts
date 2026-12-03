import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  NoSuchOrganizationConfigRuleExceptionSchema,
  OrganizationAccessDeniedExceptionSchema,
  InvalidLimitExceptionSchema,
  InvalidNextTokenExceptionSchema,
  DescribeOrganizationConfigRulesResponseSchema,
  DescribeOrganizationConfigRulesRequestSchema,
} from '../components'

export const xAmzTargetStarlingDoveServiceDescribeOrganizationConfigRulesHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.DescribeOrganizationConfigRules',
  describeRoute({
    operationId: 'DescribeOrganizationConfigRules',
    description:
      "<p>Returns a list of organization Config rules. </p> <note> <p>When you specify the limit and the next token, you receive a paginated response.</p> <p>Limit and next token are not applicable if you specify organization Config rule names. It is only applicable, when you request all the organization Config rules.</p> <p> <i>For accounts within an organzation</i> </p> <p>If you deploy an organizational rule or conformance pack in an organization administrator account, and then establish a delegated administrator and deploy an organizational rule or conformance pack in the delegated administrator account, you won't be able to see the organizational rule or conformance pack in the organization administrator account from the delegated administrator account or see the organizational rule or conformance pack in the delegated administrator account from organization administrator account. The <code>DescribeOrganizationConfigRules</code> and <code>DescribeOrganizationConformancePacks</code> APIs can only see and interact with the organization-related resource that were deployed from within the account calling those APIs.</p> </note>",
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DescribeOrganizationConfigRulesResponseSchema) },
        },
      },
      '480': {
        description: 'NoSuchOrganizationConfigRuleException',
        content: {
          'application/json': { schema: resolver(NoSuchOrganizationConfigRuleExceptionSchema) },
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
      'x-amz-target': "'StarlingDoveService.DescribeOrganizationConfigRules'",
    }),
  ),
  validator('json', DescribeOrganizationConfigRulesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
