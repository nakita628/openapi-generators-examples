import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  UnsupportedOperationExceptionSchema,
  OperationNotPermittedExceptionSchema,
  InvalidNextTokenExceptionSchema,
  ListImportFailuresResponseSchema,
  ListImportFailuresRequestSchema,
} from '../components'

export const xAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101ListImportFailuresHandler =
  new Hono().post(
    '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.ListImportFailures',
    describeRoute({
      operationId: 'ListImportFailures',
      description: ' Returns a list of failures for the specified import. ',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListImportFailuresResponseSchema) } },
        },
        '480': {
          description: 'InvalidNextTokenException',
          content: { 'application/json': { schema: resolver(InvalidNextTokenExceptionSchema) } },
        },
        '481': {
          description: 'OperationNotPermittedException',
          content: {
            'application/json': { schema: resolver(OperationNotPermittedExceptionSchema) },
          },
        },
        '482': {
          description: 'UnsupportedOperationException',
          content: {
            'application/json': { schema: resolver(UnsupportedOperationExceptionSchema) },
          },
        },
      },
    }),
    validator('query', v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() }))),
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
          'com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.ListImportFailures',
        ),
      }),
    ),
    validator('json', ListImportFailuresRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
