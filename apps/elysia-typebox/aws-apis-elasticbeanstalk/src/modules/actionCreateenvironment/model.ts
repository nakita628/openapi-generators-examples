import { t, type UnwrapSchema } from 'elysia'
import {
  ConfigurationOptionSettingSchema,
  OptionSpecificationSchema,
  StringSchema,
  TagSchema,
} from '../../components/schemas'

export const ActionCreateenvironmentModel = {
  GET_CreateEnvironmentQuery: t.Object({
    ApplicationName: t.String({ minLength: 1, maxLength: 100 }),
    EnvironmentName: t.Optional(t.String({ minLength: 4, maxLength: 40 })),
    GroupName: t.Optional(t.String({ minLength: 1, maxLength: 19 })),
    Description: t.Optional(t.String({ maxLength: 200 })),
    CNAMEPrefix: t.Optional(t.String({ minLength: 4, maxLength: 63 })),
    Tier: t.Optional(
      t.ObjectString(
        {
          Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          Type: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          Version: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
        },
        { description: 'Describes the properties of an environment tier' },
      ),
    ),
    Tags: t.Optional(t.Array(TagSchema)),
    VersionLabel: t.Optional(t.String({ minLength: 1, maxLength: 100 })),
    TemplateName: t.Optional(t.String({ minLength: 1, maxLength: 100 })),
    SolutionStackName: t.Optional(t.String()),
    PlatformArn: t.Optional(t.String()),
    OptionSettings: t.Optional(t.Array(ConfigurationOptionSettingSchema)),
    OptionsToRemove: t.Optional(t.Array(OptionSpecificationSchema)),
    OperationsRole: t.Optional(t.String({ minLength: 1, maxLength: 256 })),
    Action: t.Literal('CreateEnvironment'),
    Version: t.Literal('2010-12-01'),
  }),
  GET_CreateEnvironmentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateEnvironmentQuery: t.Object({
    Action: t.Literal('CreateEnvironment'),
    Version: t.Literal('2010-12-01'),
  }),
  POST_CreateEnvironmentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreateenvironmentModel = {
  [k in keyof typeof ActionCreateenvironmentModel]: UnwrapSchema<
    (typeof ActionCreateenvironmentModel)[k]
  >
}
