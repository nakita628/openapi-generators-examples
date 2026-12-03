import { t, type UnwrapSchema } from 'elysia'
import { ExportJobModelSchema } from '../../components/schemas'

export const JobsModel = {
  get_active_export_jobs_jobs_export_getResponse200: t.Array(ExportJobModelSchema, {
    title: 'Response Get Active Export Jobs Jobs Export Get',
  }),
  get_export_job_status_jobs_export__export_id__getParams: t.Object({
    export_id: t.String({ title: 'Export Id' }),
  }),
} as const

export type JobsModel = { [k in keyof typeof JobsModel]: UnwrapSchema<(typeof JobsModel)[k]> }
