import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAwsproton20200720ListenvironmenttemplatesModel = {
  ListEnvironmentTemplatesQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  ListEnvironmentTemplatesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AwsProton20200720.ListEnvironmentTemplates'),
  }),
} as const

export type XAmzTargetAwsproton20200720ListenvironmenttemplatesModel = {
  [k in keyof typeof XAmzTargetAwsproton20200720ListenvironmenttemplatesModel]: UnwrapSchema<
    (typeof XAmzTargetAwsproton20200720ListenvironmenttemplatesModel)[k]
  >
}
