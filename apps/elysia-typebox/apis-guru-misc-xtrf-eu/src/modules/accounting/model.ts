import { t, type UnwrapSchema } from 'elysia'

export const AccountingModel = {
  getAllQuery: t.Object({
    updatedSince: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
  getAllIdsQuery: t.Object({
    updatedSince: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
  getByIdParams: t.Object({ invoiceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }) }),
  getByIdQuery: t.Object({ embed: t.Optional(t.String()) }),
  delete_1Params: t.Object({
    invoiceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getDatesParams: t.Object({
    invoiceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getDocumentParams: t.Object({
    invoiceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  duplicateParams: t.Object({
    invoiceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  duplicateAsProFormaParams: t.Object({
    invoiceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getPaymentTermsParams: t.Object({
    invoiceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getPaymentsParams: t.Object({
    invoiceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  createPaymentParams: t.Object({
    invoiceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  sendReminderParams: t.Object({
    invoiceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  delete_2Params: t.Object({
    paymentId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getAll_2Query: t.Object({
    updatedSince: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
  getAllIds_3Query: t.Object({
    updatedSince: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
  getById_3Params: t.Object({
    invoiceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  delete_6Params: t.Object({
    invoiceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getDocument_1Params: t.Object({
    invoiceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getPayments_1Params: t.Object({
    invoiceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  createPayment_1Params: t.Object({
    invoiceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  sendParams: t.Object({ invoiceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }) }),
  setStatusParams: t.Object({
    invoiceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  delete_7Params: t.Object({
    paymentId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
} as const

export type AccountingModel = {
  [k in keyof typeof AccountingModel]: UnwrapSchema<(typeof AccountingModel)[k]>
}
