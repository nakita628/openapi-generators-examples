import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidRequestExceptionSchema,
  ResourceNotFoundExceptionSchema,
  InternalFailureExceptionSchema,
  ThrottlingExceptionSchema,
  ConflictingOperationExceptionSchema,
  DescribeLoggingOptionsResponseSchema,
  PutLoggingOptionsResponseSchema,
  LoggingLevelSchema,
} from '../components'

export const loggingHandler = new Hono()
  .get(
    '/logging',
    describeRoute({
      operationId: 'DescribeLoggingOptions',
      description: 'Retrieves the current IoT SiteWise logging options.',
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
      description: 'Sets logging options for IoT SiteWise.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(PutLoggingOptionsResponseSchema) } },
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
          description: 'ConflictingOperationException',
          content: {
            'application/json': { schema: resolver(ConflictingOperationExceptionSchema) },
          },
        },
        '484': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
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
              level: v.intersect([
                LoggingLevelSchema,
                v.pipe(v.any(), v.description('The IoT SiteWise logging verbosity level.')),
              ]),
            }),
          ),
          v.description('Contains logging options.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
