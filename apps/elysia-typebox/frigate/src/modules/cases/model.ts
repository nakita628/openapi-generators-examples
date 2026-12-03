import { t, type UnwrapSchema } from 'elysia'
import { ExportCaseModelSchema } from '../../components/schemas'

export const CasesModel = {
  get_export_cases_cases_getResponse200: t.Array(ExportCaseModelSchema, {
    title: 'Response Get Export Cases Cases Get',
  }),
  get_export_case_cases__case_id__getParams: t.Object({ case_id: t.String({ title: 'Case Id' }) }),
  delete_export_case_cases__case_id__deleteParams: t.Object({
    case_id: t.String({ title: 'Case Id' }),
  }),
  delete_export_case_cases__case_id__deleteQuery: t.Object({
    delete_exports: t.Optional(t.Boolean({ title: 'Delete Exports', default: false })),
  }),
  update_export_case_cases__case_id__patchParams: t.Object({
    case_id: t.String({ title: 'Case Id' }),
  }),
  download_export_case_cases__case_id__download_getParams: t.Object({
    case_id: t.String({ title: 'Case Id' }),
  }),
  download_export_case_cases__case_id__download_getResponse200: t.Unknown(),
} as const

export type CasesModel = { [k in keyof typeof CasesModel]: UnwrapSchema<(typeof CasesModel)[k]> }
