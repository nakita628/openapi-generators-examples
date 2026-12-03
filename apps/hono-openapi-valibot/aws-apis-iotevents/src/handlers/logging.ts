import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidRequestExceptionSchema,
  ResourceInUseExceptionSchema,
  ThrottlingExceptionSchema,
  InternalFailureExceptionSchema,
  ServiceUnavailableExceptionSchema,
  ResourceNotFoundExceptionSchema,
  DescribeLoggingOptionsResponseSchema,
  UnsupportedOperationExceptionSchema,
  AmazonResourceNameSchema,
  LoggingLevelSchema,
  LoggingEnabledSchema,
  DetectorDebugOptionsSchema,
} from '../components'

export const loggingHandler = new Hono()
  .get(
    '/logging',
    describeRoute({
      operationId: 'DescribeLoggingOptions',
      description: 'Retrieves the current settings of the AWS IoT Events logging options.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(DescribeLoggingOptionsResponseSchema) },
          },
        },
        '480': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '481': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '482': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '484': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '485': {
          description: 'UnsupportedOperationException',
          content: {
            'application/json': { schema: resolver(UnsupportedOperationExceptionSchema) },
          },
        },
      },
    }),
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
  .put(
    '/logging',
    describeRoute({
      operationId: 'PutLoggingOptions',
      description:
        '<p>Sets or updates the AWS IoT Events logging options.</p> <p>If you update the value of any <code>loggingOptions</code> field, it takes up to one minute for the change to take effect. If you change the policy attached to the role you specified in the <code>roleArn</code> field (for example, to correct an invalid policy), it takes up to five minutes for that change to take effect.</p>',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '481': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '482': {
          description: 'InternalFailureException',
          content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
        },
        '483': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '484': {
          description: 'UnsupportedOperationException',
          content: {
            'application/json': { schema: resolver(UnsupportedOperationExceptionSchema) },
          },
        },
        '485': {
          description: 'ResourceInUseException',
          content: { 'application/json': { schema: resolver(ResourceInUseExceptionSchema) } },
        },
      },
    }),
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
    validator(
      'json',
      v.object({
        loggingOptions: v.pipe(
          v.partial(
            v.object({
              roleArn: v.intersect([
                AmazonResourceNameSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The ARN of the role that grants permission to AWS IoT Events to perform logging.',
                  ),
                ),
              ]),
              level: v.intersect([
                LoggingLevelSchema,
                v.pipe(v.any(), v.description('The logging level.')),
              ]),
              enabled: v.intersect([
                LoggingEnabledSchema,
                v.pipe(v.any(), v.description('If TRUE, logging is enabled for AWS IoT Events.')),
              ]),
              detectorDebugOptions: v.intersect([
                DetectorDebugOptionsSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Information that identifies those detector models and their detectors (instances) for which the logging level is given.',
                  ),
                ),
              ]),
            }),
          ),
          v.description('The values of the AWS IoT Events logging options.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
