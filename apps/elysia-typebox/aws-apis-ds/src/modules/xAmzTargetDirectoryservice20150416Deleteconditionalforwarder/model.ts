import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetDirectoryservice20150416DeleteconditionalforwarderModel = {
  DeleteConditionalForwarderHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('DirectoryService_20150416.DeleteConditionalForwarder'),
  }),
} as const

export type XAmzTargetDirectoryservice20150416DeleteconditionalforwarderModel = {
  [
    k in keyof typeof XAmzTargetDirectoryservice20150416DeleteconditionalforwarderModel
  ]: UnwrapSchema<(typeof XAmzTargetDirectoryservice20150416DeleteconditionalforwarderModel)[k]>
}
