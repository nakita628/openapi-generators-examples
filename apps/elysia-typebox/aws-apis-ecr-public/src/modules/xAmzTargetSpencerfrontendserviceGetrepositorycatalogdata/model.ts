import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetSpencerfrontendserviceGetrepositorycatalogdataModel = {
  GetRepositoryCatalogDataHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('SpencerFrontendService.GetRepositoryCatalogData'),
  }),
} as const

export type XAmzTargetSpencerfrontendserviceGetrepositorycatalogdataModel = {
  [k in keyof typeof XAmzTargetSpencerfrontendserviceGetrepositorycatalogdataModel]: UnwrapSchema<
    (typeof XAmzTargetSpencerfrontendserviceGetrepositorycatalogdataModel)[k]
  >
}
