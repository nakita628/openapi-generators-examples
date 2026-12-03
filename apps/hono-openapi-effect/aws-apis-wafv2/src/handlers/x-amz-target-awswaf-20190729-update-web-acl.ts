import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
  WAFConfigurationWarningExceptionSchema,
  UpdateWebACLResponseSchema,
  UpdateWebACLRequestSchema,
} from '../components'

export const xAmzTargetAwswaf20190729UpdateWebAclHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20190729.UpdateWebACL',
  describeRoute({
    operationId: 'UpdateWebACL',
    description:
      '<p>Updates the specified <a>WebACL</a>. While updating a web ACL, WAF provides continuous coverage to the resources that you have associated with the web ACL. </p> <note> <p>This operation completely replaces the mutable specifications that you already have for the web ACL with the ones that you provide to this call. </p> <p>To modify a web ACL, do the following: </p> <ol> <li> <p>Retrieve it by calling <a>GetWebACL</a> </p> </li> <li> <p>Update its settings as needed</p> </li> <li> <p>Provide the complete web ACL specification to this call</p> </li> </ol> </note> <p>When you make changes to web ACLs or web ACL components, like rules and rule groups, WAF propagates the changes everywhere that the web ACL and its components are stored and used. Your changes are applied within seconds, but there might be a brief period of inconsistency when the changes have arrived in some places and not in others. So, for example, if you change a rule action setting, the action might be the old action in one area and the new action in another area. Or if you add an IP address to an IP set used in a blocking rule, the new address might briefly be blocked in one area while still allowed in another. This temporary inconsistency can occur when you first associate a web ACL with an Amazon Web Services resource and when you change a web ACL that is already associated with a resource. Generally, any inconsistencies of this type last only a few seconds.</p> <p> A web ACL defines a collection of rules to use to inspect and control web requests. Each rule has an action defined (allow, block, or count) for requests that match the statement of the rule. In the web ACL, you assign a default action to take (allow, block) for any request that does not match any of the rules. The rules in a web ACL can be a combination of the types <a>Rule</a>, <a>RuleGroup</a>, and managed rule group. You can associate a web ACL with one or more Amazon Web Services resources to protect. The resources can be an Amazon CloudFront distribution, an Amazon API Gateway REST API, an Application Load Balancer, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(UpdateWebACLResponseSchema)),
          },
        },
      },
      '480': {
        description: 'WAFInternalErrorException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(WAFInternalErrorExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'WAFInvalidParameterException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(WAFInvalidParameterExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'WAFNonexistentItemException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(WAFNonexistentItemExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'WAFDuplicateItemException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(WAFDuplicateItemExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'WAFOptimisticLockException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(WAFOptimisticLockExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'WAFLimitsExceededException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(WAFLimitsExceededExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'WAFInvalidResourceException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(WAFInvalidResourceExceptionSchema)),
          },
        },
      },
      '487': {
        description: 'WAFUnavailableEntityException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(WAFUnavailableEntityExceptionSchema)),
          },
        },
      },
      '488': {
        description: 'WAFSubscriptionNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(WAFSubscriptionNotFoundExceptionSchema)),
          },
        },
      },
      '489': {
        description: 'WAFInvalidOperationException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(WAFInvalidOperationExceptionSchema)),
          },
        },
      },
      '490': {
        description: 'WAFExpiredManagedRuleGroupVersionException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(WAFExpiredManagedRuleGroupVersionExceptionSchema),
            ),
          },
        },
      },
      '491': {
        description: 'WAFConfigurationWarningException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(WAFConfigurationWarningExceptionSchema)),
          },
        },
      },
    },
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-amz-content-sha256': Schema.optionalKey(Schema.String),
        'x-amz-date': Schema.optionalKey(Schema.String),
        'x-amz-algorithm': Schema.optionalKey(Schema.String),
        'x-amz-credential': Schema.optionalKey(Schema.String),
        'x-amz-security-token': Schema.optionalKey(Schema.String),
        'x-amz-signature': Schema.optionalKey(Schema.String),
        'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        'x-amz-target': Schema.Literal('AWSWAF_20190729.UpdateWebACL'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(UpdateWebACLRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
