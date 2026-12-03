import { t, type UnwrapSchema } from 'elysia'

export const ProjectsModel = {
  getFileByIdParams: t.Object({ fileId: t.String() }),
  getAllIds_6Query: t.Object({
    updatedSince: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
  getById_7Params: t.Object({ projectId: t.String() }),
  getById_7Query: t.Object({ embed: t.Optional(t.String()) }),
  delete_12Params: t.Object({ projectId: t.String() }),
  getContactsParams: t.Object({ projectId: t.String() }),
  updateContactsParams: t.Object({ projectId: t.String() }),
  getCustomFields_5Params: t.Object({ projectId: t.String() }),
  updateCustomFields_3Params: t.Object({ projectId: t.String() }),
  getDates_1Params: t.Object({ projectId: t.String() }),
  updateDates_1Params: t.Object({ projectId: t.String() }),
  getFinanceParams: t.Object({ projectId: t.String() }),
  createPayableParams: t.Object({ projectId: t.String() }),
  updatePayableParams: t.Object({
    projectId: t.String(),
    payableId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  deletePayableParams: t.Object({
    projectId: t.String(),
    payableId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  createReceivableParams: t.Object({ projectId: t.String() }),
  updateReceivableParams: t.Object({
    projectId: t.String(),
    receivableId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  deleteReceivableParams: t.Object({
    projectId: t.String(),
    receivableId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getInstructionsParams: t.Object({ projectId: t.String() }),
  updateInstructions_1Params: t.Object({ projectId: t.String() }),
  createLanguageCombinationParams: t.Object({ projectId: t.String() }),
  createTaskParams: t.Object({ projectId: t.String() }),
} as const

export type ProjectsModel = {
  [k in keyof typeof ProjectsModel]: UnwrapSchema<(typeof ProjectsModel)[k]>
}
