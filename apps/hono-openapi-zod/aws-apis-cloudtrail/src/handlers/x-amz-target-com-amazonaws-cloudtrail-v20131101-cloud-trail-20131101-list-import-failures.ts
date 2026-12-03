import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    validator(
      'query',
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    ),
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
        'x-amz-target': z.literal(
          'com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.ListImportFailures',
        ),
      }),
    ),
    validator('json', ListImportFailuresRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
