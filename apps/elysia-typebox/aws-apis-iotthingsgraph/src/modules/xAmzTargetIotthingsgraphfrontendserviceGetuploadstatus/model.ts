import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetIotthingsgraphfrontendserviceGetuploadstatusModel = {
  GetUploadStatusHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('IotThingsGraphFrontEndService.GetUploadStatus'),
  }),
} as const

export type XAmzTargetIotthingsgraphfrontendserviceGetuploadstatusModel = {
  [k in keyof typeof XAmzTargetIotthingsgraphfrontendserviceGetuploadstatusModel]: UnwrapSchema<
    (typeof XAmzTargetIotthingsgraphfrontendserviceGetuploadstatusModel)[k]
  >
}
