import { t, type UnwrapSchema } from 'elysia'

export const QuotesModel = {
  getAllIds_7Query: t.Object({
    updatedSince: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
  getById_8Params: t.Object({ quoteId: t.String() }),
  getById_8Query: t.Object({ embed: t.Optional(t.String()) }),
  delete_13Params: t.Object({ quoteId: t.String() }),
  send_1Params: t.Object({ quoteId: t.String() }),
  getCustomFields_6Params: t.Object({ quoteId: t.String() }),
  updateCustomFields_4Params: t.Object({ quoteId: t.String() }),
  getDates_2Params: t.Object({ quoteId: t.String() }),
  getFinance_1Params: t.Object({ quoteId: t.String() }),
  createPayable_1Params: t.Object({ quoteId: t.String() }),
  updatePayable_1Params: t.Object({
    quoteId: t.String(),
    payableId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  deletePayable_1Params: t.Object({
    quoteId: t.String(),
    payableId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  createReceivable_1Params: t.Object({ quoteId: t.String() }),
  updateReceivable_1Params: t.Object({
    quoteId: t.String(),
    receivableId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  deleteReceivable_1Params: t.Object({
    quoteId: t.String(),
    receivableId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getInstructions_1Params: t.Object({ quoteId: t.String() }),
  updateInstructions_2Params: t.Object({ quoteId: t.String() }),
  createLanguageCombination_1Params: t.Object({ quoteId: t.String() }),
  startParams: t.Object({ quoteId: t.String() }),
  createTask_1Params: t.Object({ quoteId: t.String() }),
} as const

export type QuotesModel = { [k in keyof typeof QuotesModel]: UnwrapSchema<(typeof QuotesModel)[k]> }
