import { t, type UnwrapSchema } from 'elysia'
import { JournalSchema, PushOperationSummarySchema, SupplierSchema } from '../../components/schemas'

export const CompaniesModel = {
  listAccountTransactionsParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
    connectionId: t.String({
      format: 'uuid',
      examples: ['2e9d2c44-f675-40ba-8049-353bfcb5e171'],
      description: "Unique identifier for a company's data connection.",
    }),
  }),
  listAccountTransactionsQuery: t.Object({
    page: t.Integer({
      format: 'int32',
      minimum: 0,
      maximum: 2147483647,
      examples: [1],
      default: 1,
    }),
    pageSize: t.Optional(
      t.Integer({ format: 'int32', minimum: 1, maximum: 5000, examples: [100], default: 100 }),
    ),
    query: t.Optional(t.String()),
    orderBy: t.Optional(t.String({ examples: ['-modifiedDate'] })),
  }),
  getAccountTransactionParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
    connectionId: t.String({
      format: 'uuid',
      examples: ['2e9d2c44-f675-40ba-8049-353bfcb5e171'],
      description: "Unique identifier for a company's data connection.",
    }),
    accountTransactionId: t.String(),
  }),
  listBankAccountsParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
    connectionId: t.String({
      format: 'uuid',
      examples: ['2e9d2c44-f675-40ba-8049-353bfcb5e171'],
      description: "Unique identifier for a company's data connection.",
    }),
  }),
  listBankAccountsQuery: t.Object({
    page: t.Integer({
      format: 'int32',
      minimum: 0,
      maximum: 2147483647,
      examples: [1],
      default: 1,
    }),
    pageSize: t.Optional(
      t.Integer({ format: 'int32', minimum: 1, maximum: 5000, examples: [100], default: 100 }),
    ),
    query: t.Optional(t.String()),
    orderBy: t.Optional(t.String({ examples: ['-modifiedDate'] })),
  }),
  getBankAccountParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
    accountId: t.String({ format: 'uuid', examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'] }),
    connectionId: t.String({
      format: 'uuid',
      examples: ['2e9d2c44-f675-40ba-8049-353bfcb5e171'],
      description: "Unique identifier for a company's data connection.",
    }),
  }),
  listBankAccountTransactionsParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
    connectionId: t.String({
      format: 'uuid',
      examples: ['2e9d2c44-f675-40ba-8049-353bfcb5e171'],
      description: "Unique identifier for a company's data connection.",
    }),
    accountId: t.String({ format: 'uuid', examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'] }),
  }),
  listBankAccountTransactionsQuery: t.Object({
    page: t.Integer({
      format: 'int32',
      minimum: 0,
      maximum: 2147483647,
      examples: [1],
      default: 1,
    }),
    pageSize: t.Optional(
      t.Integer({ format: 'int32', minimum: 1, maximum: 5000, examples: [100], default: 100 }),
    ),
    query: t.Optional(t.String()),
    orderBy: t.Optional(t.String({ examples: ['-modifiedDate'] })),
  }),
  getBillAttachmentsParams: t.Object({
    billId: t.String({ format: 'uuid', examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'] }),
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
    connectionId: t.String({
      format: 'uuid',
      examples: ['2e9d2c44-f675-40ba-8049-353bfcb5e171'],
      description: "Unique identifier for a company's data connection.",
    }),
  }),
  getBillAttachmentParams: t.Object({
    billId: t.String({ format: 'uuid', examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'] }),
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
    connectionId: t.String({
      format: 'uuid',
      examples: ['2e9d2c44-f675-40ba-8049-353bfcb5e171'],
      description: "Unique identifier for a company's data connection.",
    }),
    attachmentId: t.String({ format: 'uuid', examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'] }),
  }),
  downloadBillAttachmentParams: t.Object({
    billId: t.String({ format: 'uuid', examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'] }),
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
    connectionId: t.String({
      format: 'uuid',
      examples: ['2e9d2c44-f675-40ba-8049-353bfcb5e171'],
      description: "Unique identifier for a company's data connection.",
    }),
    attachmentId: t.String({ format: 'uuid', examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'] }),
  }),
  getCustomerAttachmentsParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
    connectionId: t.String({
      format: 'uuid',
      examples: ['2e9d2c44-f675-40ba-8049-353bfcb5e171'],
      description: "Unique identifier for a company's data connection.",
    }),
    customerId: t.String(),
  }),
  getCustomerAttachmentParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
    connectionId: t.String({
      format: 'uuid',
      examples: ['2e9d2c44-f675-40ba-8049-353bfcb5e171'],
      description: "Unique identifier for a company's data connection.",
    }),
    customerId: t.String(),
    attachmentId: t.String({ format: 'uuid', examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'] }),
  }),
  downloadCustomerAttachmentParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
    connectionId: t.String({
      format: 'uuid',
      examples: ['2e9d2c44-f675-40ba-8049-353bfcb5e171'],
      description: "Unique identifier for a company's data connection.",
    }),
    customerId: t.String(),
    attachmentId: t.String({ format: 'uuid', examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'] }),
  }),
  getDirectCostsParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
    connectionId: t.String({
      format: 'uuid',
      examples: ['2e9d2c44-f675-40ba-8049-353bfcb5e171'],
      description: "Unique identifier for a company's data connection.",
    }),
  }),
  getDirectCostsQuery: t.Object({
    page: t.Integer({
      format: 'int32',
      minimum: 0,
      maximum: 2147483647,
      examples: [1],
      default: 1,
    }),
    pageSize: t.Optional(
      t.Integer({ format: 'int32', minimum: 1, maximum: 5000, examples: [100], default: 100 }),
    ),
    query: t.Optional(t.String()),
    orderBy: t.Optional(t.String({ examples: ['-modifiedDate'] })),
  }),
  getDirectCostParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
    connectionId: t.String({
      format: 'uuid',
      examples: ['2e9d2c44-f675-40ba-8049-353bfcb5e171'],
      description: "Unique identifier for a company's data connection.",
    }),
    directCostId: t.String({ format: 'uuid', examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'] }),
  }),
  listDirectCostAttachmentsParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
    connectionId: t.String({
      format: 'uuid',
      examples: ['2e9d2c44-f675-40ba-8049-353bfcb5e171'],
      description: "Unique identifier for a company's data connection.",
    }),
    directCostId: t.String({ format: 'uuid', examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'] }),
  }),
  getDirectCostAttachmentParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
    connectionId: t.String({
      format: 'uuid',
      examples: ['2e9d2c44-f675-40ba-8049-353bfcb5e171'],
      description: "Unique identifier for a company's data connection.",
    }),
    directCostId: t.String({ format: 'uuid', examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'] }),
    attachmentId: t.String({ format: 'uuid', examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'] }),
  }),
  downloadDirectCostAttachmentParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
    connectionId: t.String({
      format: 'uuid',
      examples: ['2e9d2c44-f675-40ba-8049-353bfcb5e171'],
      description: "Unique identifier for a company's data connection.",
    }),
    directCostId: t.String({ format: 'uuid', examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'] }),
    attachmentId: t.String({ format: 'uuid', examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'] }),
  }),
  getDirectIncomesParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
    connectionId: t.String({
      format: 'uuid',
      examples: ['2e9d2c44-f675-40ba-8049-353bfcb5e171'],
      description: "Unique identifier for a company's data connection.",
    }),
  }),
  getDirectIncomesQuery: t.Object({
    page: t.Integer({
      format: 'int32',
      minimum: 0,
      maximum: 2147483647,
      examples: [1],
      default: 1,
    }),
    pageSize: t.Optional(
      t.Integer({ format: 'int32', minimum: 1, maximum: 5000, examples: [100], default: 100 }),
    ),
    query: t.Optional(t.String()),
    orderBy: t.Optional(t.String({ examples: ['-modifiedDate'] })),
  }),
  getDirectIncomeParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
    connectionId: t.String({
      format: 'uuid',
      examples: ['2e9d2c44-f675-40ba-8049-353bfcb5e171'],
      description: "Unique identifier for a company's data connection.",
    }),
    directIncomeId: t.String(),
  }),
  listDirectIncomeAttachmentsParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
    connectionId: t.String({
      format: 'uuid',
      examples: ['2e9d2c44-f675-40ba-8049-353bfcb5e171'],
      description: "Unique identifier for a company's data connection.",
    }),
    directIncomeId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
    }),
  }),
  getDirectIncomeAttachmentParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
    connectionId: t.String({
      format: 'uuid',
      examples: ['2e9d2c44-f675-40ba-8049-353bfcb5e171'],
      description: "Unique identifier for a company's data connection.",
    }),
    directIncomeId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
    }),
    attachmentId: t.String({ format: 'uuid', examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'] }),
  }),
  getDirectIncomeAttachmentQuery: t.Object({
    timeoutInMinutes: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  downloadDirectIncomeAttachmentParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
    connectionId: t.String({
      format: 'uuid',
      examples: ['2e9d2c44-f675-40ba-8049-353bfcb5e171'],
      description: "Unique identifier for a company's data connection.",
    }),
    directIncomeId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
    }),
    attachmentId: t.String({ format: 'uuid', examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'] }),
  }),
  getInvoiceAttachmentsParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
    connectionId: t.String({
      format: 'uuid',
      examples: ['2e9d2c44-f675-40ba-8049-353bfcb5e171'],
      description: "Unique identifier for a company's data connection.",
    }),
    invoiceId: t.String({ format: 'uuid', examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'] }),
  }),
  getInvoiceAttachmentParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
    connectionId: t.String({
      format: 'uuid',
      examples: ['2e9d2c44-f675-40ba-8049-353bfcb5e171'],
      description: "Unique identifier for a company's data connection.",
    }),
    invoiceId: t.String({ format: 'uuid', examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'] }),
    attachmentId: t.String({ format: 'uuid', examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'] }),
  }),
  downloadInvoiceAttachmentParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
    connectionId: t.String({
      format: 'uuid',
      examples: ['2e9d2c44-f675-40ba-8049-353bfcb5e171'],
      description: "Unique identifier for a company's data connection.",
    }),
    invoiceId: t.String({ format: 'uuid', examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'] }),
    attachmentId: t.String({ format: 'uuid', examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'] }),
  }),
  listSupplierAttachmentsParams: t.Object({
    supplierId: t.String({ examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'] }),
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
    connectionId: t.String({
      format: 'uuid',
      examples: ['2e9d2c44-f675-40ba-8049-353bfcb5e171'],
      description: "Unique identifier for a company's data connection.",
    }),
  }),
  getSupplierAttachmentParams: t.Object({
    supplierId: t.String({ examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'] }),
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
    connectionId: t.String({
      format: 'uuid',
      examples: ['2e9d2c44-f675-40ba-8049-353bfcb5e171'],
      description: "Unique identifier for a company's data connection.",
    }),
    attachmentId: t.String({ format: 'uuid', examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'] }),
  }),
  downloadSupplierAttachmentParams: t.Object({
    supplierId: t.String({ examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'] }),
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
    connectionId: t.String({
      format: 'uuid',
      examples: ['2e9d2c44-f675-40ba-8049-353bfcb5e171'],
      description: "Unique identifier for a company's data connection.",
    }),
    attachmentId: t.String({ format: 'uuid', examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'] }),
  }),
  listTransfersParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
    connectionId: t.String({
      format: 'uuid',
      examples: ['2e9d2c44-f675-40ba-8049-353bfcb5e171'],
      description: "Unique identifier for a company's data connection.",
    }),
  }),
  listTransfersQuery: t.Object({
    page: t.Integer({
      format: 'int32',
      minimum: 0,
      maximum: 2147483647,
      examples: [1],
      default: 1,
    }),
    pageSize: t.Optional(
      t.Integer({ format: 'int32', minimum: 1, maximum: 5000, examples: [100], default: 100 }),
    ),
    query: t.Optional(t.String()),
    orderBy: t.Optional(t.String({ examples: ['-modifiedDate'] })),
  }),
  getTransferParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
    connectionId: t.String({
      format: 'uuid',
      examples: ['2e9d2c44-f675-40ba-8049-353bfcb5e171'],
      description: "Unique identifier for a company's data connection.",
    }),
    transferId: t.String(),
  }),
  getCreateUpdateBankAccountsModelParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
    connectionId: t.String({
      format: 'uuid',
      examples: ['2e9d2c44-f675-40ba-8049-353bfcb5e171'],
      description: "Unique identifier for a company's data connection.",
    }),
  }),
  getCreateBankAccountModelParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
    connectionId: t.String({
      format: 'uuid',
      examples: ['2e9d2c44-f675-40ba-8049-353bfcb5e171'],
      description: "Unique identifier for a company's data connection.",
    }),
  }),
  getCreateUpdateBillCreditNotesModelParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
    connectionId: t.String({
      format: 'uuid',
      examples: ['2e9d2c44-f675-40ba-8049-353bfcb5e171'],
      description: "Unique identifier for a company's data connection.",
    }),
  }),
  getCreateBillPaymentsModelParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
    connectionId: t.String({
      format: 'uuid',
      examples: ['2e9d2c44-f675-40ba-8049-353bfcb5e171'],
      description: "Unique identifier for a company's data connection.",
    }),
  }),
  getCreateUpdateBillsModelParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
    connectionId: t.String({
      format: 'uuid',
      examples: ['2e9d2c44-f675-40ba-8049-353bfcb5e171'],
      description: "Unique identifier for a company's data connection.",
    }),
  }),
  getCreateChartOfAccountsModelParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
    connectionId: t.String({
      format: 'uuid',
      examples: ['2e9d2c44-f675-40ba-8049-353bfcb5e171'],
      description: "Unique identifier for a company's data connection.",
    }),
  }),
  getCreateUpdateCreditNotesModelParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
    connectionId: t.String({
      format: 'uuid',
      examples: ['2e9d2c44-f675-40ba-8049-353bfcb5e171'],
      description: "Unique identifier for a company's data connection.",
    }),
  }),
  getCreateUpdateCustomersModelParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
    connectionId: t.String({
      format: 'uuid',
      examples: ['2e9d2c44-f675-40ba-8049-353bfcb5e171'],
      description: "Unique identifier for a company's data connection.",
    }),
  }),
  getCreateDirectCostsModelParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
    connectionId: t.String({
      format: 'uuid',
      examples: ['2e9d2c44-f675-40ba-8049-353bfcb5e171'],
      description: "Unique identifier for a company's data connection.",
    }),
  }),
  getCreateDirectIncomesModelParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
    connectionId: t.String({
      format: 'uuid',
      examples: ['2e9d2c44-f675-40ba-8049-353bfcb5e171'],
      description: "Unique identifier for a company's data connection.",
    }),
  }),
  getCreateUpdateInvoicesModelParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
    connectionId: t.String({
      format: 'uuid',
      examples: ['2e9d2c44-f675-40ba-8049-353bfcb5e171'],
      description: "Unique identifier for a company's data connection.",
    }),
  }),
  getCreateItemsModelParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
    connectionId: t.String({
      format: 'uuid',
      examples: ['2e9d2c44-f675-40ba-8049-353bfcb5e171'],
      description: "Unique identifier for a company's data connection.",
    }),
  }),
  getCreateJournalEntriesModelParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
    connectionId: t.String({
      format: 'uuid',
      examples: ['2e9d2c44-f675-40ba-8049-353bfcb5e171'],
      description: "Unique identifier for a company's data connection.",
    }),
  }),
  getCreateJournalsModelParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
    connectionId: t.String({
      format: 'uuid',
      examples: ['2e9d2c44-f675-40ba-8049-353bfcb5e171'],
      description: "Unique identifier for a company's data connection.",
    }),
  }),
  getCreatePaymentsModelParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
    connectionId: t.String({
      format: 'uuid',
      examples: ['2e9d2c44-f675-40ba-8049-353bfcb5e171'],
      description: "Unique identifier for a company's data connection.",
    }),
  }),
  getCreateUpdatePurchaseOrdersModelParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
    connectionId: t.String({
      format: 'uuid',
      examples: ['2e9d2c44-f675-40ba-8049-353bfcb5e171'],
      description: "Unique identifier for a company's data connection.",
    }),
  }),
  getCreateUpdateSuppliersModelParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
    connectionId: t.String({
      format: 'uuid',
      examples: ['2e9d2c44-f675-40ba-8049-353bfcb5e171'],
      description: "Unique identifier for a company's data connection.",
    }),
  }),
  getCreateTransfersModelParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
    connectionId: t.String({
      format: 'uuid',
      examples: ['2e9d2c44-f675-40ba-8049-353bfcb5e171'],
      description: "Unique identifier for a company's data connection.",
    }),
  }),
  createAccountParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
    connectionId: t.String({
      format: 'uuid',
      examples: ['2e9d2c44-f675-40ba-8049-353bfcb5e171'],
      description: "Unique identifier for a company's data connection.",
    }),
  }),
  createAccountQuery: t.Object({
    timeoutInMinutes: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  createBankAccountParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
    connectionId: t.String({
      format: 'uuid',
      examples: ['2e9d2c44-f675-40ba-8049-353bfcb5e171'],
      description: "Unique identifier for a company's data connection.",
    }),
  }),
  createBankAccountQuery: t.Object({
    allowSyncOnPushComplete: t.Optional(t.Boolean({ default: true })),
    timeoutInMinutes: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  createBankTransactionsParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
    connectionId: t.String({
      format: 'uuid',
      examples: ['2e9d2c44-f675-40ba-8049-353bfcb5e171'],
      description: "Unique identifier for a company's data connection.",
    }),
  }),
  createBankTransactionsQuery: t.Object({
    allowSyncOnPushComplete: t.Optional(t.Boolean({ default: true })),
    timeoutInMinutes: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  updateBankAccountParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
    connectionId: t.String({
      format: 'uuid',
      examples: ['2e9d2c44-f675-40ba-8049-353bfcb5e171'],
      description: "Unique identifier for a company's data connection.",
    }),
    bankAccountId: t.String({ format: 'uuid', examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'] }),
  }),
  updateBankAccountQuery: t.Object({
    timeoutInMinutes: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    forceUpdate: t.Optional(t.Boolean({ default: false })),
  }),
  createBillCreditNoteParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
    connectionId: t.String({
      format: 'uuid',
      examples: ['2e9d2c44-f675-40ba-8049-353bfcb5e171'],
      description: "Unique identifier for a company's data connection.",
    }),
  }),
  createBillCreditNoteQuery: t.Object({
    timeoutInMinutes: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  updateBillCreditNoteParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
    connectionId: t.String({
      format: 'uuid',
      examples: ['2e9d2c44-f675-40ba-8049-353bfcb5e171'],
      description: "Unique identifier for a company's data connection.",
    }),
    billCreditNoteId: t.String(),
  }),
  updateBillCreditNoteQuery: t.Object({
    timeoutInMinutes: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    forceUpdate: t.Optional(t.Boolean({ default: false })),
  }),
  createBillPaymentParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
    connectionId: t.String({
      format: 'uuid',
      examples: ['2e9d2c44-f675-40ba-8049-353bfcb5e171'],
      description: "Unique identifier for a company's data connection.",
    }),
  }),
  createBillPaymentQuery: t.Object({
    timeoutInMinutes: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  deleteBillPaymentParams: t.Object({
    companyId: t.String(),
    connectionId: t.String(),
    billPaymentId: t.String(),
  }),
  createBillParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
    connectionId: t.String({
      format: 'uuid',
      examples: ['2e9d2c44-f675-40ba-8049-353bfcb5e171'],
      description: "Unique identifier for a company's data connection.",
    }),
  }),
  createBillQuery: t.Object({
    timeoutInMinutes: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  updateBillParams: t.Object({
    billId: t.String({ format: 'uuid', examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'] }),
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
    connectionId: t.String({
      format: 'uuid',
      examples: ['2e9d2c44-f675-40ba-8049-353bfcb5e171'],
      description: "Unique identifier for a company's data connection.",
    }),
  }),
  updateBillQuery: t.Object({
    timeoutInMinutes: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    forceUpdate: t.Optional(t.Boolean({ default: false })),
  }),
  deleteBillParams: t.Object({
    billId: t.String({ format: 'uuid', examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'] }),
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
    connectionId: t.String({
      format: 'uuid',
      examples: ['2e9d2c44-f675-40ba-8049-353bfcb5e171'],
      description: "Unique identifier for a company's data connection.",
    }),
  }),
  uploadBillAttachmentsParams: t.Object({
    billId: t.String({ format: 'uuid', examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'] }),
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
    connectionId: t.String({
      format: 'uuid',
      examples: ['2e9d2c44-f675-40ba-8049-353bfcb5e171'],
      description: "Unique identifier for a company's data connection.",
    }),
  }),
  uploadBillAttachmentsBody: t.Unknown(),
  createCreditNoteParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
    connectionId: t.String({
      format: 'uuid',
      examples: ['2e9d2c44-f675-40ba-8049-353bfcb5e171'],
      description: "Unique identifier for a company's data connection.",
    }),
  }),
  createCreditNoteQuery: t.Object({
    timeoutInMinutes: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  updateCreditNoteParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
    connectionId: t.String({
      format: 'uuid',
      examples: ['2e9d2c44-f675-40ba-8049-353bfcb5e171'],
      description: "Unique identifier for a company's data connection.",
    }),
    creditNoteId: t.String(),
  }),
  updateCreditNoteQuery: t.Object({
    timeoutInMinutes: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    forceUpdate: t.Optional(t.Boolean({ default: false })),
  }),
  createCustomerParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
    connectionId: t.String({
      format: 'uuid',
      examples: ['2e9d2c44-f675-40ba-8049-353bfcb5e171'],
      description: "Unique identifier for a company's data connection.",
    }),
  }),
  createCustomerQuery: t.Object({
    timeoutInMinutes: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  updateCustomerParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
    connectionId: t.String({
      format: 'uuid',
      examples: ['2e9d2c44-f675-40ba-8049-353bfcb5e171'],
      description: "Unique identifier for a company's data connection.",
    }),
    customerId: t.String(),
  }),
  updateCustomerQuery: t.Object({
    timeoutInMinutes: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    forceUpdate: t.Optional(t.Boolean({ default: false })),
  }),
  createDirectCostParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
    connectionId: t.String({
      format: 'uuid',
      examples: ['2e9d2c44-f675-40ba-8049-353bfcb5e171'],
      description: "Unique identifier for a company's data connection.",
    }),
  }),
  createDirectCostQuery: t.Object({
    timeoutInMinutes: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  uploadDirectCostAttachmentParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
    connectionId: t.String({
      format: 'uuid',
      examples: ['2e9d2c44-f675-40ba-8049-353bfcb5e171'],
      description: "Unique identifier for a company's data connection.",
    }),
    directCostId: t.String({ format: 'uuid', examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'] }),
  }),
  uploadDirectCostAttachmentBody: t.Unknown(),
  createDirectIncomeParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
    connectionId: t.String({
      format: 'uuid',
      examples: ['2e9d2c44-f675-40ba-8049-353bfcb5e171'],
      description: "Unique identifier for a company's data connection.",
    }),
  }),
  createDirectIncomeQuery: t.Object({
    timeoutInMinutes: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  uploadDirectIncomeAttachmentParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
    connectionId: t.String({
      format: 'uuid',
      examples: ['2e9d2c44-f675-40ba-8049-353bfcb5e171'],
      description: "Unique identifier for a company's data connection.",
    }),
    directIncomeId: t.String(),
  }),
  uploadDirectIncomeAttachmentBody: t.Unknown(),
  createInvoiceParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
    connectionId: t.String({
      format: 'uuid',
      examples: ['2e9d2c44-f675-40ba-8049-353bfcb5e171'],
      description: "Unique identifier for a company's data connection.",
    }),
  }),
  createInvoiceQuery: t.Object({
    timeoutInMinutes: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  updateInvoiceParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
    connectionId: t.String({
      format: 'uuid',
      examples: ['2e9d2c44-f675-40ba-8049-353bfcb5e171'],
      description: "Unique identifier for a company's data connection.",
    }),
    invoiceId: t.String({ format: 'uuid', examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'] }),
  }),
  updateInvoiceQuery: t.Object({
    timeoutInMinutes: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    forceUpdate: t.Optional(t.Boolean({ default: false })),
  }),
  deleteInvoiceParams: t.Object({
    invoiceId: t.String({ format: 'uuid', examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'] }),
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
    connectionId: t.String({
      format: 'uuid',
      examples: ['2e9d2c44-f675-40ba-8049-353bfcb5e171'],
      description: "Unique identifier for a company's data connection.",
    }),
  }),
  uploadInvoiceAttachmentParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
    connectionId: t.String({
      format: 'uuid',
      examples: ['2e9d2c44-f675-40ba-8049-353bfcb5e171'],
      description: "Unique identifier for a company's data connection.",
    }),
    invoiceId: t.String({ format: 'uuid', examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'] }),
  }),
  uploadInvoiceAttachmentBody: t.Unknown(),
  createItemParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
    connectionId: t.String({
      format: 'uuid',
      examples: ['2e9d2c44-f675-40ba-8049-353bfcb5e171'],
      description: "Unique identifier for a company's data connection.",
    }),
  }),
  createItemQuery: t.Object({
    timeoutInMinutes: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  createJournalEntryParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
    connectionId: t.String({
      format: 'uuid',
      examples: ['2e9d2c44-f675-40ba-8049-353bfcb5e171'],
      description: "Unique identifier for a company's data connection.",
    }),
  }),
  createJournalEntryQuery: t.Object({
    timeoutInMinutes: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  deleteJournalEntryParams: t.Object({
    journalEntryId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
    }),
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
    connectionId: t.String({
      format: 'uuid',
      examples: ['2e9d2c44-f675-40ba-8049-353bfcb5e171'],
      description: "Unique identifier for a company's data connection.",
    }),
  }),
  pushJournalParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
    connectionId: t.String({
      format: 'uuid',
      examples: ['2e9d2c44-f675-40ba-8049-353bfcb5e171'],
      description: "Unique identifier for a company's data connection.",
    }),
  }),
  pushJournalQuery: t.Object({
    timeoutInMinutes: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  pushJournalResponse200: t.Intersect([
    t.Object({ data: t.Optional(JournalSchema) }),
    PushOperationSummarySchema,
  ]),
  createPaymentParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
    connectionId: t.String({
      format: 'uuid',
      examples: ['2e9d2c44-f675-40ba-8049-353bfcb5e171'],
      description: "Unique identifier for a company's data connection.",
    }),
  }),
  createPaymentQuery: t.Object({
    timeoutInMinutes: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  createPurchaseOrderParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
    connectionId: t.String({
      format: 'uuid',
      examples: ['2e9d2c44-f675-40ba-8049-353bfcb5e171'],
      description: "Unique identifier for a company's data connection.",
    }),
  }),
  createPurchaseOrderQuery: t.Object({
    timeoutInMinutes: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  updatePurchaseOrderParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
    connectionId: t.String({
      format: 'uuid',
      examples: ['2e9d2c44-f675-40ba-8049-353bfcb5e171'],
      description: "Unique identifier for a company's data connection.",
    }),
    purchaseOrderId: t.String(),
  }),
  updatePurchaseOrderQuery: t.Object({
    timeoutInMinutes: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    forceUpdate: t.Optional(t.Boolean({ default: false })),
  }),
  createSupplierParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
    connectionId: t.String({
      format: 'uuid',
      examples: ['2e9d2c44-f675-40ba-8049-353bfcb5e171'],
      description: "Unique identifier for a company's data connection.",
    }),
  }),
  createSupplierQuery: t.Object({
    timeoutInMinutes: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  putSupplierParams: t.Object({
    supplierId: t.String({ examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'] }),
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
    connectionId: t.String({
      format: 'uuid',
      examples: ['2e9d2c44-f675-40ba-8049-353bfcb5e171'],
      description: "Unique identifier for a company's data connection.",
    }),
  }),
  putSupplierQuery: t.Object({
    timeoutInMinutes: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    forceUpdate: t.Optional(t.Boolean({ default: false })),
  }),
  putSupplierResponse200: t.Intersect([
    t.Object({ data: t.Optional(SupplierSchema) }),
    PushOperationSummarySchema,
  ]),
  createTransferParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
    connectionId: t.String({
      format: 'uuid',
      examples: ['2e9d2c44-f675-40ba-8049-353bfcb5e171'],
      description: "Unique identifier for a company's data connection.",
    }),
  }),
  listAccountsParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
  }),
  listAccountsQuery: t.Object({
    page: t.Integer({
      format: 'int32',
      minimum: 0,
      maximum: 2147483647,
      examples: [1],
      default: 1,
    }),
    pageSize: t.Optional(
      t.Integer({ format: 'int32', minimum: 1, maximum: 5000, examples: [100], default: 100 }),
    ),
    query: t.Optional(t.String()),
    orderBy: t.Optional(t.String({ examples: ['-modifiedDate'] })),
  }),
  getAccountParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
    accountId: t.String({ format: 'uuid', examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'] }),
  }),
  getAllBankAccountParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
    accountId: t.String({ format: 'uuid', examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'] }),
  }),
  getAllBankAccountQuery: t.Object({ query: t.Optional(t.String()) }),
  listBankTransactionsParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
    accountId: t.String({ format: 'uuid', examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'] }),
  }),
  listBankTransactionsQuery: t.Object({
    page: t.Integer({
      format: 'int32',
      minimum: 0,
      maximum: 2147483647,
      examples: [1],
      default: 1,
    }),
    pageSize: t.Optional(
      t.Integer({ format: 'int32', minimum: 1, maximum: 5000, examples: [100], default: 100 }),
    ),
    query: t.Optional(t.String()),
    orderBy: t.Optional(t.String({ examples: ['-modifiedDate'] })),
  }),
  listBillCreditNotesParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
  }),
  listBillCreditNotesQuery: t.Object({
    page: t.Integer({
      format: 'int32',
      minimum: 0,
      maximum: 2147483647,
      examples: [1],
      default: 1,
    }),
    pageSize: t.Optional(
      t.Integer({ format: 'int32', minimum: 1, maximum: 5000, examples: [100], default: 100 }),
    ),
    query: t.Optional(t.String()),
    orderBy: t.Optional(t.String({ examples: ['-modifiedDate'] })),
  }),
  getBillCreditNoteParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
    billCreditNoteId: t.String(),
  }),
  listBillPaymentsParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
  }),
  listBillPaymentsQuery: t.Object({
    page: t.Integer({
      format: 'int32',
      minimum: 0,
      maximum: 2147483647,
      examples: [1],
      default: 1,
    }),
    pageSize: t.Optional(
      t.Integer({ format: 'int32', minimum: 1, maximum: 5000, examples: [100], default: 100 }),
    ),
    query: t.Optional(t.String()),
    orderBy: t.Optional(t.String({ examples: ['-modifiedDate'] })),
  }),
  getBillPaymentsParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
    billPaymentId: t.String(),
  }),
  listBillsParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
  }),
  listBillsQuery: t.Object({
    page: t.Integer({
      format: 'int32',
      minimum: 0,
      maximum: 2147483647,
      examples: [1],
      default: 1,
    }),
    pageSize: t.Optional(
      t.Integer({ format: 'int32', minimum: 1, maximum: 5000, examples: [100], default: 100 }),
    ),
    query: t.Optional(t.String()),
    orderBy: t.Optional(t.String({ examples: ['-modifiedDate'] })),
  }),
  getBillParams: t.Object({
    billId: t.String({ format: 'uuid', examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'] }),
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
  }),
  listCreditNotesParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
  }),
  listCreditNotesQuery: t.Object({
    page: t.Integer({
      format: 'int32',
      minimum: 0,
      maximum: 2147483647,
      examples: [1],
      default: 1,
    }),
    pageSize: t.Optional(
      t.Integer({ format: 'int32', minimum: 1, maximum: 5000, examples: [100], default: 100 }),
    ),
    query: t.Optional(t.String()),
    orderBy: t.Optional(t.String({ examples: ['-modifiedDate'] })),
  }),
  getCreditNoteParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
    creditNoteId: t.String(),
  }),
  getCustomersParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
  }),
  getCustomersQuery: t.Object({
    page: t.Integer({
      format: 'int32',
      minimum: 0,
      maximum: 2147483647,
      examples: [1],
      default: 1,
    }),
    pageSize: t.Optional(
      t.Integer({ format: 'int32', minimum: 1, maximum: 5000, examples: [100], default: 100 }),
    ),
    query: t.Optional(t.String()),
    orderBy: t.Optional(t.String({ examples: ['-modifiedDate'] })),
  }),
  getCustomerParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
    customerId: t.String(),
  }),
  getBalanceSheetParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
  }),
  getBalanceSheetQuery: t.Object({
    periodLength: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    periodsToCompare: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    startMonth: t.Optional(
      t.String({
        examples: ['2022-10-23T00:00:00Z'],
        title: 'Date time',
        description:
          'In Codat\'s data model, dates and times are represented using the <a class="external" href="https://en.wikipedia.org/wiki/ISO_8601" target="_blank">ISO 8601 standard</a>. Date and time fields are formatted as strings; for example:\n\n```\n2020-10-08T22:40:50Z\n2021-01-01T00:00:00\n```\n\n\n\nWhen syncing data that contains `DateTime` fields from Codat, make sure you support the following cases when reading time information:\n\n- Coordinated Universal Time (UTC): `2021-11-15T06:00:00Z`\n- Unqualified local time: `2021-11-15T01:00:00`\n- UTC time offsets: `2021-11-15T01:00:00-05:00`\n\n> Time zones\n> \n> Not all dates from Codat will contain information about time zones.  \n> Where it is not available from the underlying platform, Codat will return these as times local to the business whose data has been synced.',
      }),
    ),
  }),
  getCashFlowStatementParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
  }),
  getCashFlowStatementQuery: t.Object({
    periodLength: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    periodsToCompare: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    startMonth: t.Optional(
      t.String({
        examples: ['2022-10-23T00:00:00Z'],
        title: 'Date time',
        description:
          'In Codat\'s data model, dates and times are represented using the <a class="external" href="https://en.wikipedia.org/wiki/ISO_8601" target="_blank">ISO 8601 standard</a>. Date and time fields are formatted as strings; for example:\n\n```\n2020-10-08T22:40:50Z\n2021-01-01T00:00:00\n```\n\n\n\nWhen syncing data that contains `DateTime` fields from Codat, make sure you support the following cases when reading time information:\n\n- Coordinated Universal Time (UTC): `2021-11-15T06:00:00Z`\n- Unqualified local time: `2021-11-15T01:00:00`\n- UTC time offsets: `2021-11-15T01:00:00-05:00`\n\n> Time zones\n> \n> Not all dates from Codat will contain information about time zones.  \n> Where it is not available from the underlying platform, Codat will return these as times local to the business whose data has been synced.',
      }),
    ),
  }),
  getProfitAndLossParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
  }),
  getProfitAndLossQuery: t.Object({
    periodLength: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    periodsToCompare: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    startMonth: t.Optional(
      t.String({
        examples: ['2022-10-23T00:00:00Z'],
        title: 'Date time',
        description:
          'In Codat\'s data model, dates and times are represented using the <a class="external" href="https://en.wikipedia.org/wiki/ISO_8601" target="_blank">ISO 8601 standard</a>. Date and time fields are formatted as strings; for example:\n\n```\n2020-10-08T22:40:50Z\n2021-01-01T00:00:00\n```\n\n\n\nWhen syncing data that contains `DateTime` fields from Codat, make sure you support the following cases when reading time information:\n\n- Coordinated Universal Time (UTC): `2021-11-15T06:00:00Z`\n- Unqualified local time: `2021-11-15T01:00:00`\n- UTC time offsets: `2021-11-15T01:00:00-05:00`\n\n> Time zones\n> \n> Not all dates from Codat will contain information about time zones.  \n> Where it is not available from the underlying platform, Codat will return these as times local to the business whose data has been synced.',
      }),
    ),
  }),
  getCompanyInfoParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
  }),
  postSyncInfoParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
  }),
  listInvoicesParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
  }),
  listInvoicesQuery: t.Object({
    page: t.Integer({
      format: 'int32',
      minimum: 0,
      maximum: 2147483647,
      examples: [1],
      default: 1,
    }),
    pageSize: t.Optional(
      t.Integer({ format: 'int32', minimum: 1, maximum: 5000, examples: [100], default: 100 }),
    ),
    query: t.Optional(t.String()),
    orderBy: t.Optional(t.String({ examples: ['-modifiedDate'] })),
  }),
  getInvoiceParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
    invoiceId: t.String({ format: 'uuid', examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'] }),
  }),
  DownloadInvoicePdfParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
    invoiceId: t.String({ format: 'uuid', examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'] }),
  }),
  listItemsParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
  }),
  listItemsQuery: t.Object({
    page: t.Integer({
      format: 'int32',
      minimum: 0,
      maximum: 2147483647,
      examples: [1],
      default: 1,
    }),
    pageSize: t.Optional(
      t.Integer({ format: 'int32', minimum: 1, maximum: 5000, examples: [100], default: 100 }),
    ),
    query: t.Optional(t.String()),
    orderBy: t.Optional(t.String({ examples: ['-modifiedDate'] })),
  }),
  getItemParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
    itemId: t.String(),
  }),
  listJournalEntriesParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
  }),
  listJournalEntriesQuery: t.Object({
    page: t.Integer({
      format: 'int32',
      minimum: 0,
      maximum: 2147483647,
      examples: [1],
      default: 1,
    }),
    pageSize: t.Optional(
      t.Integer({ format: 'int32', minimum: 1, maximum: 5000, examples: [100], default: 100 }),
    ),
    query: t.Optional(t.String()),
    orderBy: t.Optional(t.String({ examples: ['-modifiedDate'] })),
  }),
  getJournalEntryParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
    journalEntryId: t.String(),
  }),
  listJournalsParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
  }),
  listJournalsQuery: t.Object({
    page: t.Integer({
      format: 'int32',
      minimum: 0,
      maximum: 2147483647,
      examples: [1],
      default: 1,
    }),
    pageSize: t.Optional(
      t.Integer({ format: 'int32', minimum: 1, maximum: 5000, examples: [100], default: 100 }),
    ),
    query: t.Optional(t.String()),
    orderBy: t.Optional(t.String({ examples: ['-modifiedDate'] })),
  }),
  getJournalParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
    journalId: t.String(),
  }),
  listPaymentMethodsParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
  }),
  listPaymentMethodsQuery: t.Object({
    page: t.Integer({
      format: 'int32',
      minimum: 0,
      maximum: 2147483647,
      examples: [1],
      default: 1,
    }),
    pageSize: t.Optional(
      t.Integer({ format: 'int32', minimum: 1, maximum: 5000, examples: [100], default: 100 }),
    ),
    query: t.Optional(t.String()),
    orderBy: t.Optional(t.String({ examples: ['-modifiedDate'] })),
  }),
  getPaymentMethodParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
    paymentMethodId: t.String(),
  }),
  listPaymentsParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
  }),
  listPaymentsQuery: t.Object({
    page: t.Integer({
      format: 'int32',
      minimum: 0,
      maximum: 2147483647,
      examples: [1],
      default: 1,
    }),
    pageSize: t.Optional(
      t.Integer({ format: 'int32', minimum: 1, maximum: 5000, examples: [100], default: 100 }),
    ),
    query: t.Optional(t.String()),
    orderBy: t.Optional(t.String({ examples: ['-modifiedDate'] })),
  }),
  getPaymentParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
    paymentId: t.String(),
  }),
  listPurchaseOrdersParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
  }),
  listPurchaseOrdersQuery: t.Object({
    page: t.Integer({
      format: 'int32',
      minimum: 0,
      maximum: 2147483647,
      examples: [1],
      default: 1,
    }),
    pageSize: t.Optional(
      t.Integer({ format: 'int32', minimum: 1, maximum: 5000, examples: [100], default: 100 }),
    ),
    query: t.Optional(t.String()),
    orderBy: t.Optional(t.String({ examples: ['-modifiedDate'] })),
  }),
  getPurchaseOrderParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
    purchaseOrderId: t.String(),
  }),
  listSalesOrdersParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
  }),
  listSalesOrdersQuery: t.Object({
    page: t.Integer({
      format: 'int32',
      minimum: 0,
      maximum: 2147483647,
      examples: [1],
      default: 1,
    }),
    pageSize: t.Optional(
      t.Integer({ format: 'int32', minimum: 1, maximum: 5000, examples: [100], default: 100 }),
    ),
    query: t.Optional(t.String()),
    orderBy: t.Optional(t.String({ examples: ['-modifiedDate'] })),
  }),
  getSalesOrderParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
    salesOrderId: t.String(),
  }),
  listSuppliersParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
  }),
  listSuppliersQuery: t.Object({
    page: t.Integer({
      format: 'int32',
      minimum: 0,
      maximum: 2147483647,
      examples: [1],
      default: 1,
    }),
    pageSize: t.Optional(
      t.Integer({ format: 'int32', minimum: 1, maximum: 5000, examples: [100], default: 100 }),
    ),
    query: t.Optional(t.String()),
    orderBy: t.Optional(t.String({ examples: ['-modifiedDate'] })),
  }),
  getSupplierParams: t.Object({
    supplierId: t.String({ examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'] }),
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
  }),
  listTaxRatesParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
  }),
  listTaxRatesQuery: t.Object({
    page: t.Integer({
      format: 'int32',
      minimum: 0,
      maximum: 2147483647,
      examples: [1],
      default: 1,
    }),
    pageSize: t.Optional(
      t.Integer({ format: 'int32', minimum: 1, maximum: 5000, examples: [100], default: 100 }),
    ),
    query: t.Optional(t.String()),
    orderBy: t.Optional(t.String({ examples: ['-modifiedDate'] })),
  }),
  getTaxRateParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
    taxRateId: t.String(),
  }),
  listTrackingCategoriesParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
  }),
  listTrackingCategoriesQuery: t.Object({
    page: t.Integer({
      format: 'int32',
      minimum: 0,
      maximum: 2147483647,
      examples: [1],
      default: 1,
    }),
    pageSize: t.Optional(
      t.Integer({ format: 'int32', minimum: 1, maximum: 5000, examples: [100], default: 100 }),
    ),
    query: t.Optional(t.String()),
    orderBy: t.Optional(t.String({ examples: ['-modifiedDate'] })),
  }),
  getTrackingCategoryParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
    trackingCategoryId: t.String(),
  }),
  getAgedCreditorsReportParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
  }),
  getAgedCreditorsReportQuery: t.Object({
    reportDate: t.Optional(t.Date({ examples: ['2022-12-31'] })),
    numberOfPeriods: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, examples: [12] }),
    ),
    periodLengthDays: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, examples: [30] }),
    ),
  }),
  isAgedCreditorsReportAvailableParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
  }),
  isAgedCreditorsReportAvailableResponse200: t.Boolean(),
  getAgedDebtorsReportParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
  }),
  getAgedDebtorsReportQuery: t.Object({
    reportDate: t.Optional(t.Date({ examples: ['2022-12-31'] })),
    numberOfPeriods: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, examples: [12] }),
    ),
    periodLengthDays: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, examples: [30] }),
    ),
  }),
  isAgedDebtorReportAvailableParams: t.Object({
    companyId: t.String({
      format: 'uuid',
      examples: ['8a210b68-6988-11ed-a1eb-0242ac120002'],
      description: 'Unique identifier for your SMB in Codat.',
    }),
  }),
  isAgedDebtorReportAvailableResponse200: t.Boolean(),
} as const

export type CompaniesModel = {
  [k in keyof typeof CompaniesModel]: UnwrapSchema<(typeof CompaniesModel)[k]>
}
