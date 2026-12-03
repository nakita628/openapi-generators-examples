import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        Names: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(MetricStreamNameSchema),
        ),
        Action: v.literal('StopMetricStreams'),
        Version: v.literal('2010-08-01'),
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
    validator(
      'query',
      v.object({ Action: v.literal('StopMetricStreams'), Version: v.literal('2010-08-01') }),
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
