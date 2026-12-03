import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ConfigurationSettingsDescriptionSchema)),
            },
          },
        },
        '480': {
          description: 'InsufficientPrivilegesException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InsufficientPrivilegesExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'TooManyBucketsException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(TooManyBucketsExceptionSchema)) },
          },
        },
        '482': {
          description: 'TooManyConfigurationTemplatesException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(TooManyConfigurationTemplatesExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ApplicationName: Type.String({ minLength: 1, maxLength: 100 }),
          TemplateName: Type.String({ minLength: 1, maxLength: 100 }),
          SolutionStackName: Type.Optional(Type.String()),
          PlatformArn: Type.Optional(Type.String()),
          SourceConfiguration: Type.Optional(
            Type.Object(
              {
                ApplicationName: Type.Optional(
                  Type.Intersect([
                    ApplicationNameSchema,
                    Type.Any({
                      description: 'The name of the application associated with the configuration.',
                    }),
                  ]),
                ),
                TemplateName: Type.Optional(
                  Type.Intersect([
                    ConfigurationTemplateNameSchema,
                    Type.Any({ description: 'The name of the configuration template.' }),
                  ]),
                ),
              },
              { description: 'A specification for an environment configuration.' },
            ),
          ),
          EnvironmentId: Type.Optional(Type.String()),
          Description: Type.Optional(Type.String({ maxLength: 200 })),
          OptionSettings: Type.Optional(Type.Array(ConfigurationOptionSettingSchema)),
          Tags: Type.Optional(Type.Array(TagSchema)),
          Action: Type.Literal('CreateConfigurationTemplate'),
          Version: Type.Literal('2010-12-01'),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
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
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ConfigurationSettingsDescriptionSchema)),
            },
          },
        },
        '480': {
          description: 'InsufficientPrivilegesException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InsufficientPrivilegesExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'TooManyBucketsException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(TooManyBucketsExceptionSchema)) },
          },
        },
        '482': {
          description: 'TooManyConfigurationTemplatesException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(TooManyConfigurationTemplatesExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Action: Type.Literal('CreateConfigurationTemplate'),
          Version: Type.Literal('2010-12-01'),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
