import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InternalServiceFaultSchema,
  InvalidParameterValueExceptionSchema,
  MissingRequiredParameterExceptionSchema,
  MetricStreamNameSchema,
  StopMetricStreamsOutputSchema,
} from '../components'

export const actionStopMetricStreamsHandler = new Hono()
  .get(
    '/#Action=StopMetricStreams',
    describeRoute({
      operationId: 'GET_StopMetricStreams',
      description: 'Stops the streaming of metrics for one or more of your metric streams.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(StopMetricStreamsOutputSchema) } },
        },
        '480': {
          description: 'InternalServiceFault',
          content: { 'text/xml': { schema: resolver(InternalServiceFaultSchema) } },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: { 'text/xml': { schema: resolver(InvalidParameterValueExceptionSchema) } },
        },
        '482': {
          description: 'MissingRequiredParameterException',
          content: { 'text/xml': { schema: resolver(MissingRequiredParameterExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        Names: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(MetricStreamNameSchema).array(),
        ),
        Action: "'StopMetricStreams'",
        Version: "'2010-08-01'",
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
    '/#Action=StopMetricStreams',
    describeRoute({
      operationId: 'POST_StopMetricStreams',
      description: 'Stops the streaming of metrics for one or more of your metric streams.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(StopMetricStreamsOutputSchema) } },
        },
        '480': {
          description: 'InternalServiceFault',
          content: { 'text/xml': { schema: resolver(InternalServiceFaultSchema) } },
        },
        '481': {
          description: 'InvalidParameterValueException',
          content: { 'text/xml': { schema: resolver(InvalidParameterValueExceptionSchema) } },
        },
        '482': {
          description: 'MissingRequiredParameterException',
          content: { 'text/xml': { schema: resolver(MissingRequiredParameterExceptionSchema) } },
        },
      },
    }),
    validator('query', type({ Action: "'StopMetricStreams'", Version: "'2010-08-01'" })),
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
