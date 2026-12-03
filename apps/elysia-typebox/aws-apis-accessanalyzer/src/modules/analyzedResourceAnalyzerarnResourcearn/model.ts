import { t, type UnwrapSchema } from 'elysia'

export const AnalyzedResourceAnalyzerarnResourcearnModel = {
  GetAnalyzedResourceQuery: t.Object({
    analyzerArn: t.String({ pattern: '[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer/.{1,255}' }),
    resourceArn: t.String({ pattern: 'arn:[^:]*:[^:]*:[^:]*:[^:]*:.*' }),
  }),
  GetAnalyzedResourceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type AnalyzedResourceAnalyzerarnResourcearnModel = {
  [k in keyof typeof AnalyzedResourceAnalyzerarnResourcearnModel]: UnwrapSchema<
    (typeof AnalyzedResourceAnalyzerarnResourcearnModel)[k]
  >
}
