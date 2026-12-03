import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ConcurrentModificationExceptionSchema,
  PutSkillAuthorizationResponseSchema,
  PutSkillAuthorizationRequestSchema,
  UnauthorizedExceptionSchema,
} from '../components'

export const xAmzTargetAlexaForBusinessPutSkillAuthorizationHandler = new Hono().post(
  '/#X-Amz-Target=AlexaForBusiness.PutSkillAuthorization',
  describeRoute({
    operationId: 'PutSkillAuthorization',
    description:
      "Links a user's account to a third-party skill provider. If this API operation is called by an assumed IAM role, the skill being linked must be a private skill. Also, the skill must be owned by the AWS account that assumed the IAM role.",
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(PutSkillAuthorizationResponseSchema)),
          },
        },
      },
      '480': {
        description: 'UnauthorizedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(UnauthorizedExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'ConcurrentModificationException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ConcurrentModificationExceptionSchema)),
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
        'x-amz-target': Schema.Literal('AlexaForBusiness.PutSkillAuthorization'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(PutSkillAuthorizationRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
