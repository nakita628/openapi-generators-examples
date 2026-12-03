import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const xAmzTargetAwswaf20190729CreateWebAclHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20190729.CreateWebACL',
  describeRoute({
    operationId: 'CreateWebACL',
    description:
      '<p>Creates a <a>WebACL</a> per the specifications provided.</p> <p> A web ACL defines a collection of rules to use to inspect and control web requests. Each rule has an action defined (allow, block, or count) for requests that match the statement of the rule. In the web ACL, you assign a default action to take (allow, block) for any request that does not match any of the rules. The rules in a web ACL can be a combination of the types <a>Rule</a>, <a>RuleGroup</a>, and managed rule group. You can associate a web ACL with one or more Amazon Web Services resources to protect. The resources can be an Amazon CloudFront distribution, an Amazon API Gateway REST API, an Application Load Balancer, an AppSync GraphQL API, an Amazon Cognito user pool, or an App Runner service. </p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(CreateWebACLResponseSchema)) },
        },
      },
      '480': {
        description: 'WAFInternalErrorException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(WAFInternalErrorExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'WAFInvalidParameterException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(WAFInvalidParameterExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'WAFDuplicateItemException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(WAFDuplicateItemExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'WAFOptimisticLockException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(WAFOptimisticLockExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'WAFLimitsExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(WAFLimitsExceededExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'WAFInvalidResourceException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(WAFInvalidResourceExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'WAFUnavailableEntityException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(WAFUnavailableEntityExceptionSchema)),
          },
        },
      },
      '487': {
        description: 'WAFNonexistentItemException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(WAFNonexistentItemExceptionSchema)),
          },
        },
      },
      '488': {
        description: 'WAFTagOperationException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(WAFTagOperationExceptionSchema)),
          },
        },
      },
      '489': {
        description: 'WAFTagOperationInternalErrorException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(WAFTagOperationInternalErrorExceptionSchema)),
          },
        },
      },
      '490': {
        description: 'WAFSubscriptionNotFoundException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(WAFSubscriptionNotFoundExceptionSchema)),
          },
        },
      },
      '491': {
        description: 'WAFInvalidOperationException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(WAFInvalidOperationExceptionSchema)),
          },
        },
      },
      '492': {
        description: 'WAFConfigurationWarningException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(WAFConfigurationWarningExceptionSchema)),
          },
        },
      },
      '493': {
        description: 'WAFExpiredManagedRuleGroupVersionException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(WAFExpiredManagedRuleGroupVersionExceptionSchema)),
          },
        },
      },
    },
  }),
  validator(
    'header',
    toStandardSchemaV1(
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
        'x-amz-target': Type.Literal('AWSWAF_20190729.CreateWebACL'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(CreateWebACLRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
