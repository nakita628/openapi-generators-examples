import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidParameterValueExceptionSchema,
  InvalidParameterCombinationExceptionSchema,
  ServiceUpdateNotFoundFaultSchema,
  ServiceUpdatesMessageSchema,
  ServiceUpdateStatusSchema,
} from '../components'

export const actionDescribeServiceUpdatesHandler = new Hono()
  .get(
    '/#Action=DescribeServiceUpdates',
    describeRoute({
      operationId: 'GET_DescribeServiceUpdates',
      description: 'Returns details of the service updates',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ServiceUpdatesMessageSchema) } },
        },
        '480': {
          description: 'ServiceUpdateNotFoundFault',
          content: { 'text/xml': { schema: resolver(ServiceUpdateNotFoundFaultSchema) } },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: { 'text/xml': { schema: resolver(InvalidParameterValueExceptionSchema) } },
        },
        '482': {
          description: 'InvalidParameterCombinationException',
          content: { 'text/xml': { schema: resolver(InvalidParameterCombinationExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        'ServiceUpdateName?': 'string',
        'ServiceUpdateStatus?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(ServiceUpdateStatusSchema).array()).and(type('unknown[] <= 3')),
        ),
        'MaxRecords?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'Marker?': 'string',
        Action: "'DescribeServiceUpdates'",
        Version: "'2015-02-02'",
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
    '/#Action=DescribeServiceUpdates',
    describeRoute({
      operationId: 'POST_DescribeServiceUpdates',
      description: 'Returns details of the service updates',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ServiceUpdatesMessageSchema) } },
        },
        '480': {
          description: 'ServiceUpdateNotFoundFault',
          content: { 'text/xml': { schema: resolver(ServiceUpdateNotFoundFaultSchema) } },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: { 'text/xml': { schema: resolver(InvalidParameterValueExceptionSchema) } },
        },
        '482': {
          description: 'InvalidParameterCombinationException',
          content: { 'text/xml': { schema: resolver(InvalidParameterCombinationExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        'MaxRecords?': 'string',
        'Marker?': 'string',
        Action: "'DescribeServiceUpdates'",
        Version: "'2015-02-02'",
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
