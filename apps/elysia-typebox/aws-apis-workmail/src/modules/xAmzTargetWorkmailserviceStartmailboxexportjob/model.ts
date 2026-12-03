import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetWorkmailserviceStartmailboxexportjobModel = {
  StartMailboxExportJobHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('WorkMailService.StartMailboxExportJob'),
  }),
} as const

export type XAmzTargetWorkmailserviceStartmailboxexportjobModel = {
  [k in keyof typeof XAmzTargetWorkmailserviceStartmailboxexportjobModel]: UnwrapSchema<
    (typeof XAmzTargetWorkmailserviceStartmailboxexportjobModel)[k]
  >
}
