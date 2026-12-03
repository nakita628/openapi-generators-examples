import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  TooManyBucketsExceptionSchema,
  OptionSpecificationSchema,
  ConfigurationOptionsDescriptionSchema,
} from '../components'

export const actionDescribeConfigurationOptionsHandler = new Hono()
  .get(
    '/#Action=DescribeConfigurationOptions',
    describeRoute({
      operationId: 'GET_DescribeConfigurationOptions',
      description:
        'Describes the configuration options that are used in a particular configuration template or environment, or that a specified solution stack defines. The description includes the values the options, their default values, and an indication of the required action on a running environment if an option value is changed.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ConfigurationOptionsDescriptionSchema) } },
        },
        '480': {
          description: 'TooManyBucketsException',
          content: { 'text/xml': { schema: resolver(TooManyBucketsExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        'ApplicationName?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'TemplateName?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'EnvironmentName?': type('string')
          .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
          .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters')),
        'SolutionStackName?': 'string',
        'PlatformArn?': 'string',
        'Options?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(OptionSpecificationSchema).array(),
        ),
        Action: "'DescribeConfigurationOptions'",
        Version: "'2010-12-01'",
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
    '/#Action=DescribeConfigurationOptions',
    describeRoute({
      operationId: 'POST_DescribeConfigurationOptions',
      description:
        'Describes the configuration options that are used in a particular configuration template or environment, or that a specified solution stack defines. The description includes the values the options, their default values, and an indication of the required action on a running environment if an option value is changed.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ConfigurationOptionsDescriptionSchema) } },
        },
        '480': {
          description: 'TooManyBucketsException',
          content: { 'text/xml': { schema: resolver(TooManyBucketsExceptionSchema) } },
        },
      },
    }),
    validator('query', type({ Action: "'DescribeConfigurationOptions'", Version: "'2010-12-01'" })),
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
