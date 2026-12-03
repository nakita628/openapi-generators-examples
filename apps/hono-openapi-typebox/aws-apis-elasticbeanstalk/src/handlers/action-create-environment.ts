import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InsufficientPrivilegesExceptionSchema,
  TooManyEnvironmentsExceptionSchema,
  StringSchema,
  TagSchema,
  ConfigurationOptionSettingSchema,
  EnvironmentDescriptionSchema,
  OptionSpecificationSchema,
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

export const actionCreateEnvironmentHandler = new Hono()
  .get(
    '/#Action=CreateEnvironment',
    describeRoute({
      operationId: 'GET_CreateEnvironment',
      description:
        'Launches an AWS Elastic Beanstalk environment for the specified application using the specified configuration.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(EnvironmentDescriptionSchema)) },
          },
        },
        '480': {
          description: 'TooManyEnvironmentsException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(TooManyEnvironmentsExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InsufficientPrivilegesException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InsufficientPrivilegesExceptionSchema)),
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
          EnvironmentName: Type.Optional(Type.String({ minLength: 4, maxLength: 40 })),
          GroupName: Type.Optional(Type.String({ minLength: 1, maxLength: 19 })),
          Description: Type.Optional(Type.String({ maxLength: 200 })),
          CNAMEPrefix: Type.Optional(Type.String({ minLength: 4, maxLength: 63 })),
          Tier: Type.Optional(
            Type.Object(
              {
                Name: Type.Optional(
                  Type.Intersect([
                    StringSchema,
                    Type.Any({
                      description:
                        '<p>The name of this environment tier.</p> <p>Valid values:</p> <ul> <li> <p>For <i>Web server tier</i> – <code>WebServer</code> </p> </li> <li> <p>For <i>Worker tier</i> – <code>Worker</code> </p> </li> </ul>',
                    }),
                  ]),
                ),
                Type: Type.Optional(
                  Type.Intersect([
                    StringSchema,
                    Type.Any({
                      description:
                        '<p>The type of this environment tier.</p> <p>Valid values:</p> <ul> <li> <p>For <i>Web server tier</i> – <code>Standard</code> </p> </li> <li> <p>For <i>Worker tier</i> – <code>SQS/HTTP</code> </p> </li> </ul>',
                    }),
                  ]),
                ),
                Version: Type.Optional(
                  Type.Intersect([
                    StringSchema,
                    Type.Any({
                      description:
                        "<p>The version of this environment tier. When you don't set a value to it, Elastic Beanstalk uses the latest compatible worker tier version.</p> <note> <p>This member is deprecated. Any specific version that you set may become out of date. We recommend leaving it unspecified.</p> </note>",
                    }),
                  ]),
                ),
              },
              { description: 'Describes the properties of an environment tier' },
            ),
          ),
          Tags: Type.Optional(Type.Array(TagSchema)),
          VersionLabel: Type.Optional(Type.String({ minLength: 1, maxLength: 100 })),
          TemplateName: Type.Optional(Type.String({ minLength: 1, maxLength: 100 })),
          SolutionStackName: Type.Optional(Type.String()),
          PlatformArn: Type.Optional(Type.String()),
          OptionSettings: Type.Optional(Type.Array(ConfigurationOptionSettingSchema)),
          OptionsToRemove: Type.Optional(Type.Array(OptionSpecificationSchema)),
          OperationsRole: Type.Optional(Type.String({ minLength: 1, maxLength: 256 })),
          Action: Type.Literal('CreateEnvironment'),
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
    '/#Action=CreateEnvironment',
    describeRoute({
      operationId: 'POST_CreateEnvironment',
      description:
        'Launches an AWS Elastic Beanstalk environment for the specified application using the specified configuration.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(EnvironmentDescriptionSchema)) },
          },
        },
        '480': {
          description: 'TooManyEnvironmentsException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(TooManyEnvironmentsExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InsufficientPrivilegesException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InsufficientPrivilegesExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Action: Type.Literal('CreateEnvironment'),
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
