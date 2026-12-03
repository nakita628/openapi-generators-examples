import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  TagSchema,
  ApplicationNameSchema,
  ConfigurationTemplateNameSchema,
  ConfigurationOptionSettingSchema,
} from '../components'

export const actionCreateConfigurationTemplateHandler = new Hono()
  .get(
    '/#Action=CreateConfigurationTemplate',
    tbValidator(
      'query',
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
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=CreateConfigurationTemplate',
    tbValidator(
      'query',
      Type.Object({
        Action: Type.Literal('CreateConfigurationTemplate'),
        Version: Type.Literal('2010-12-01'),
      }),
    ),
    tbValidator(
      'header',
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
    (c) => { throw new Error('Not implemented') },
  )
