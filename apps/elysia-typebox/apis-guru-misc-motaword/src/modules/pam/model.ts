import { t, type UnwrapSchema } from 'elysia'

export const PamModel = {
  getClientProfileForPamParams: t.Object({
    clientId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getProjectCompletionReportForPamParams: t.Object({
    projectId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
} as const

export type PamModel = { [k in keyof typeof PamModel]: UnwrapSchema<(typeof PamModel)[k]> }
