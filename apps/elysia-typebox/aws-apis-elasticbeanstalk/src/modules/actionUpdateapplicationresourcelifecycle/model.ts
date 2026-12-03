import { t, type UnwrapSchema } from 'elysia'
import { ApplicationVersionLifecycleConfigSchema, StringSchema } from '../../components/schemas'

export const ActionUpdateapplicationresourcelifecycleModel = {
  GET_UpdateApplicationResourceLifecycleQuery: t.Object({
    ApplicationName: t.String({ minLength: 1, maxLength: 100 }),
    ResourceLifecycleConfig: t.ObjectString(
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
    Action: t.Literal('UpdateApplicationResourceLifecycle'),
    Version: t.Literal('2010-12-01'),
  }),
  GET_UpdateApplicationResourceLifecycleHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_UpdateApplicationResourceLifecycleQuery: t.Object({
    Action: t.Literal('UpdateApplicationResourceLifecycle'),
    Version: t.Literal('2010-12-01'),
  }),
  POST_UpdateApplicationResourceLifecycleHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionUpdateapplicationresourcelifecycleModel = {
  [k in keyof typeof ActionUpdateapplicationresourcelifecycleModel]: UnwrapSchema<
    (typeof ActionUpdateapplicationresourcelifecycleModel)[k]
  >
}
