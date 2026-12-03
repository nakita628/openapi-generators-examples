import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetRekognitionserviceDeleteprojectversionModel = {
  DeleteProjectVersionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('RekognitionService.DeleteProjectVersion'),
  }),
} as const

export type XAmzTargetRekognitionserviceDeleteprojectversionModel = {
  [k in keyof typeof XAmzTargetRekognitionserviceDeleteprojectversionModel]: UnwrapSchema<
    (typeof XAmzTargetRekognitionserviceDeleteprojectversionModel)[k]
  >
}
