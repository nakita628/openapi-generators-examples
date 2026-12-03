import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  WAFInternalErrorExceptionSchema,
  WAFInvalidParameterExceptionSchema,
  WAFNonexistentItemExceptionSchema,
  WAFInvalidOperationExceptionSchema,
  ListResourcesForWebACLResponseSchema,
  ListResourcesForWebACLRequestSchema,
} from '../components'

export const xAmzTargetAwswaf20190729ListResourcesForWebAclHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20190729.ListResourcesForWebACL',
  describeRoute({
    operationId: 'ListResourcesForWebACL',
    description:
      'Retrieves an array of the Amazon Resource Names (ARNs) for the regional resources that are associated with the specified web ACL. If you want the list of Amazon CloudFront resources, use the CloudFront call <code>ListDistributionsByWebACLId</code>. ',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ListResourcesForWebACLResponseSchema)),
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
        description: 'WAFNonexistentItemException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(WAFNonexistentItemExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'WAFInvalidParameterException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(WAFInvalidParameterExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'WAFInvalidOperationException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(WAFInvalidOperationExceptionSchema)),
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
        'x-amz-target': Schema.Literal('AWSWAF_20190729.ListResourcesForWebACL'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(ListResourcesForWebACLRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
