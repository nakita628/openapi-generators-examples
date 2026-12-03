import { t, type UnwrapSchema } from 'elysia'

export const V1Model = {
  createTaskQuery: t.Object({
    run: t.Optional(t.UnionEnum(['now', 'inspect'], { default: undefined })),
  }),
  getTaskByNameParams: t.Object({ name: t.String({ example: 'taskA' }) }),
  deleteTaskByNameParams: t.Object({ name: t.String({ example: 'taskA' }) }),
} as const

export type V1Model = { [k in keyof typeof V1Model]: UnwrapSchema<(typeof V1Model)[k]> }
