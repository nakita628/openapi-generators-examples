import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  UnsupportedOperationExceptionSchema,
  OperationNotPermittedExceptionSchema,
  ListPublicKeysResponseSchema,
  ListPublicKeysRequestSchema,
  InvalidTimeRangeExceptionSchema,
  InvalidTokenExceptionSchema,
} from '../components'

export const xAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101ListPublicKeysHandler =
  new Hono().post(
    '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.ListPublicKeys',
    describeRoute({
      operationId: 'ListPublicKeys',
      description:
        '<p>Returns all public keys whose private keys were used to sign the digest files within the specified time range. The public key is needed to validate digest files that were signed with its corresponding private key.</p> <note> <p>CloudTrail uses different private and public key pairs per region. Each digest file is signed with a private key unique to its region. When you validate a digest file from a specific region, you must look in the same region for its corresponding public key.</p> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListPublicKeysResponseSchema) } },
        },
        '480': {
          description: 'InvalidTimeRangeException',
          content: { 'application/json': { schema: resolver(InvalidTimeRangeExceptionSchema) } },
        },
        '481': {
          description: 'UnsupportedOperationException',
          content: {
            'application/json': { schema: resolver(UnsupportedOperationExceptionSchema) },
          },
        },
        '482': {
          description: 'OperationNotPermittedException',
          content: {
            'application/json': { schema: resolver(OperationNotPermittedExceptionSchema) },
          },
        },
        '483': {
          description: 'InvalidTokenException',
          content: { 'application/json': { schema: resolver(InvalidTokenExceptionSchema) } },
        },
      },
    }),
    validator('query', v.partial(v.object({ NextToken: v.string() }))),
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
        'x-amz-target': v.literal(
          'com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.ListPublicKeys',
        ),
      }),
    ),
    validator('json', ListPublicKeysRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
