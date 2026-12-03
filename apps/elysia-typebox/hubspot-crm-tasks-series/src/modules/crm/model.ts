import { t, type UnwrapSchema } from 'elysia'

export const CrmModel = {
  getCrmTaskSeries202609TaskIdParams: t.Object({
    taskId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }),
  }),
  getCrmTaskSeries202609TaskIdQuery: t.Object({
    properties: t.Optional(t.Array(t.String({ example: null }), { example: null })),
  }),
  deleteCrmTaskSeries202609TaskIdParams: t.Object({
    taskId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }),
  }),
  patchCrmTaskSeries202609TaskIdParams: t.Object({
    taskId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }),
  }),
} as const

export type CrmModel = { [k in keyof typeof CrmModel]: UnwrapSchema<(typeof CrmModel)[k]> }
