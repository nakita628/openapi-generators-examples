import { t, type UnwrapSchema } from 'elysia'
import { ExportModelSchema } from '../../components/schemas'

export const ExportsModel = {
  get_exports_exports_getQuery: t.Object({
    export_case_id: t.Optional(t.Union([t.String(), t.Null()], { title: 'Export Case Id' })),
    cameras: t.Optional(t.Union([t.String(), t.Null()], { title: 'Cameras', default: 'all' })),
    start_date: t.Optional(t.Union([t.Number(), t.Null()], { title: 'Start Date' })),
    end_date: t.Optional(t.Union([t.Number(), t.Null()], { title: 'End Date' })),
  }),
  get_exports_exports_getResponse200: t.Array(ExportModelSchema, {
    title: 'Response Get Exports Exports Get',
  }),
  get_export_exports__export_id__getParams: t.Object({
    export_id: t.String({ title: 'Export Id' }),
  }),
} as const

export type ExportsModel = {
  [k in keyof typeof ExportsModel]: UnwrapSchema<(typeof ExportsModel)[k]>
}
