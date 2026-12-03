import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetTextractDetectdocumenttextModel = {
  DetectDocumentTextHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('Textract.DetectDocumentText'),
  }),
} as const

export type XAmzTargetTextractDetectdocumenttextModel = {
  [k in keyof typeof XAmzTargetTextractDetectdocumenttextModel]: UnwrapSchema<
    (typeof XAmzTargetTextractDetectdocumenttextModel)[k]
  >
}
