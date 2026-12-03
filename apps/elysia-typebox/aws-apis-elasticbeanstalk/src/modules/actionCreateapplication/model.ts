import { t, type UnwrapSchema } from 'elysia'
import {
  ApplicationVersionLifecycleConfigSchema,
  StringSchema,
  TagSchema,
} from '../../components/schemas'

export const ActionCreateapplicationModel = {
  GET_CreateApplicationQuery: t.Object({
    ApplicationName: t.String({ minLength: 1, maxLength: 100 }),
    Description: t.Optional(t.String({ maxLength: 200 })),
    ResourceLifecycleConfig: t.Optional(
      t.ObjectString(
        {
          ServiceRole: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          VersionLifecycleConfig: t.Optional(
            t.Intersect([ApplicationVersionLifecycleConfigSchema, t.Unknown()]),
          ),
        },
        {
          description:
            'The resource lifecycle configuration for an application. Defines lifecycle settings for resources that belong to the application, and the service role that AWS Elastic Beanstalk assumes in order to apply lifecycle settings. The version lifecycle configuration defines lifecycle settings for application versions.',
        },
      ),
    ),
    Tags: t.Optional(t.Array(TagSchema)),
    Action: t.Literal('CreateApplication'),
    Version: t.Literal('2010-12-01'),
  }),
  GET_CreateApplicationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateApplicationQuery: t.Object({
    Action: t.Literal('CreateApplication'),
    Version: t.Literal('2010-12-01'),
  }),
  POST_CreateApplicationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreateapplicationModel = {
  [k in keyof typeof ActionCreateapplicationModel]: UnwrapSchema<
    (typeof ActionCreateapplicationModel)[k]
  >
}
