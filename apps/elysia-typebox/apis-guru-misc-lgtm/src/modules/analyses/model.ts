import { t, type UnwrapSchema } from 'elysia'

export const AnalysesModel = {
  getAnalysisParams: t.Object({
    'analysis-id': t.String({ pattern: '[a-f0-9]+', minLength: 40, maxLength: 40 }),
  }),
  getAlertsParams: t.Object({ 'analysis-id': t.String() }),
  getAlertsQuery: t.Object({
    'sarif-version': t.Optional(t.String()),
    'excluded-files': t.Optional(t.Boolean({ default: false })),
  }),
  getAlertsResponse200: t.Object({}, { deprecated: true }),
  requestAnalysisParams: t.Object({
    'project-id': t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  requestAnalysisQuery: t.Object({
    commit: t.String(),
    language: t.Optional(t.Array(t.String(), { maxItems: 10 })),
  }),
  getAnalysisForCommitParams: t.Object({
    'project-id': t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    'commit-id': t.String(),
  }),
} as const

export type AnalysesModel = {
  [k in keyof typeof AnalysesModel]: UnwrapSchema<(typeof AnalysesModel)[k]>
}
