import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  AccessDeniedExceptionSchema,
  InternalServiceErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  UnknownResourceExceptionSchema,
  InvalidPolicyDocumentSchema,
  PutResolverRulePolicyResponseSchema,
  PutResolverRulePolicyRequestSchema,
} from '../components'

export const xAmzTargetRoute53ResolverPutResolverRulePolicyHandler = new Hono().post(
  '/#X-Amz-Target=Route53Resolver.PutResolverRulePolicy',
  describeRoute({
    operationId: 'PutResolverRulePolicy',
    description:
      'Specifies an Amazon Web Services rule that you want to share with another account, the account that you want to share the rule with, and the operations that you want the account to be able to perform on the rule.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(PutResolverRulePolicyResponseSchema)),
          },
        },
      },
      '480': {
        description: 'InvalidPolicyDocument',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidPolicyDocumentSchema)),
          },
        },
      },
      '481': {
        description: 'InvalidParameterException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidParameterExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'UnknownResourceException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(UnknownResourceExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'InternalServiceErrorException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InternalServiceErrorExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'AccessDeniedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(AccessDeniedExceptionSchema)),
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
        'x-amz-target': Schema.Literal('Route53Resolver.PutResolverRulePolicy'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(PutResolverRulePolicyRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
