import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ResourceNotFoundExceptionSchema,
  InvalidParameterExceptionSchema,
  InternalErrorExceptionSchema,
  GetSigningCertificateResponseSchema,
  GetSigningCertificateRequestSchema,
} from '../components'

export const xAmzTargetAwsCognitoIdentityProviderServiceGetSigningCertificateHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSCognitoIdentityProviderService.GetSigningCertificate',
    describeRoute({
      operationId: 'GetSigningCertificate',
      description:
        "<p>This method takes a user pool ID, and returns the signing certificate. The issued certificate is valid for 10 years from the date of issue.</p> <p>Amazon Cognito issues and assigns a new signing certificate annually. This process returns a new value in the response to <code>GetSigningCertificate</code>, but doesn't invalidate the original certificate.</p>",
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(GetSigningCertificateResponseSchema) },
          },
        },
        '480': {
          description: 'InternalErrorException',
          content: { 'application/json': { schema: resolver(InternalErrorExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterException',
          content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
      },
    }),
    validator(
      'header',
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-target': v.literal('AWSCognitoIdentityProviderService.GetSigningCertificate'),
      }),
    ),
    validator('json', GetSigningCertificateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
