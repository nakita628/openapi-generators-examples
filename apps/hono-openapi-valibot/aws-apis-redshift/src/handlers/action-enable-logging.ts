import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ClusterNotFoundFaultSchema,
  StringSchema,
  InvalidClusterStateFaultSchema,
  LoggingStatusSchema,
  BucketNotFoundFaultSchema,
  InsufficientS3BucketPolicyFaultSchema,
  InvalidS3KeyPrefixFaultSchema,
  InvalidS3BucketNameFaultSchema,
} from '../components'

export const actionEnableLoggingHandler = new Hono()
  .get(
    '/#Action=EnableLogging',
    describeRoute({
      operationId: 'GET_EnableLogging',
      description:
        'Starts logging information, such as queries and connection attempts, for the specified Amazon Redshift cluster.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(LoggingStatusSchema) } },
        },
        '480': {
          description: 'ClusterNotFoundFault',
          content: { 'text/xml': { schema: resolver(ClusterNotFoundFaultSchema) } },
        },
        '481': {
          description: 'BucketNotFoundFault',
          content: { 'text/xml': { schema: resolver(BucketNotFoundFaultSchema) } },
        },
        '482': {
          description: 'InsufficientS3BucketPolicyFault',
          content: { 'text/xml': { schema: resolver(InsufficientS3BucketPolicyFaultSchema) } },
        },
        '483': {
          description: 'InvalidS3KeyPrefixFault',
          content: { 'text/xml': { schema: resolver(InvalidS3KeyPrefixFaultSchema) } },
        },
        '484': {
          description: 'InvalidS3BucketNameFault',
          content: { 'text/xml': { schema: resolver(InvalidS3BucketNameFaultSchema) } },
        },
        '485': {
          description: 'InvalidClusterStateFault',
          content: { 'text/xml': { schema: resolver(InvalidClusterStateFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        ClusterIdentifier: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        BucketName: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        S3KeyPrefix: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        LogDestinationType: v.optional(v.picklist(['s3', 'cloudwatch'])),
        LogExports: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(StringSchema),
          ),
        ),
        Action: v.literal('EnableLogging'),
        Version: v.literal('2012-12-01'),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=EnableLogging',
    describeRoute({
      operationId: 'POST_EnableLogging',
      description:
        'Starts logging information, such as queries and connection attempts, for the specified Amazon Redshift cluster.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(LoggingStatusSchema) } },
        },
        '480': {
          description: 'ClusterNotFoundFault',
          content: { 'text/xml': { schema: resolver(ClusterNotFoundFaultSchema) } },
        },
        '481': {
          description: 'BucketNotFoundFault',
          content: { 'text/xml': { schema: resolver(BucketNotFoundFaultSchema) } },
        },
        '482': {
          description: 'InsufficientS3BucketPolicyFault',
          content: { 'text/xml': { schema: resolver(InsufficientS3BucketPolicyFaultSchema) } },
        },
        '483': {
          description: 'InvalidS3KeyPrefixFault',
          content: { 'text/xml': { schema: resolver(InvalidS3KeyPrefixFaultSchema) } },
        },
        '484': {
          description: 'InvalidS3BucketNameFault',
          content: { 'text/xml': { schema: resolver(InvalidS3BucketNameFaultSchema) } },
        },
        '485': {
          description: 'InvalidClusterStateFault',
          content: { 'text/xml': { schema: resolver(InvalidClusterStateFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({ Action: v.literal('EnableLogging'), Version: v.literal('2012-12-01') }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
