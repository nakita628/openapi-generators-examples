import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
          content: { 'application/json': { schema: resolver(SetRiskConfigurationResponseSchema) } },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterException',
          content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '482': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '483': {
          description: 'NotAuthorizedException',
          content: { 'application/json': { schema: resolver(NotAuthorizedExceptionSchema) } },
        },
        '484': {
          description: 'UserPoolAddOnNotEnabledException',
          content: {
            'application/json': { schema: resolver(UserPoolAddOnNotEnabledExceptionSchema) },
          },
        },
        '485': {
          description: 'CodeDeliveryFailureException',
          content: { 'application/json': { schema: resolver(CodeDeliveryFailureExceptionSchema) } },
        },
        '486': {
          description: 'InvalidEmailRoleAccessPolicyException',
          content: {
            'application/json': { schema: resolver(InvalidEmailRoleAccessPolicyExceptionSchema) },
          },
        },
        '487': {
          description: 'InternalErrorException',
          content: { 'application/json': { schema: resolver(InternalErrorExceptionSchema) } },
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
        'x-amz-target': z.literal('AWSCognitoIdentityProviderService.SetRiskConfiguration'),
      }),
    ),
    validator('json', SetRiskConfigurationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
