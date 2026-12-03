import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        ApplicationName: z.string().min(1).max(100).exactOptional(),
        TemplateName: z.string().min(1).max(100).exactOptional(),
        EnvironmentName: z.string().min(4).max(40).exactOptional(),
        SolutionStackName: z.string().exactOptional(),
        PlatformArn: z.string().exactOptional(),
        Options: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(OptionSpecificationSchema),
          )
          .exactOptional(),
        Action: z.literal('DescribeConfigurationOptions'),
        Version: z.literal('2010-12-01'),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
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
    validator(
      'query',
      z.object({
        Action: z.literal('DescribeConfigurationOptions'),
        Version: z.literal('2010-12-01'),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
