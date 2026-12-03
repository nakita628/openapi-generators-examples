import { t, type UnwrapSchema } from 'elysia'

export const AccessPreviewAnalyzerarnModel = {
  ListAccessPreviewsQuery: t.Object({
    analyzerArn: t.String({ pattern: '[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer/.{1,255}' }),
    nextToken: t.Optional(t.String()),
    maxResults: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  ListAccessPreviewsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type AccessPreviewAnalyzerarnModel = {
  [k in keyof typeof AccessPreviewAnalyzerarnModel]: UnwrapSchema<
    (typeof AccessPreviewAnalyzerarnModel)[k]
  >
}
