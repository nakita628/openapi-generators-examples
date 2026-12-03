import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetRekognitionserviceDeleteuserModel = {
  DeleteUserHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('RekognitionService.DeleteUser'),
  }),
} as const

export type XAmzTargetRekognitionserviceDeleteuserModel = {
  [k in keyof typeof XAmzTargetRekognitionserviceDeleteuserModel]: UnwrapSchema<
    (typeof XAmzTargetRekognitionserviceDeleteuserModel)[k]
  >
}
