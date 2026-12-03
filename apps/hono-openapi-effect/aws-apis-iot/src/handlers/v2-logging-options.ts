import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidRequestExceptionSchema,
  ServiceUnavailableExceptionSchema,
  InternalExceptionSchema,
  GetV2LoggingOptionsResponseSchema,
  NotConfiguredExceptionSchema,
} from '../components'

export const v2LoggingOptionsHandler = new Hono()
  .get(
    '/v2LoggingOptions',
    describeRoute({
      operationId: 'GetV2LoggingOptions',
      description:
        '<p>Gets the fine grained logging options.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">GetV2LoggingOptions</a> action.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetV2LoggingOptionsResponseSchema)),
            },
          },
        },
        '480': {
          description: 'InternalException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'NotConfiguredException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(NotConfiguredExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2LoggingOptions',
    describeRoute({
      operationId: 'SetV2LoggingOptions',
      description:
        '<p>Sets the logging options for the V2 logging service.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">SetV2LoggingOptions</a> action.</p>',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'InternalException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InternalExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidRequestException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidRequestExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ServiceUnavailableException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceUnavailableExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          roleArn: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The ARN of the role that allows IoT to write to Cloudwatch logs.',
            }),
          ),
          defaultLogLevel: Schema.optionalKey(
            Schema.Literals(['DEBUG', 'INFO', 'ERROR', 'WARN', 'DISABLED']).annotate({
              description: 'The default logging level.',
            }),
          ),
          disableAllLogs: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'If true all logs are disabled. The default is false.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
