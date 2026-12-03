import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InsufficientPrivilegesExceptionSchema,
  TagSchema,
  ConfigurationSettingsDescriptionSchema,
  ApplicationNameSchema,
  ConfigurationTemplateNameSchema,
  ConfigurationOptionSettingSchema,
  TooManyBucketsExceptionSchema,
  TooManyConfigurationTemplatesExceptionSchema,
} from '../components'

export const actionCreateConfigurationTemplateHandler = new Hono()
  .get(
    '/#Action=CreateConfigurationTemplate',
    describeRoute({
      operationId: 'GET_CreateConfigurationTemplate',
      description:
        "<p>Creates an AWS Elastic Beanstalk configuration template, associated with a specific Elastic Beanstalk application. You define application configuration settings in a configuration template. You can then use the configuration template to deploy different versions of the application with the same configuration settings.</p> <p>Templates aren't associated with any environment. The <code>EnvironmentName</code> response element is always <code>null</code>.</p> <p>Related Topics</p> <ul> <li> <p> <a>DescribeConfigurationOptions</a> </p> </li> <li> <p> <a>DescribeConfigurationSettings</a> </p> </li> <li> <p> <a>ListAvailableSolutionStacks</a> </p> </li> </ul>",
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ConfigurationSettingsDescriptionSchema) } },
        },
        '480': {
          description: 'InsufficientPrivilegesException',
          content: { 'text/xml': { schema: resolver(InsufficientPrivilegesExceptionSchema) } },
        },
        '481': {
          description: 'TooManyBucketsException',
          content: { 'text/xml': { schema: resolver(TooManyBucketsExceptionSchema) } },
        },
        '482': {
          description: 'TooManyConfigurationTemplatesException',
          content: {
            'text/xml': { schema: resolver(TooManyConfigurationTemplatesExceptionSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      v.object({
        ApplicationName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        TemplateName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        SolutionStackName: v.optional(v.string()),
        PlatformArn: v.optional(v.string()),
        SourceConfiguration: v.optional(
          v.pipe(
            v.partial(
              v.object({
                ApplicationName: v.intersect([
                  ApplicationNameSchema,
                  v.pipe(
                    v.any(),
                    v.description('The name of the application associated with the configuration.'),
                  ),
                ]),
                TemplateName: v.intersect([
                  ConfigurationTemplateNameSchema,
                  v.pipe(v.any(), v.description('The name of the configuration template.')),
                ]),
              }),
            ),
            v.description('A specification for an environment configuration.'),
          ),
        ),
        EnvironmentId: v.optional(v.string()),
        Description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        OptionSettings: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(ConfigurationOptionSettingSchema),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TagSchema),
          ),
        ),
        Action: v.literal('CreateConfigurationTemplate'),
        Version: v.literal('2010-12-01'),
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
    '/#Action=CreateConfigurationTemplate',
    describeRoute({
      operationId: 'POST_CreateConfigurationTemplate',
      description:
        "<p>Creates an AWS Elastic Beanstalk configuration template, associated with a specific Elastic Beanstalk application. You define application configuration settings in a configuration template. You can then use the configuration template to deploy different versions of the application with the same configuration settings.</p> <p>Templates aren't associated with any environment. The <code>EnvironmentName</code> response element is always <code>null</code>.</p> <p>Related Topics</p> <ul> <li> <p> <a>DescribeConfigurationOptions</a> </p> </li> <li> <p> <a>DescribeConfigurationSettings</a> </p> </li> <li> <p> <a>ListAvailableSolutionStacks</a> </p> </li> </ul>",
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ConfigurationSettingsDescriptionSchema) } },
        },
        '480': {
          description: 'InsufficientPrivilegesException',
          content: { 'text/xml': { schema: resolver(InsufficientPrivilegesExceptionSchema) } },
        },
        '481': {
          description: 'TooManyBucketsException',
          content: { 'text/xml': { schema: resolver(TooManyBucketsExceptionSchema) } },
        },
        '482': {
          description: 'TooManyConfigurationTemplatesException',
          content: {
            'text/xml': { schema: resolver(TooManyConfigurationTemplatesExceptionSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      v.object({
        Action: v.literal('CreateConfigurationTemplate'),
        Version: v.literal('2010-12-01'),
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
