import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InsufficientPrivilegesExceptionSchema,
  TooManyEnvironmentsExceptionSchema,
  StringSchema,
  TagSchema,
  ConfigurationOptionSettingSchema,
  EnvironmentDescriptionSchema,
  OptionSpecificationSchema,
} from '../components'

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
          content: { 'text/xml': { schema: resolver(EnvironmentDescriptionSchema) } },
        },
        '480': {
          description: 'TooManyEnvironmentsException',
          content: { 'text/xml': { schema: resolver(TooManyEnvironmentsExceptionSchema) } },
        },
        '481': {
          description: 'InsufficientPrivilegesException',
          content: { 'text/xml': { schema: resolver(InsufficientPrivilegesExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        ApplicationName: z.string().min(1).max(100),
        EnvironmentName: z.string().min(4).max(40).exactOptional(),
        GroupName: z.string().min(1).max(19).exactOptional(),
        Description: z.string().max(200).exactOptional(),
        CNAMEPrefix: z.string().min(4).max(63).exactOptional(),
        Tier: z
          .object({
            Name: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The name of this environment tier.</p> <p>Valid values:</p> <ul> <li> <p>For <i>Web server tier</i> – <code>WebServer</code> </p> </li> <li> <p>For <i>Worker tier</i> – <code>Worker</code> </p> </li> </ul>',
                  }),
              )
              .exactOptional(),
            Type: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The type of this environment tier.</p> <p>Valid values:</p> <ul> <li> <p>For <i>Web server tier</i> – <code>Standard</code> </p> </li> <li> <p>For <i>Worker tier</i> – <code>SQS/HTTP</code> </p> </li> </ul>',
                  }),
              )
              .exactOptional(),
            Version: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      "<p>The version of this environment tier. When you don't set a value to it, Elastic Beanstalk uses the latest compatible worker tier version.</p> <note> <p>This member is deprecated. Any specific version that you set may become out of date. We recommend leaving it unspecified.</p> </note>",
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Describes the properties of an environment tier' })
          .exactOptional(),
        Tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TagSchema),
          )
          .exactOptional(),
        VersionLabel: z.string().min(1).max(100).exactOptional(),
        TemplateName: z.string().min(1).max(100).exactOptional(),
        SolutionStackName: z.string().exactOptional(),
        PlatformArn: z.string().exactOptional(),
        OptionSettings: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ConfigurationOptionSettingSchema),
          )
          .exactOptional(),
        OptionsToRemove: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(OptionSpecificationSchema),
          )
          .exactOptional(),
        OperationsRole: z.string().min(1).max(256).exactOptional(),
        Action: z.literal('CreateEnvironment'),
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
    '/#Action=CreateEnvironment',
    describeRoute({
      operationId: 'POST_CreateEnvironment',
      description:
        'Launches an AWS Elastic Beanstalk environment for the specified application using the specified configuration.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(EnvironmentDescriptionSchema) } },
        },
        '480': {
          description: 'TooManyEnvironmentsException',
          content: { 'text/xml': { schema: resolver(TooManyEnvironmentsExceptionSchema) } },
        },
        '481': {
          description: 'InsufficientPrivilegesException',
          content: { 'text/xml': { schema: resolver(InsufficientPrivilegesExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('CreateEnvironment'), Version: z.literal('2010-12-01') }),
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
