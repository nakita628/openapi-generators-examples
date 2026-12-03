import { t, type UnwrapSchema } from 'elysia'

export const CrmModel = {
  getCrmExports202609ExportAsyncTasksTaskIdStatusGetStatusParams: t.Object({
    taskId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }),
  }),
  getCrmExports202609ExportExportIdGetByIdParams: t.Object({
    exportId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }),
  }),
} as const

export type CrmModel = { [k in keyof typeof CrmModel]: UnwrapSchema<(typeof CrmModel)[k]> }
