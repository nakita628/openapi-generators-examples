import { t, type UnwrapSchema } from 'elysia'

export const ArchivesModel = {
  get_archived_analysisParams: t.Object({ imageDigest: t.String() }),
  delete_archived_analysisParams: t.Object({ imageDigest: t.String() }),
  delete_archived_analysisQuery: t.Object({ force: t.Optional(t.Boolean()) }),
  list_analysis_archive_rulesQuery: t.Object({ system_global: t.Optional(t.Boolean()) }),
  get_analysis_archive_ruleParams: t.Object({ ruleId: t.String() }),
  delete_analysis_archive_ruleParams: t.Object({ ruleId: t.String() }),
} as const

export type ArchivesModel = {
  [k in keyof typeof ArchivesModel]: UnwrapSchema<(typeof ArchivesModel)[k]>
}
