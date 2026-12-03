import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  DimensionSchema,
  InternalServiceFaultSchema,
  InvalidParameterValueExceptionSchema,
  InvalidParameterCombinationExceptionSchema,
  InvalidNextTokenSchema,
  DescribeAnomalyDetectorsOutputSchema,
  AnomalyDetectorTypeSchema,
} from '../components'

export const actionDescribeAnomalyDetectorsHandler = new Hono()
  .get(
    '/#Action=DescribeAnomalyDetectors',
    describeRoute({
      operationId: 'GET_DescribeAnomalyDetectors',
      description:
        'Lists the anomaly detection models that you have created in your account. For single metric anomaly detectors, you can list all of the models in your account or filter the results to only the models that are related to a certain namespace, metric name, or metric dimension. For metric math anomaly detectors, you can list them by adding <code>METRIC_MATH</code> to the <code>AnomalyDetectorTypes</code> array. This will return all metric math anomaly detectors in your account.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DescribeAnomalyDetectorsOutputSchema) } },
        },
        '480': {
          description: 'InvalidNextToken',
          content: { 'text/xml': { schema: resolver(InvalidNextTokenSchema) } },
        },
        '481': {
          description: 'InternalServiceFault',
          content: { 'text/xml': { schema: resolver(InternalServiceFaultSchema) } },
        },
        '482': {
          description: 'InvalidParameterValueException',
          content: { 'text/xml': { schema: resolver(InvalidParameterValueExceptionSchema) } },
        },
        '483': {
          description: 'InvalidParameterCombinationException',
          content: { 'text/xml': { schema: resolver(InvalidParameterCombinationExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        'NextToken?': 'string',
        'MaxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'Namespace?': type('string')
          .and(/[^:].*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'MetricName?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'Dimensions?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(DimensionSchema).array()).and(type('unknown[] <= 30')),
        ),
        'AnomalyDetectorTypes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(AnomalyDetectorTypeSchema).array()).and(type('unknown[] <= 2')),
        ),
        Action: "'DescribeAnomalyDetectors'",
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
    '/#Action=DescribeAnomalyDetectors',
    describeRoute({
      operationId: 'POST_DescribeAnomalyDetectors',
      description:
        'Lists the anomaly detection models that you have created in your account. For single metric anomaly detectors, you can list all of the models in your account or filter the results to only the models that are related to a certain namespace, metric name, or metric dimension. For metric math anomaly detectors, you can list them by adding <code>METRIC_MATH</code> to the <code>AnomalyDetectorTypes</code> array. This will return all metric math anomaly detectors in your account.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DescribeAnomalyDetectorsOutputSchema) } },
        },
        '480': {
          description: 'InvalidNextToken',
          content: { 'text/xml': { schema: resolver(InvalidNextTokenSchema) } },
        },
        '481': {
          description: 'InternalServiceFault',
          content: { 'text/xml': { schema: resolver(InternalServiceFaultSchema) } },
        },
        '482': {
          description: 'InvalidParameterValueException',
          content: { 'text/xml': { schema: resolver(InvalidParameterValueExceptionSchema) } },
        },
        '483': {
          description: 'InvalidParameterCombinationException',
          content: { 'text/xml': { schema: resolver(InvalidParameterCombinationExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        Action: "'DescribeAnomalyDetectors'",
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
