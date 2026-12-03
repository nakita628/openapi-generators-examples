import { t, type UnwrapSchema } from 'elysia'

export const TasksModel = {
  delete_14Params: t.Object({ taskId: t.String() }),
  delete_14Query: t.Object({
    removeFilesFromDisc: t.Optional(t.Boolean()),
    removeExternalProjects: t.Optional(t.Boolean()),
    forceJobsRemoval: t.Optional(t.Boolean()),
  }),
  updateClientTaskPONumberParams: t.Object({ taskId: t.String() }),
  getContacts_1Params: t.Object({ taskId: t.String() }),
  updateContacts_1Params: t.Object({ taskId: t.String() }),
  getCustomFields_7Params: t.Object({ taskId: t.String() }),
  updateCustomFields_5Params: t.Object({ taskId: t.String() }),
  getDates_3Params: t.Object({ taskId: t.String() }),
  updateDates_2Params: t.Object({ taskId: t.String() }),
  getTaskFilesParams: t.Object({ taskId: t.String() }),
  addFileParams: t.Object({ taskId: t.String() }),
  getInstructions_2Params: t.Object({ taskId: t.String() }),
  updateInstructions_3Params: t.Object({ taskId: t.String() }),
  updateNameParams: t.Object({ taskId: t.String() }),
  getProgressParams: t.Object({ taskId: t.String() }),
  start_1Params: t.Object({ taskId: t.String() }),
} as const

export type TasksModel = { [k in keyof typeof TasksModel]: UnwrapSchema<(typeof TasksModel)[k]> }
