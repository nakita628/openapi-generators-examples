import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  WAFInternalErrorExceptionSchema,
  WAFInvalidParameterExceptionSchema,
  WAFNonexistentItemExceptionSchema,
  WAFUnavailableEntityExceptionSchema,
  WAFInvalidOperationExceptionSchema,
  GetWebACLForResourceResponseSchema,
  GetWebACLForResourceRequestSchema,
} from '../components'

export const xAmzTargetAwswaf20190729GetWebAclForResourceHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_20190729.GetWebACLForResource',
  describeRoute({
    operationId: 'GetWebACLForResource',
    description: 'Retrieves the <a>WebACL</a> for the specified resource. ',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(GetWebACLForResourceResponseSchema)),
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
        description: 'WAFUnavailableEntityException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(WAFUnavailableEntityExceptionSchema)),
          },
        },
      },
      '484': {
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
        'x-amz-target': Schema.Literal('AWSWAF_20190729.GetWebACLForResource'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(GetWebACLForResourceRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
