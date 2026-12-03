import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidRequestExceptionSchema,
  ServiceUnavailableExceptionSchema,
  LimitExceededExceptionSchema,
  InternalExceptionSchema,
  NotConfiguredExceptionSchema,
  ListV2LoggingLevelsResponseSchema,
  LogTargetTypeSchema,
  LogTargetNameSchema,
} from '../components'

export const v2LoggingLevelHandler = new Hono()
  .get(
    '/v2LoggingLevel',
    describeRoute({
      operationId: 'ListV2LoggingLevels',
      description:
        '<p>Lists logging levels.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListV2LoggingLevels</a> action.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListV2LoggingLevelsResponseSchema) } },
        },
        '480': {
          description: 'InternalException',
          content: { 'application/json': { schema: resolver(InternalExceptionSchema) } },
        },
        '481': {
          description: 'NotConfiguredException',
          content: { 'application/json': { schema: resolver(NotConfiguredExceptionSchema) } },
        },
        '482': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '483': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        'targetType?': "'DEFAULT' | 'THING_GROUP' | 'CLIENT_ID' | 'SOURCE_IP' | 'PRINCIPAL_ID'",
        'nextToken?': 'string',
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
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
    '/v2LoggingLevel',
    describeRoute({
      operationId: 'SetV2LoggingLevel',
      description:
        '<p>Sets the logging level.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">SetV2LoggingLevel</a> action.</p>',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'InternalException',
          content: { 'application/json': { schema: resolver(InternalExceptionSchema) } },
        },
        '481': {
          description: 'NotConfiguredException',
          content: { 'application/json': { schema: resolver(NotConfiguredExceptionSchema) } },
        },
        '482': {
          description: 'InvalidRequestException',
          content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '483': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '484': {
          description: 'LimitExceededException',
          content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
        },
      },
    }),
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
    validator(
      'json',
      type({
        logTarget: type({
          'targetType?': type(LogTargetTypeSchema).and(
            type('unknown').describe('The target type.'),
          ),
          'targetName?': type(LogTargetNameSchema).and(
            type('unknown').describe('The target name.'),
          ),
        }).describe('A log target.'),
        logLevel: type("'DEBUG' | 'INFO' | 'ERROR' | 'WARN' | 'DISABLED'").describe(
          'The log level.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
