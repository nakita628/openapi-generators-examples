import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        ClusterIdentifier: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'BucketName?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'S3KeyPrefix?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'LogDestinationType?': "'s3' | 'cloudwatch'",
        'LogExports?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(StringSchema).array(),
        ),
        Action: "'EnableLogging'",
        Version: "'2012-12-01'",
      }),
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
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
    validator('query', type({ Action: "'EnableLogging'", Version: "'2012-12-01'" })),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
