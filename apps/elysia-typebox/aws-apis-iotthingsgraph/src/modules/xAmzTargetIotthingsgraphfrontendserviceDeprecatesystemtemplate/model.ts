import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetIotthingsgraphfrontendserviceDeprecatesystemtemplateModel = {
  DeprecateSystemTemplateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('IotThingsGraphFrontEndService.DeprecateSystemTemplate'),
  }),
} as const

export type XAmzTargetIotthingsgraphfrontendserviceDeprecatesystemtemplateModel = {
  [
    k in keyof typeof XAmzTargetIotthingsgraphfrontendserviceDeprecatesystemtemplateModel
  ]: UnwrapSchema<(typeof XAmzTargetIotthingsgraphfrontendserviceDeprecatesystemtemplateModel)[k]>
}
