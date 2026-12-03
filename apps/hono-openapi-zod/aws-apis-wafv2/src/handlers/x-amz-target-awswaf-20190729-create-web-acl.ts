import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  WAFInternalErrorExceptionSchema,
  WAFInvalidParameterExceptionSchema,
  WAFNonexistentItemExceptionSchema,
  WAFUnavailableEntityExceptionSchema,
  WAFInvalidOperationExceptionSchema,
  WAFLimitsExceededExceptionSchema,
  WAFInvalidResourceExceptionSchema,
  WAFSubscriptionNotFoundExceptionSchema,
  WAFExpiredManagedRuleGroupVersionExceptionSchema,
  WAFDuplicateItemExceptionSchema,
  WAFOptimisticLockExceptionSchema,
  WAFTagOperationExceptionSchema,
  WAFTagOperationInternalErrorExceptionSchema,
  CreateWebACLResponseSchema,
  CreateWebACLRequestSchema,
  WAFConfigurationWarningExceptionSchema,
} from '../components'

export const xAmzTargetAwswaf20190729CreateWebAclHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20190729.CreateWebACL',
  describeRoute({
    operationId: 'CreateWebACL',
    description:
      '<p>Creates a <a>WebACL</a> per the specifications provided.</p> <p> A web ACL defines a collection of rules to use to inspect and control web requests. Each rule has an action defined (allow, block, or count) for requests that match the statement of the rule. In the web ACL, you assign a default action to take (allow, block) for any request that does not match any of the rules. The rules in a web ACL can be a combination of the types <a>Rule</a>, <a>RuleGroup</a>, and managed rule group. You can associate a web ACL with one or more Amazon Web Services resources to protect. The resources can be an Amazon CloudFront distribution, an Amazon API Gateway REST API, an Application Load Balancer, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateWebACLResponseSchema) } },
      },
      '480': {
        description: 'WAFInternalErrorException',
        content: { 'application/json': { schema: resolver(WAFInternalErrorExceptionSchema) } },
      },
      '481': {
        description: 'WAFInvalidParameterException',
        content: { 'application/json': { schema: resolver(WAFInvalidParameterExceptionSchema) } },
      },
      '482': {
        description: 'WAFDuplicateItemException',
        content: { 'application/json': { schema: resolver(WAFDuplicateItemExceptionSchema) } },
      },
      '483': {
        description: 'WAFOptimisticLockException',
        content: { 'application/json': { schema: resolver(WAFOptimisticLockExceptionSchema) } },
      },
      '484': {
        description: 'WAFLimitsExceededException',
        content: { 'application/json': { schema: resolver(WAFLimitsExceededExceptionSchema) } },
      },
      '485': {
        description: 'WAFInvalidResourceException',
        content: { 'application/json': { schema: resolver(WAFInvalidResourceExceptionSchema) } },
      },
      '486': {
        description: 'WAFUnavailableEntityException',
        content: { 'application/json': { schema: resolver(WAFUnavailableEntityExceptionSchema) } },
      },
      '487': {
        description: 'WAFNonexistentItemException',
        content: { 'application/json': { schema: resolver(WAFNonexistentItemExceptionSchema) } },
      },
      '488': {
        description: 'WAFTagOperationException',
        content: { 'application/json': { schema: resolver(WAFTagOperationExceptionSchema) } },
      },
      '489': {
        description: 'WAFTagOperationInternalErrorException',
        content: {
          'application/json': { schema: resolver(WAFTagOperationInternalErrorExceptionSchema) },
        },
      },
      '490': {
        description: 'WAFSubscriptionNotFoundException',
        content: {
          'application/json': { schema: resolver(WAFSubscriptionNotFoundExceptionSchema) },
        },
      },
      '491': {
        description: 'WAFInvalidOperationException',
        content: { 'application/json': { schema: resolver(WAFInvalidOperationExceptionSchema) } },
      },
      '492': {
        description: 'WAFConfigurationWarningException',
        content: {
          'application/json': { schema: resolver(WAFConfigurationWarningExceptionSchema) },
        },
      },
      '493': {
        description: 'WAFExpiredManagedRuleGroupVersionException',
        content: {
          'application/json': {
            schema: resolver(WAFExpiredManagedRuleGroupVersionExceptionSchema),
          },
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
      'x-amz-target': z.literal('AWSWAF_20190729.CreateWebACL'),
    }),
  ),
  validator('json', CreateWebACLRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
