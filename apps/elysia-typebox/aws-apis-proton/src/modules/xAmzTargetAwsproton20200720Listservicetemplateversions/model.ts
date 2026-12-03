import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAwsproton20200720ListservicetemplateversionsModel = {
  ListServiceTemplateVersionsQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  ListServiceTemplateVersionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AwsProton20200720.ListServiceTemplateVersions'),
  }),
} as const

export type XAmzTargetAwsproton20200720ListservicetemplateversionsModel = {
  [k in keyof typeof XAmzTargetAwsproton20200720ListservicetemplateversionsModel]: UnwrapSchema<
    (typeof XAmzTargetAwsproton20200720ListservicetemplateversionsModel)[k]
  >
}
