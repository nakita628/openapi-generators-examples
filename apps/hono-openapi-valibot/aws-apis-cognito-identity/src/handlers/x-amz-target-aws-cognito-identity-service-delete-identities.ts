import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidParameterExceptionSchema,
  TooManyRequestsExceptionSchema,
  InternalErrorExceptionSchema,
  DeleteIdentitiesResponseSchema,
  DeleteIdentitiesInputSchema,
} from '../components'

export const xAmzTargetAwsCognitoIdentityServiceDeleteIdentitiesHandler = new Hono().post(
  '/#X-Amz-Target=AWSCognitoIdentityService.DeleteIdentities',
  describeRoute({
    operationId: 'DeleteIdentities',
    description:
      '<p>Deletes identities from an identity pool. You can specify a list of 1-60 identities that you want to delete.</p> <p>You must use AWS Developer credentials to call this API.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeleteIdentitiesResponseSchema) } },
      },
      '480': {
        description: 'InvalidParameterException',
        content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
      },
      '481': {
        description: 'TooManyRequestsException',
        content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
      },
      '482': {
        description: 'InternalErrorException',
        content: { 'application/json': { schema: resolver(InternalErrorExceptionSchema) } },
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
      'x-amz-target': v.literal('AWSCognitoIdentityService.DeleteIdentities'),
    }),
  ),
  validator('json', DeleteIdentitiesInputSchema),
  (c) => { throw new Error('Not implemented') },
)
