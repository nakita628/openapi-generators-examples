import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ResourceNotFoundExceptionSchema,
  InvalidParameterExceptionSchema,
  TooManyRequestsExceptionSchema,
  NotAuthorizedExceptionSchema,
  InternalErrorExceptionSchema,
  CodeDeliveryFailureExceptionSchema,
  UserPoolAddOnNotEnabledExceptionSchema,
  InvalidEmailRoleAccessPolicyExceptionSchema,
  SetRiskConfigurationResponseSchema,
  SetRiskConfigurationRequestSchema,
} from '../components'

export const xAmzTargetAwsCognitoIdentityProviderServiceSetRiskConfigurationHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.SetRiskConfiguration',
    describeRoute({
      operationId: 'SetRiskConfiguration',
      description:
        '<p>Configures actions on detected risks. To delete the risk configuration for <code>UserPoolId</code> or <code>ClientId</code>, pass null values for all four configuration types.</p> <p>To activate Amazon Cognito advanced security features, update the user pool to include the <code>UserPoolAddOns</code> key<code>AdvancedSecurityMode</code>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SetRiskConfigurationResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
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
          description: 'TooManyRequestsException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TooManyRequestsExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'NotAuthorizedException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(NotAuthorizedExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'UserPoolAddOnNotEnabledException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UserPoolAddOnNotEnabledExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'CodeDeliveryFailureException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CodeDeliveryFailureExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'InvalidEmailRoleAccessPolicyException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(InvalidEmailRoleAccessPolicyExceptionSchema),
              ),
            },
          },
        },
        '487': {
          description: 'InternalErrorException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalErrorExceptionSchema)),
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
          'x-amz-target': Schema.Literal('AWSCognitoIdentityProviderService.SetRiskConfiguration'),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SetRiskConfigurationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
