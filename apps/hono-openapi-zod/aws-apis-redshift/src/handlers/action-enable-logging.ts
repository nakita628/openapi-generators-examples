import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        ClusterIdentifier: z.string().max(2147483647),
        BucketName: z.string().max(2147483647).exactOptional(),
        S3KeyPrefix: z.string().max(2147483647).exactOptional(),
        LogDestinationType: z.enum(['s3', 'cloudwatch']).exactOptional(),
        LogExports: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(StringSchema),
          )
          .exactOptional(),
        Action: z.literal('EnableLogging'),
        Version: z.literal('2012-12-01'),
      }),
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
      }),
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
      z.object({ Action: z.literal('EnableLogging'), Version: z.literal('2012-12-01') }),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
