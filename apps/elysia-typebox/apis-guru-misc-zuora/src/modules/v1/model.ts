import { t, type UnwrapSchema } from 'elysia'

export const V1Model = {
  GET_AllAccountingCodesQuery: t.Object({
    pageSize: t.Optional(t.Integer({ maximum: 300, default: 300 })),
  }),
  GET_AllAccountingCodesHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  POST_AccountingCodeHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  GET_AccountingCodeParams: t.Object({ 'ac-id': t.String() }),
  GET_AccountingCodeHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  PUT_AccountingCodeParams: t.Object({ 'ac-id': t.String() }),
  PUT_AccountingCodeHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  DELETE_AccountingCodeParams: t.Object({ 'ac-id': t.String() }),
  DELETE_AccountingCodeHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  PUT_ActivateAccountingCodeParams: t.Object({ 'ac-id': t.String() }),
  PUT_ActivateAccountingCodeHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  PUT_DeactivateAccountingCodeParams: t.Object({ 'ac-id': t.String() }),
  PUT_DeactivateAccountingCodeHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  GET_AllAccountingPeriodsQuery: t.Object({
    pageSize: t.Optional(t.Integer({ maximum: 300, default: 300 })),
  }),
  GET_AllAccountingPeriodsHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  POST_AccountingPeriodHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  GET_AccountingPeriodParams: t.Object({ 'ap-id': t.String() }),
  GET_AccountingPeriodHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  PUT_UpdateAccountingPeriodParams: t.Object({ 'ap-id': t.String() }),
  PUT_UpdateAccountingPeriodHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  DELETE_AccountingPeriodParams: t.Object({ 'ap-id': t.String() }),
  DELETE_AccountingPeriodHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  PUT_CloseAccountingPeriodParams: t.Object({ 'ap-id': t.String() }),
  PUT_CloseAccountingPeriodHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  PUT_PendingCloseAccountingPeriodParams: t.Object({ 'ap-id': t.String() }),
  PUT_PendingCloseAccountingPeriodHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  PUT_ReopenAccountingPeriodParams: t.Object({ 'ap-id': t.String() }),
  PUT_ReopenAccountingPeriodHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  PUT_RunTrialBalanceParams: t.Object({ 'ap-id': t.String() }),
  PUT_RunTrialBalanceHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  POST_AccountHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-version': t.Optional(t.String()),
  }),
  POST_BillingDocumentFilesDeletionJobHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  GET_BillingDocumentFilesDeletionJobParams: t.Object({ jobId: t.String() }),
  GET_BillingDocumentFilesDeletionJobHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  GET_AccountParams: t.Object({ 'account-key': t.String() }),
  GET_AccountHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  PUT_AccountParams: t.Object({ 'account-key': t.String() }),
  PUT_AccountHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  GET_AccountSummaryParams: t.Object({ 'account-key': t.String() }),
  GET_AccountSummaryHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  POST_GenerateBillingDocumentsParams: t.Object({ id: t.String() }),
  POST_GenerateBillingDocumentsHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  Action_POSTamendQuery: t.Object({
    rejectUnknownFields: t.Optional(t.Boolean({ default: false })),
  }),
  Action_POSTamendHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'x-zuora-wsdl-version': t.Optional(t.String({ default: 79 })),
  }),
  Action_POSTcreateQuery: t.Object({
    rejectUnknownFields: t.Optional(t.Boolean({ default: false })),
  }),
  Action_POSTcreateHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'x-zuora-wsdl-version': t.Optional(t.String({ default: 79 })),
  }),
  Action_POSTdeleteQuery: t.Object({
    rejectUnknownFields: t.Optional(t.Boolean({ default: false })),
  }),
  Action_POSTdeleteHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'x-zuora-wsdl-version': t.Optional(t.String({ default: 79 })),
  }),
  Action_POSTexecuteQuery: t.Object({
    rejectUnknownFields: t.Optional(t.Boolean({ default: false })),
  }),
  Action_POSTexecuteHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'x-zuora-wsdl-version': t.Optional(t.String({ default: 79 })),
  }),
  Action_POSTgenerateQuery: t.Object({
    rejectUnknownFields: t.Optional(t.Boolean({ default: false })),
  }),
  Action_POSTgenerateHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'x-zuora-wsdl-version': t.Optional(t.String({ default: 79 })),
  }),
  Action_POSTqueryQuery: t.Object({
    rejectUnknownFields: t.Optional(t.Boolean({ default: false })),
  }),
  Action_POSTqueryHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'x-zuora-wsdl-version': t.Optional(t.String({ default: 79 })),
  }),
  Action_POSTqueryMoreQuery: t.Object({
    rejectUnknownFields: t.Optional(t.Boolean({ default: false })),
  }),
  Action_POSTqueryMoreHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'x-zuora-wsdl-version': t.Optional(t.String({ default: 79 })),
  }),
  Action_POSTsubscribeQuery: t.Object({
    rejectUnknownFields: t.Optional(t.Boolean({ default: false })),
  }),
  Action_POSTsubscribeHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'x-zuora-wsdl-version': t.Optional(t.String({ default: 79 })),
  }),
  Action_POSTupdateQuery: t.Object({
    rejectUnknownFields: t.Optional(t.Boolean({ default: false })),
  }),
  Action_POSTupdateHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'x-zuora-wsdl-version': t.Optional(t.String({ default: 79 })),
  }),
  GET_AmendmentsBySubscriptionIDParams: t.Object({ 'subscription-id': t.String() }),
  GET_AmendmentsBySubscriptionIDHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  GET_AmendmentsByKeyParams: t.Object({ 'amendment-key': t.String() }),
  GET_AmendmentsByKeyHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  GET_JobStatusAndResponseParams: t.Object({ jobId: t.String() }),
  GET_JobStatusAndResponseHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  POST_CreateOrderAsynchronouslyQuery: t.Object({
    returnIds: t.Optional(t.Boolean({ default: false })),
  }),
  POST_CreateOrderAsynchronouslyHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-version': t.Optional(t.String()),
  }),
  POST_PreviewOrderAsynchronouslyHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  POST_AttachmentsQuery: t.Object({
    description: t.Optional(t.String()),
    associatedObjectType: t.UnionEnum(
      ['Account', 'Invoice', 'Subscription', 'CreditMemo', 'DebitMemo'],
      { default: undefined },
    ),
    associatedObjectKey: t.String(),
  }),
  POST_AttachmentsHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  POST_AttachmentsBody: t.Form({
    file: t.File({
      description:
        'The file to be attached. Files with the following extensions are supported: .pdf, .csv, .png, .xlsx, .xls, .doc, .docx, .msg, .jpg, .txt, .htm, .html, .eml, .pptx, .gif, .rtf, .xml, .jpeg, .log, .cls\n\nThe maximum file size is 4 MB.\n',
    }),
  }),
  GET_AttachmentsParams: t.Object({ 'attachment-id': t.String() }),
  GET_AttachmentsHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  PUT_AttachmentsParams: t.Object({ 'attachment-id': t.String() }),
  PUT_AttachmentsHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  DELETE_AttachmentsParams: t.Object({ 'attachment-id': t.String() }),
  DELETE_AttachmentsHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  GET_AttachmentsListParams: t.Object({
    'object-type': t.UnionEnum(['account', 'invoice', 'subscription', 'creditmemo', 'debitmemo'], {
      default: undefined,
    }),
    'object-key': t.String(),
  }),
  GET_AttachmentsListQuery: t.Object({
    pageSize: t.Optional(t.Integer({ maximum: 40, default: 20 })),
  }),
  GET_AttachmentsListHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  POST_EmailBillingDocumentsfromBillRunParams: t.Object({ billRunId: t.String() }),
  POST_EmailBillingDocumentsfromBillRunHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  GET_BillingDocumentsQuery: t.Object({
    pageSize: t.Optional(t.Integer({ maximum: 40, default: 20 })),
    accountId: t.String({ format: 'uuid' }),
    documentDate: t.Optional(t.Date()),
    status: t.Optional(
      t.UnionEnum(['Draft', 'Posted', 'Canceled', 'Error'], { default: undefined }),
    ),
    sort: t.Optional(t.String()),
  }),
  GET_BillingDocumentsHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  POST_BillingPreviewRunHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  GET_BillingPreviewRunParams: t.Object({ billingPreviewRunId: t.String() }),
  GET_BillingPreviewRunHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  POST_MassUpdaterHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  POST_MassUpdaterBody: t.Form({
    file: t.File({
      description:
        'File containing data about the mass action you want to perform. The file requirements are the same as when uploading a file through the Mass Updater in the Zuora UI. The file must be a `.csv` file or a zipped `.csv` file.\n\nThe maximum file size is 4 MB.\n\nThe data in the file must be formatted according to the mass action type you want to perform.\n',
    }),
    params: t.String({
      description:
        'Container for the following fields. You must format this parameter as a JSON object.\n\n* `actionType` (string, **Required**) - Type of mass action you want to perform. The following mass actions are supported: `UpdateAccountingCode`, `CreateRevenueSchedule`, `UpdateRevenueSchedule`, `DeleteRevenueSchedule`, `ImportFXRate`, and `MPU`.\n\n* `checksum` (string) - An MD5 checksum that is used to validate the integrity of\n  the uploaded file. The checksum is a 32-character string.\n',
    }),
  }),
  GET_MassUpdaterParams: t.Object({ 'bulk-key': t.String() }),
  GET_MassUpdaterHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  PUT_MassUpdaterParams: t.Object({ 'bulk-key': t.String() }),
  PUT_MassUpdaterHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  GET_ProductParams: t.Object({ 'product-id': t.String() }),
  GET_ProductHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-version': t.Optional(t.String()),
  }),
  GET_CatalogQuery: t.Object({
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    pageSize: t.Optional(t.Integer({ maximum: 40, default: 10 })),
  }),
  GET_CatalogHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-version': t.Optional(t.String()),
  }),
  POST_CatalogParams: t.Object({ 'product-id': t.String() }),
  POST_CatalogHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  GET_CRSByChargeIDParams: t.Object({ 'charge-key': t.String() }),
  GET_CRSByChargeIDHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  GET_CRSByCRSNumberParams: t.Object({ 'crs-number': t.String() }),
  GET_CRSByCRSNumberHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  POST_ConnectionsHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
    apiaccesskeyid: t.String(),
    apisecretaccesskey: t.String(),
    'content-type': t.String(),
  }),
  PUT_ScrubContactParams: t.Object({ contactId: t.String() }),
  PUT_ScrubContactHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  GET_CreditMemosQuery: t.Object({
    pageSize: t.Optional(t.Integer({ maximum: 40, default: 20 })),
    accountId: t.Optional(t.String()),
    amount: t.Optional(t.Number({ format: 'double' })),
    appliedAmount: t.Optional(t.Number({ format: 'double' })),
    autoApplyUponPosting: t.Optional(t.Boolean()),
    createdById: t.Optional(t.String()),
    createdDate: t.Optional(t.Date()),
    creditMemoDate: t.Optional(t.Date()),
    currency: t.Optional(t.String()),
    excludeFromAutoApplyRules: t.Optional(t.Boolean()),
    number: t.Optional(t.String()),
    referredInvoiceId: t.Optional(t.String()),
    refundAmount: t.Optional(t.Number({ format: 'double' })),
    status: t.Optional(
      t.UnionEnum(
        ['Draft', 'Posted', 'Canceled', 'Error', 'PendingForTax', 'Generating', 'CancelInProgress'],
        { default: undefined },
      ),
    ),
    targetDate: t.Optional(t.Date()),
    taxAmount: t.Optional(t.Number({ format: 'double' })),
    totalTaxExemptAmount: t.Optional(t.Number({ format: 'double' })),
    transferredToAccounting: t.Optional(
      t.UnionEnum(['Processing', 'Yes', 'No', 'Error', 'Ignore'], { default: undefined }),
    ),
    unappliedAmount: t.Optional(t.Number({ format: 'double' })),
    updatedById: t.Optional(t.String()),
    updatedDate: t.Optional(t.Date()),
    sort: t.Optional(t.String()),
  }),
  GET_CreditMemosHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  POST_CreditMemoFromPrpcHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-version': t.Optional(t.String()),
  }),
  GET_CreditMemoParams: t.Object({ creditMemoId: t.String() }),
  GET_CreditMemoHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  PUT_UpdateCreditMemoParams: t.Object({ creditMemoId: t.String() }),
  PUT_UpdateCreditMemoHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  DELETE_CreditMemoParams: t.Object({ creditMemoId: t.String() }),
  DELETE_CreditMemoHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  PUT_ApplyCreditMemoParams: t.Object({ creditMemoId: t.String() }),
  PUT_ApplyCreditMemoHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  PUT_CancelCreditMemoParams: t.Object({ creditMemoId: t.String() }),
  PUT_CancelCreditMemoHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  POST_EmailCreditMemoParams: t.Object({ creditMemoId: t.String() }),
  POST_EmailCreditMemoHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  POST_UploadFileForCreditMemoParams: t.Object({ creditMemoId: t.String() }),
  POST_UploadFileForCreditMemoHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  POST_UploadFileForCreditMemoBody: t.Form({
    file: t.Optional(t.File({ description: 'The PDF file to upload for the credit memo.\n' })),
  }),
  GET_CreditMemoItemsParams: t.Object({ creditMemoId: t.String() }),
  GET_CreditMemoItemsQuery: t.Object({
    pageSize: t.Optional(t.Integer({ maximum: 40, default: 20 })),
    amount: t.Optional(t.Number({ format: 'double' })),
    appliedAmount: t.Optional(t.Number({ format: 'double' })),
    createdById: t.Optional(t.String()),
    createdDate: t.Optional(t.Date()),
    id: t.Optional(t.String()),
    refundAmount: t.Optional(t.Number({ format: 'double' })),
    serviceEndDate: t.Optional(t.Date()),
    serviceStartDate: t.Optional(t.Date()),
    sku: t.Optional(t.String()),
    skuName: t.Optional(t.String()),
    sourceItemId: t.Optional(t.String()),
    subscriptionId: t.Optional(t.String()),
    updatedById: t.Optional(t.String()),
    updatedDate: t.Optional(t.Date()),
    sort: t.Optional(t.String()),
  }),
  GET_CreditMemoItemsHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-version': t.Optional(t.String()),
  }),
  GET_CreditMemoItemParams: t.Object({ cmitemid: t.String(), creditMemoId: t.String() }),
  GET_CreditMemoItemHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-version': t.Optional(t.String()),
  }),
  GET_TaxationItemsOfCreditMemoItemParams: t.Object({
    cmitemid: t.String(),
    creditMemoId: t.String(),
  }),
  GET_TaxationItemsOfCreditMemoItemQuery: t.Object({
    pageSize: t.Optional(t.Integer({ maximum: 40, default: 20 })),
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
  }),
  GET_TaxationItemsOfCreditMemoItemHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  GET_CreditMemoPartsParams: t.Object({ creditMemoId: t.String() }),
  GET_CreditMemoPartsQuery: t.Object({
    pageSize: t.Optional(t.Integer({ maximum: 40, default: 20 })),
  }),
  GET_CreditMemoPartsHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  GET_CreditMemoPartParams: t.Object({ partid: t.String(), creditMemoId: t.String() }),
  GET_CreditMemoPartHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  GET_CreditMemoItemPartsParams: t.Object({ partid: t.String(), creditMemoId: t.String() }),
  GET_CreditMemoItemPartsQuery: t.Object({
    pageSize: t.Optional(t.Integer({ maximum: 40, default: 20 })),
  }),
  GET_CreditMemoItemPartsHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  GET_CreditMemoItemPartParams: t.Object({
    partid: t.String(),
    itempartid: t.String(),
    creditMemoId: t.String(),
  }),
  GET_CreditMemoItemPartHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  POST_CreditMemoPDFParams: t.Object({ creditMemoId: t.String() }),
  POST_CreditMemoPDFHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  PUT_PostCreditMemoParams: t.Object({ creditMemoId: t.String() }),
  PUT_PostCreditMemoHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  POST_CM_TaxationItemsParams: t.Object({ creditMemoId: t.String() }),
  POST_CM_TaxationItemsHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  PUT_UnapplyCreditMemoParams: t.Object({ creditMemoId: t.String() }),
  PUT_UnapplyCreditMemoHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  PUT_UnpostCreditMemoParams: t.Object({ creditMemoId: t.String() }),
  PUT_UnpostCreditMemoHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  POST_RefundCreditMemoParams: t.Object({ creditMemoId: t.String() }),
  POST_RefundCreditMemoHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  GET_CustomExchangeRatesParams: t.Object({ currency: t.String() }),
  GET_CustomExchangeRatesQuery: t.Object({ startDate: t.String(), endDate: t.String() }),
  GET_CustomExchangeRatesHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  GET_DebitMemosQuery: t.Object({
    pageSize: t.Optional(t.Integer({ maximum: 40, default: 20 })),
    accountId: t.Optional(t.String()),
    amount: t.Optional(t.Number({ format: 'double' })),
    balance: t.Optional(t.Number({ format: 'double' })),
    beAppliedAmount: t.Optional(t.Number({ format: 'double' })),
    createdById: t.Optional(t.String()),
    createdDate: t.Optional(t.Date()),
    currency: t.Optional(t.String()),
    debitMemoDate: t.Optional(t.Date()),
    dueDate: t.Optional(t.Date()),
    number: t.Optional(t.String()),
    referredInvoiceId: t.Optional(t.String()),
    status: t.Optional(
      t.UnionEnum(
        ['Draft', 'Posted', 'Canceled', 'Error', 'PendingForTax', 'Generating', 'CancelInProgress'],
        { default: undefined },
      ),
    ),
    targetDate: t.Optional(t.Date()),
    taxAmount: t.Optional(t.Number({ format: 'double' })),
    totalTaxExemptAmount: t.Optional(t.Number({ format: 'double' })),
    updatedById: t.Optional(t.String()),
    updatedDate: t.Optional(t.Date()),
    sort: t.Optional(t.String()),
  }),
  GET_DebitMemosHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  PUT_BatchUpdateDebitMemosHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  POST_DebitMemoFromPrpcHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-version': t.Optional(t.String()),
  }),
  GET_DebitMemoParams: t.Object({ debitMemoId: t.String() }),
  GET_DebitMemoHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  PUT_DebitMemoParams: t.Object({ debitMemoId: t.String() }),
  PUT_DebitMemoHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  DELETE_DebitMemoParams: t.Object({ debitMemoId: t.String() }),
  DELETE_DebitMemoHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  GET_DebitMemoApplicationPartsParams: t.Object({ debitMemoId: t.String() }),
  GET_DebitMemoApplicationPartsHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  PUT_CancelDebitMemoParams: t.Object({ debitMemoId: t.String() }),
  PUT_CancelDebitMemoHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  POST_DebitMemoCollectParams: t.Object({ debitMemoId: t.String() }),
  POST_DebitMemoCollectHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  POST_EmailDebitMemoParams: t.Object({ debitMemoId: t.String() }),
  POST_EmailDebitMemoHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  POST_UploadFileForDebitMemoParams: t.Object({ debitMemoId: t.String() }),
  POST_UploadFileForDebitMemoHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  POST_UploadFileForDebitMemoBody: t.Form({
    file: t.Optional(t.File({ description: 'The PDF file to upload for the debit memo.\n' })),
  }),
  GET_DebitMemoItemsParams: t.Object({ debitMemoId: t.String() }),
  GET_DebitMemoItemsQuery: t.Object({
    pageSize: t.Optional(t.Integer({ maximum: 40, default: 20 })),
    amount: t.Optional(t.Number({ format: 'double' })),
    beAppliedAmount: t.Optional(t.Number({ format: 'double' })),
    createdById: t.Optional(t.String()),
    createdDate: t.Optional(t.Date()),
    id: t.Optional(t.String()),
    serviceEndDate: t.Optional(t.Date()),
    serviceStartDate: t.Optional(t.Date()),
    sku: t.Optional(t.String()),
    skuName: t.Optional(t.String()),
    sourceItemId: t.Optional(t.String()),
    subscriptionId: t.Optional(t.String()),
    updatedById: t.Optional(t.String()),
    updatedDate: t.Optional(t.Date()),
    sort: t.Optional(t.String()),
  }),
  GET_DebitMemoItemsHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-version': t.Optional(t.String()),
  }),
  GET_DebitMemoItemParams: t.Object({ dmitemid: t.String(), debitMemoId: t.String() }),
  GET_DebitMemoItemHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-version': t.Optional(t.String()),
  }),
  GET_TaxationItemsOfDebitMemoItemParams: t.Object({
    dmitemid: t.String(),
    debitMemoId: t.String(),
  }),
  GET_TaxationItemsOfDebitMemoItemQuery: t.Object({
    pageSize: t.Optional(t.Integer({ maximum: 40, default: 20 })),
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
  }),
  GET_TaxationItemsOfDebitMemoItemHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  POST_DebitMemoPDFParams: t.Object({ debitMemoId: t.String() }),
  POST_DebitMemoPDFHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  PUT_PostDebitMemoParams: t.Object({ debitMemoId: t.String() }),
  PUT_PostDebitMemoHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  POST_DM_TaxationItemsParams: t.Object({ debitMemoId: t.String() }),
  POST_DM_TaxationItemsHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  PUT_UnpostDebitMemoParams: t.Object({ debitMemoId: t.String() }),
  PUT_UnpostDebitMemoHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  GET_DescribeParams: t.Object({ object: t.String() }),
  GET_DescribeHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  POST_DocumentPropertiesHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  PUT_DocumentPropertiesParams: t.Object({ documentPropertiesId: t.String() }),
  PUT_DocumentPropertiesHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  DELETE_DocumentPropertiesParams: t.Object({ documentPropertiesId: t.String() }),
  DELETE_DocumentPropertiesHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  GET_DocumentProperiesParams: t.Object({
    documentPropertiesId: t.UnionEnum(['Invoice', 'CreditMemo', 'DebitMemo'], {
      default: undefined,
    }),
    documentId: t.String(),
  }),
  GET_DocumentProperiesHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  GET_EntitiesQuery: t.Object({ provisioned: t.Optional(t.String()) }),
  GET_EntitiesHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  POST_EntitiesHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  GET_EntityByIdParams: t.Object({ id: t.String() }),
  GET_EntityByIdHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  PUT_EntitiesParams: t.Object({ id: t.String() }),
  PUT_EntitiesHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  DELETE_EntitiesParams: t.Object({ id: t.String() }),
  DELETE_EntitiesHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  PUT_ProvisionEntityParams: t.Object({ id: t.String() }),
  PUT_ProvisionEntityHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  GET_EntityConnectionsQuery: t.Object({
    pageSize: t.Optional(t.Integer({ maximum: 300, default: 30 })),
    type: t.Optional(t.UnionEnum(['inbound', 'outbound'], { default: undefined })),
  }),
  GET_EntityConnectionsHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  POST_EntityConnectionsHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  PUT_EntityConnectionsAcceptParams: t.Object({ 'connection-id': t.String() }),
  PUT_EntityConnectionsAcceptHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  PUT_EntityConnectionsDenyParams: t.Object({ 'connection-id': t.String() }),
  PUT_EntityConnectionsDenyHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  PUT_EntityConnectionsDisconnectParams: t.Object({ 'connection-id': t.String() }),
  PUT_EntityConnectionsDisconnectHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  GET_FilesParams: t.Object({ 'file-id': t.String() }),
  GET_FilesHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  POST_ReversePaymentParams: t.Object({ 'payment-id': t.String() }),
  POST_ReversePaymentHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  POST_RejectPaymentParams: t.Object({ 'payment-id': t.String() }),
  POST_RejectPaymentHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  POST_SettlePaymentParams: t.Object({ 'payment-id': t.String() }),
  POST_SettlePaymentHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  POST_HMACSignaturesHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  Get_HostedPagesQuery: t.Object({ versionNumber: t.Optional(t.String()) }),
  Get_HostedPagesHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  PUT_BatchUpdateInvoicesHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  POST_StandaloneInvoiceHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  PUT_UpdateInvoiceParams: t.Object({ invoiceId: t.String() }),
  PUT_UpdateInvoiceHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  GET_InvoiceApplicationPartsParams: t.Object({ invoiceId: t.String() }),
  GET_InvoiceApplicationPartsHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  POST_CreditMemoFromInvoiceParams: t.Object({ invoiceId: t.String() }),
  POST_CreditMemoFromInvoiceHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-version': t.Optional(t.String()),
  }),
  POST_DebitMemoFromInvoiceParams: t.Object({ invoiceId: t.String() }),
  POST_DebitMemoFromInvoiceHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-version': t.Optional(t.String()),
  }),
  POST_EmailInvoiceParams: t.Object({ invoiceId: t.String() }),
  POST_EmailInvoiceHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  GET_InvoiceFilesParams: t.Object({ invoiceId: t.String() }),
  GET_InvoiceFilesQuery: t.Object({
    pageSize: t.Optional(t.Integer({ maximum: 40, default: 20 })),
  }),
  GET_InvoiceFilesHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  POST_UploadFileForInvoiceParams: t.Object({ invoiceId: t.String() }),
  POST_UploadFileForInvoiceHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  POST_UploadFileForInvoiceBody: t.Form({
    file: t.Optional(t.File({ description: 'The PDF file to upload for the invoice.\n' })),
  }),
  GET_InvoiceItemsParams: t.Object({ invoiceId: t.String() }),
  GET_InvoiceItemsQuery: t.Object({
    pageSize: t.Optional(t.Integer({ maximum: 40, default: 20 })),
  }),
  GET_InvoiceItemsHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  GET_TaxationItemsOfInvoiceItemParams: t.Object({ invoiceId: t.String(), itemId: t.String() }),
  GET_TaxationItemsOfInvoiceItemQuery: t.Object({
    pageSize: t.Optional(t.Integer({ maximum: 40, default: 20 })),
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
  }),
  GET_TaxationItemsOfInvoiceItemHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  PUT_ReverseInvoiceParams: t.Object({ invoiceId: t.String() }),
  PUT_ReverseInvoiceHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  PUT_WriteOffInvoiceParams: t.Object({ invoiceId: t.String() }),
  PUT_WriteOffInvoiceHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  POST_SummaryJournalEntryHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  GET_AllSummaryJournalEntriesParams: t.Object({ 'jr-number': t.String() }),
  GET_AllSummaryJournalEntriesQuery: t.Object({
    pageSize: t.Optional(t.Integer({ maximum: 300, default: 8 })),
  }),
  GET_AllSummaryJournalEntriesHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  GET_SummaryJournalEntryParams: t.Object({ 'je-number': t.String() }),
  GET_SummaryJournalEntryHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  DELETE_SummaryJournalEntryParams: t.Object({ 'je-number': t.String() }),
  DELETE_SummaryJournalEntryHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  PUT_BasicSummaryJournalEntryParams: t.Object({ 'je-number': t.String() }),
  PUT_BasicSummaryJournalEntryHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  PUT_SummaryJournalEntryParams: t.Object({ 'je-number': t.String() }),
  PUT_SummaryJournalEntryHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  POST_JournalRunHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  GET_JournalRunParams: t.Object({ 'jr-number': t.String() }),
  GET_JournalRunHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  DELETE_JournalRunParams: t.Object({ 'jr-number': t.String() }),
  DELETE_JournalRunHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  PUT_JournalRunParams: t.Object({ 'jr-number': t.String() }),
  PUT_JournalRunHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  GET_CalloutHistoryQuery: t.Object({
    pageSize: t.Optional(t.Integer({ maximum: 40, default: 20 })),
    endTime: t.Optional(t.Date()),
    startTime: t.Optional(t.Date()),
    objectId: t.Optional(t.String()),
    failedOnly: t.Optional(t.Boolean()),
    eventCategory: t.Optional(t.String()),
    includeResponseContent: t.Optional(t.Boolean()),
  }),
  GET_CalloutHistoryHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  GET_EmailHistoryQuery: t.Object({
    pageSize: t.Optional(t.Integer({ maximum: 40, default: 20 })),
    endTime: t.Optional(t.Date()),
    startTime: t.Optional(t.Date()),
    objectId: t.Optional(t.String()),
    failedOnly: t.Optional(t.Boolean()),
    eventCategory: t.Optional(t.String()),
  }),
  GET_EmailHistoryHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  Object_POSTAccountQuery: t.Object({
    rejectUnknownFields: t.Optional(t.Boolean({ default: false })),
  }),
  Object_POSTAccountHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  Object_GETAccountParams: t.Object({ id: t.String() }),
  Object_GETAccountQuery: t.Object({ fields: t.Optional(t.String()) }),
  Object_GETAccountHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  Object_PUTAccountParams: t.Object({ id: t.String() }),
  Object_PUTAccountQuery: t.Object({
    rejectUnknownFields: t.Optional(t.Boolean({ default: false })),
  }),
  Object_PUTAccountHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  Object_DELETEAccountParams: t.Object({ id: t.String() }),
  Object_DELETEAccountHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  Object_GETAmendmentParams: t.Object({ id: t.String() }),
  Object_GETAmendmentQuery: t.Object({ fields: t.Optional(t.String()) }),
  Object_GETAmendmentHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  Object_PUTAmendmentParams: t.Object({ id: t.String() }),
  Object_PUTAmendmentQuery: t.Object({
    rejectUnknownFields: t.Optional(t.Boolean({ default: false })),
  }),
  Object_PUTAmendmentHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  Object_DELETEAmendmentParams: t.Object({ id: t.String() }),
  Object_DELETEAmendmentHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  Object_POSTBillRunQuery: t.Object({
    rejectUnknownFields: t.Optional(t.Boolean({ default: false })),
  }),
  Object_POSTBillRunHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  Object_GETBillRunParams: t.Object({ id: t.String() }),
  Object_GETBillRunQuery: t.Object({ fields: t.Optional(t.String()) }),
  Object_GETBillRunHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  Object_PUTBillRunParams: t.Object({ id: t.String() }),
  Object_PUTBillRunQuery: t.Object({
    rejectUnknownFields: t.Optional(t.Boolean({ default: false })),
  }),
  Object_PUTBillRunHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  Object_DELETEBillRunParams: t.Object({ id: t.String() }),
  Object_DELETEBillRunHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  Object_GETCommunicationProfileParams: t.Object({ id: t.String() }),
  Object_GETCommunicationProfileQuery: t.Object({ fields: t.Optional(t.String()) }),
  Object_GETCommunicationProfileHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  Object_POSTContactQuery: t.Object({
    rejectUnknownFields: t.Optional(t.Boolean({ default: false })),
  }),
  Object_POSTContactHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  Object_GETContactParams: t.Object({ id: t.String() }),
  Object_GETContactQuery: t.Object({ fields: t.Optional(t.String()) }),
  Object_GETContactHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  Object_PUTContactParams: t.Object({ id: t.String() }),
  Object_PUTContactQuery: t.Object({
    rejectUnknownFields: t.Optional(t.Boolean({ default: false })),
  }),
  Object_PUTContactHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  Object_DELETEContactParams: t.Object({ id: t.String() }),
  Object_DELETEContactHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  Object_POSTCreditBalanceAdjustmentQuery: t.Object({
    rejectUnknownFields: t.Optional(t.Boolean({ default: false })),
  }),
  Object_POSTCreditBalanceAdjustmentHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  Object_GETCreditBalanceAdjustmentParams: t.Object({ id: t.String() }),
  Object_GETCreditBalanceAdjustmentQuery: t.Object({ fields: t.Optional(t.String()) }),
  Object_GETCreditBalanceAdjustmentHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  Object_PUTCreditBalanceAdjustmentParams: t.Object({ id: t.String() }),
  Object_PUTCreditBalanceAdjustmentQuery: t.Object({
    rejectUnknownFields: t.Optional(t.Boolean({ default: false })),
  }),
  Object_PUTCreditBalanceAdjustmentHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  Object_POSTExportQuery: t.Object({
    rejectUnknownFields: t.Optional(t.Boolean({ default: false })),
  }),
  Object_POSTExportHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  Object_GETExportParams: t.Object({ id: t.String() }),
  Object_GETExportQuery: t.Object({ fields: t.Optional(t.String()) }),
  Object_GETExportHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  Object_POSTFeatureQuery: t.Object({
    rejectUnknownFields: t.Optional(t.Boolean({ default: false })),
  }),
  Object_POSTFeatureHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  Object_GETFeatureParams: t.Object({ id: t.String() }),
  Object_GETFeatureQuery: t.Object({ fields: t.Optional(t.String()) }),
  Object_GETFeatureHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  Object_PUTFeatureParams: t.Object({ id: t.String() }),
  Object_PUTFeatureQuery: t.Object({
    rejectUnknownFields: t.Optional(t.Boolean({ default: false })),
  }),
  Object_PUTFeatureHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  Object_DELETEFeatureParams: t.Object({ id: t.String() }),
  Object_DELETEFeatureHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  Object_POSTImportQuery: t.Object({
    rejectUnknownFields: t.Optional(t.Boolean({ default: false })),
  }),
  Object_POSTImportHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  Object_POSTImportBody: t.Form({
    File: t.File({ description: 'The data to import.\n' }),
    ImportType: t.UnionEnum(
      [
        'Usage',
        'Payment',
        'Quote',
        'TaxationDetail',
        'UpdateAccountingCode',
        'CreateRevenueSchedule',
        'UpdateRevenueSchedule',
        'DeleteRevenueSchedule',
        'ImportFXRate',
      ],
      { description: 'The type of data to import.\n', default: undefined },
    ),
    Name: t.String({ description: 'A descriptive name for the import.\n' }),
  }),
  Object_GETImportParams: t.Object({ id: t.String() }),
  Object_GETImportQuery: t.Object({ fields: t.Optional(t.String()) }),
  Object_GETImportHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  Object_POSTInvoiceAdjustmentQuery: t.Object({
    rejectUnknownFields: t.Optional(t.Boolean({ default: false })),
  }),
  Object_POSTInvoiceAdjustmentHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  Object_GETInvoiceAdjustmentParams: t.Object({ id: t.String() }),
  Object_GETInvoiceAdjustmentQuery: t.Object({ fields: t.Optional(t.String()) }),
  Object_GETInvoiceAdjustmentHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  Object_PUTInvoiceAdjustmentParams: t.Object({ id: t.String() }),
  Object_PUTInvoiceAdjustmentQuery: t.Object({
    rejectUnknownFields: t.Optional(t.Boolean({ default: false })),
  }),
  Object_PUTInvoiceAdjustmentHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  Object_DELETEInvoiceAdjustmentParams: t.Object({ id: t.String() }),
  Object_DELETEInvoiceAdjustmentHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  Object_GETInvoiceItemAdjustmentParams: t.Object({ id: t.String() }),
  Object_GETInvoiceItemAdjustmentQuery: t.Object({ fields: t.Optional(t.String()) }),
  Object_GETInvoiceItemAdjustmentHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  Object_DELETEInvoiceItemAdjustmentParams: t.Object({ id: t.String() }),
  Object_DELETEInvoiceItemAdjustmentHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  Object_GETInvoiceItemParams: t.Object({ id: t.String() }),
  Object_GETInvoiceItemQuery: t.Object({ fields: t.Optional(t.String()) }),
  Object_GETInvoiceItemHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  Object_POSTInvoicePaymentQuery: t.Object({
    rejectUnknownFields: t.Optional(t.Boolean({ default: false })),
  }),
  Object_POSTInvoicePaymentHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  Object_GETInvoicePaymentParams: t.Object({ id: t.String() }),
  Object_GETInvoicePaymentQuery: t.Object({ fields: t.Optional(t.String()) }),
  Object_GETInvoicePaymentHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  Object_PUTInvoicePaymentParams: t.Object({ id: t.String() }),
  Object_PUTInvoicePaymentQuery: t.Object({
    rejectUnknownFields: t.Optional(t.Boolean({ default: false })),
  }),
  Object_PUTInvoicePaymentHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  Object_GETInvoiceSplitItemParams: t.Object({ id: t.String() }),
  Object_GETInvoiceSplitItemQuery: t.Object({ fields: t.Optional(t.String()) }),
  Object_GETInvoiceSplitItemHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  Object_GETInvoiceSplitParams: t.Object({ id: t.String() }),
  Object_GETInvoiceSplitQuery: t.Object({ fields: t.Optional(t.String()) }),
  Object_GETInvoiceSplitHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  Object_GETInvoiceParams: t.Object({ id: t.String() }),
  Object_GETInvoiceQuery: t.Object({ fields: t.Optional(t.String()) }),
  Object_GETInvoiceHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  Object_PUTInvoiceParams: t.Object({ id: t.String() }),
  Object_PUTInvoiceQuery: t.Object({
    rejectUnknownFields: t.Optional(t.Boolean({ default: false })),
  }),
  Object_PUTInvoiceHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  Object_DELETEInvoiceParams: t.Object({ id: t.String() }),
  Object_DELETEInvoiceHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  Object_POSTPaymentQuery: t.Object({
    rejectUnknownFields: t.Optional(t.Boolean({ default: false })),
  }),
  Object_POSTPaymentHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  Object_POSTPaymentMethodQuery: t.Object({
    rejectUnknownFields: t.Optional(t.Boolean({ default: false })),
  }),
  Object_POSTPaymentMethodHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  Object_GETPaymentMethodSnapshotParams: t.Object({ id: t.String() }),
  Object_GETPaymentMethodSnapshotQuery: t.Object({ fields: t.Optional(t.String()) }),
  Object_GETPaymentMethodSnapshotHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  Object_GETPaymentMethodTransactionLogParams: t.Object({ id: t.String() }),
  Object_GETPaymentMethodTransactionLogQuery: t.Object({ fields: t.Optional(t.String()) }),
  Object_GETPaymentMethodTransactionLogHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  Object_GETPaymentMethodParams: t.Object({ id: t.String() }),
  Object_GETPaymentMethodQuery: t.Object({ fields: t.Optional(t.String()) }),
  Object_GETPaymentMethodHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  Object_PUTPaymentMethodParams: t.Object({ id: t.String() }),
  Object_PUTPaymentMethodQuery: t.Object({
    rejectUnknownFields: t.Optional(t.Boolean({ default: false })),
  }),
  Object_PUTPaymentMethodHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  Object_DELETEPaymentMethodParams: t.Object({ id: t.String() }),
  Object_DELETEPaymentMethodHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  Object_GETPaymentTransactionLogParams: t.Object({ id: t.String() }),
  Object_GETPaymentTransactionLogHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  Object_GETPaymentParams: t.Object({ id: t.String() }),
  Object_GETPaymentHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  Object_PUTPaymentParams: t.Object({ id: t.String() }),
  Object_PUTPaymentQuery: t.Object({
    rejectUnknownFields: t.Optional(t.Boolean({ default: false })),
  }),
  Object_PUTPaymentHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  Object_DELETEPaymentParams: t.Object({ id: t.String() }),
  Object_DELETEPaymentHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  Object_POSTProductQuery: t.Object({
    rejectUnknownFields: t.Optional(t.Boolean({ default: false })),
  }),
  Object_POSTProductHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  Object_GETProductFeatureParams: t.Object({ id: t.String() }),
  Object_GETProductFeatureQuery: t.Object({ fields: t.Optional(t.String()) }),
  Object_GETProductFeatureHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  Object_DELETEProductFeatureParams: t.Object({ id: t.String() }),
  Object_DELETEProductFeatureHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  Object_POSTProductRatePlanQuery: t.Object({
    rejectUnknownFields: t.Optional(t.Boolean({ default: false })),
  }),
  Object_POSTProductRatePlanHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  Object_POSTProductRatePlanChargeQuery: t.Object({
    rejectUnknownFields: t.Optional(t.Boolean({ default: false })),
  }),
  Object_POSTProductRatePlanChargeHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'x-zuora-wsdl-version': t.Optional(t.String({ default: 79 })),
  }),
  Object_GETProductRatePlanChargeTierParams: t.Object({ id: t.String() }),
  Object_GETProductRatePlanChargeTierQuery: t.Object({ fields: t.Optional(t.String()) }),
  Object_GETProductRatePlanChargeTierHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  Object_PUTProductRatePlanChargeTierParams: t.Object({ id: t.String() }),
  Object_PUTProductRatePlanChargeTierQuery: t.Object({
    rejectUnknownFields: t.Optional(t.Boolean({ default: false })),
  }),
  Object_PUTProductRatePlanChargeTierHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  Object_GETProductRatePlanChargeParams: t.Object({ id: t.String() }),
  Object_GETProductRatePlanChargeQuery: t.Object({ fields: t.Optional(t.String()) }),
  Object_GETProductRatePlanChargeHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  Object_PUTProductRatePlanChargeParams: t.Object({ id: t.String() }),
  Object_PUTProductRatePlanChargeQuery: t.Object({
    rejectUnknownFields: t.Optional(t.Boolean({ default: false })),
  }),
  Object_PUTProductRatePlanChargeHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'x-zuora-wsdl-version': t.Optional(t.String({ default: 79 })),
  }),
  Object_DELETEProductRatePlanChargeParams: t.Object({ id: t.String() }),
  Object_DELETEProductRatePlanChargeHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  Object_GETProductRatePlanParams: t.Object({ id: t.String() }),
  Object_GETProductRatePlanQuery: t.Object({ fields: t.Optional(t.String()) }),
  Object_GETProductRatePlanHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  Object_PUTProductRatePlanParams: t.Object({ id: t.String() }),
  Object_PUTProductRatePlanQuery: t.Object({
    rejectUnknownFields: t.Optional(t.Boolean({ default: false })),
  }),
  Object_PUTProductRatePlanHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  Object_DELETEProductRatePlanParams: t.Object({ id: t.String() }),
  Object_DELETEProductRatePlanHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  Object_GETProductParams: t.Object({ id: t.String() }),
  Object_GETProductQuery: t.Object({ fields: t.Optional(t.String()) }),
  Object_GETProductHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  Object_PUTProductParams: t.Object({ id: t.String() }),
  Object_PUTProductQuery: t.Object({
    rejectUnknownFields: t.Optional(t.Boolean({ default: false })),
  }),
  Object_PUTProductHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  Object_DELETEProductParams: t.Object({ id: t.String() }),
  Object_DELETEProductHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  Object_GETRatePlanChargeTierParams: t.Object({ id: t.String() }),
  Object_GETRatePlanChargeTierQuery: t.Object({ fields: t.Optional(t.String()) }),
  Object_GETRatePlanChargeTierHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  Object_GETRatePlanChargeParams: t.Object({ id: t.String() }),
  Object_GETRatePlanChargeQuery: t.Object({ fields: t.Optional(t.String()) }),
  Object_GETRatePlanChargeHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  Object_PUTRatePlanChargeParams: t.Object({ id: t.String() }),
  Object_PUTRatePlanChargeQuery: t.Object({
    rejectUnknownFields: t.Optional(t.Boolean({ default: false })),
  }),
  Object_PUTRatePlanChargeHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  Object_GETRatePlanParams: t.Object({ id: t.String() }),
  Object_GETRatePlanQuery: t.Object({ fields: t.Optional(t.String()) }),
  Object_GETRatePlanHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  Object_POSTRefundQuery: t.Object({
    rejectUnknownFields: t.Optional(t.Boolean({ default: false })),
  }),
  Object_POSTRefundHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  Object_GETRefundInvoicePaymentParams: t.Object({ id: t.String() }),
  Object_GETRefundInvoicePaymentQuery: t.Object({ fields: t.Optional(t.String()) }),
  Object_GETRefundInvoicePaymentHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  Object_GETRefundTransactionLogParams: t.Object({ id: t.String() }),
  Object_GETRefundTransactionLogQuery: t.Object({ fields: t.Optional(t.String()) }),
  Object_GETRefundTransactionLogHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  Object_GETRefundParams: t.Object({ id: t.String() }),
  Object_GETRefundQuery: t.Object({ fields: t.Optional(t.String()) }),
  Object_GETRefundHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  Object_PUTRefundParams: t.Object({ id: t.String() }),
  Object_PUTRefundQuery: t.Object({
    rejectUnknownFields: t.Optional(t.Boolean({ default: false })),
  }),
  Object_PUTRefundHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  Object_DELETERefundParams: t.Object({ id: t.String() }),
  Object_DELETERefundHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  Object_GETSubscriptionProductFeatureParams: t.Object({ id: t.String() }),
  Object_GETSubscriptionProductFeatureQuery: t.Object({ fields: t.Optional(t.String()) }),
  Object_GETSubscriptionProductFeatureHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  Object_GETSubscriptionParams: t.Object({ id: t.String() }),
  Object_GETSubscriptionQuery: t.Object({ fields: t.Optional(t.String()) }),
  Object_GETSubscriptionHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'x-zuora-wsdl-version': t.Optional(t.String({ default: 79 })),
  }),
  Object_PUTSubscriptionParams: t.Object({ id: t.String() }),
  Object_PUTSubscriptionQuery: t.Object({
    rejectUnknownFields: t.Optional(t.Boolean({ default: false })),
  }),
  Object_PUTSubscriptionHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  Object_DELETESubscriptionParams: t.Object({ id: t.String() }),
  Object_DELETESubscriptionHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  Object_POSTTaxationItemQuery: t.Object({
    rejectUnknownFields: t.Optional(t.Boolean({ default: false })),
  }),
  Object_POSTTaxationItemHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  Object_GETTaxationItemParams: t.Object({ id: t.String() }),
  Object_GETTaxationItemQuery: t.Object({ fields: t.Optional(t.String()) }),
  Object_GETTaxationItemHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  Object_PUTTaxationItemParams: t.Object({ id: t.String() }),
  Object_PUTTaxationItemQuery: t.Object({
    rejectUnknownFields: t.Optional(t.Boolean({ default: false })),
  }),
  Object_PUTTaxationItemHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  Object_DELETETaxationItemParams: t.Object({ id: t.String() }),
  Object_DELETETaxationItemHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  Object_POSTUnitOfMeasureQuery: t.Object({
    rejectUnknownFields: t.Optional(t.Boolean({ default: false })),
  }),
  Object_POSTUnitOfMeasureHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  Object_GETUnitOfMeasureParams: t.Object({ id: t.String() }),
  Object_GETUnitOfMeasureQuery: t.Object({ fields: t.Optional(t.String()) }),
  Object_GETUnitOfMeasureHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  Object_PUTUnitOfMeasureParams: t.Object({ id: t.String() }),
  Object_PUTUnitOfMeasureQuery: t.Object({
    rejectUnknownFields: t.Optional(t.Boolean({ default: false })),
  }),
  Object_PUTUnitOfMeasureHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  Object_DELETEUnitOfMeasureParams: t.Object({ id: t.String() }),
  Object_DELETEUnitOfMeasureHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  Object_POSTUsageQuery: t.Object({
    rejectUnknownFields: t.Optional(t.Boolean({ default: false })),
  }),
  Object_POSTUsageHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  Object_GETUsageParams: t.Object({ id: t.String() }),
  Object_GETUsageQuery: t.Object({ fields: t.Optional(t.String()) }),
  Object_GETUsageHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  Object_PUTUsageParams: t.Object({ id: t.String() }),
  Object_PUTUsageQuery: t.Object({
    rejectUnknownFields: t.Optional(t.Boolean({ default: false })),
  }),
  Object_PUTUsageHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  Object_DELETEUsageParams: t.Object({ id: t.String() }),
  Object_DELETEUsageHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  POST_BillingPreviewHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  POST_TransactionInvoicePaymentHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-version': t.Optional(t.String()),
  }),
  Post_OrderLineItemsHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  GET_OrderLineItemParams: t.Object({ itemId: t.String() }),
  GET_OrderLineItemHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  PUT_OrderLineItemParams: t.Object({ itemId: t.String() }),
  PUT_OrderLineItemHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  GET_AllOrdersQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, default: 1 })),
    pageSize: t.Optional(t.Integer({ maximum: 40, default: 20 })),
    dateFilterOption: t.Optional(t.String()),
    startDate: t.Optional(t.Date()),
    endDate: t.Optional(t.Date()),
  }),
  GET_AllOrdersHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  POST_OrderQuery: t.Object({ returnIds: t.Optional(t.Boolean({ default: false })) }),
  POST_OrderHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-version': t.Optional(t.String()),
  }),
  GET_OrdersByInvoiceOwnerParams: t.Object({ accountNumber: t.String() }),
  GET_OrdersByInvoiceOwnerQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    pageSize: t.Optional(t.Integer({ maximum: 40, default: 20 })),
    dateFilterOption: t.Optional(t.String()),
    startDate: t.Optional(t.Date()),
    endDate: t.Optional(t.Date()),
  }),
  GET_OrdersByInvoiceOwnerHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  POST_PreviewOrderHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  GET_OrdersBySubscriptionNumberParams: t.Object({ subscriptionNumber: t.String() }),
  GET_OrdersBySubscriptionNumberQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    pageSize: t.Optional(t.Integer({ maximum: 40, default: 20 })),
    dateFilterOption: t.Optional(t.String()),
    startDate: t.Optional(t.Date()),
    endDate: t.Optional(t.Date()),
  }),
  GET_OrdersBySubscriptionNumberHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  GET_OrdersBySubscriptionOwnerParams: t.Object({ accountNumber: t.String() }),
  GET_OrdersBySubscriptionOwnerQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    pageSize: t.Optional(t.Integer({ maximum: 40, default: 20 })),
    dateFilterOption: t.Optional(t.String()),
    startDate: t.Optional(t.Date()),
    endDate: t.Optional(t.Date()),
  }),
  GET_OrdersBySubscriptionOwnerHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  GET_SubscriptionTermInfoParams: t.Object({ subscriptionNumber: t.String() }),
  GET_SubscriptionTermInfoQuery: t.Object({
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, default: 1 })),
    pageSize: t.Optional(t.Integer({ maximum: 40, default: 20 })),
  }),
  GET_SubscriptionTermInfoHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  GET_OrderParams: t.Object({ orderNumber: t.String() }),
  GET_OrderHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  DELETE_OrderParams: t.Object({ orderNumber: t.String() }),
  DELETE_OrderHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  PUT_UpdateOrderCustomFieldsParams: t.Object({ orderNumber: t.String() }),
  PUT_UpdateOrderCustomFieldsHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  GET_OrderMetricsforEvergreenSubscriptionParams: t.Object({
    orderNumber: t.String(),
    subscriptionNumber: t.String(),
  }),
  GET_OrderMetricsforEvergreenSubscriptionQuery: t.Object({
    startDate: t.Date(),
    endDate: t.Date(),
  }),
  GET_OrderMetricsforEvergreenSubscriptionHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  GET_RampMetricsByOrderNumberParams: t.Object({ orderNumber: t.String() }),
  GET_RampMetricsByOrderNumberHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  PUT_OrderTriggerDatesParams: t.Object({ orderNumber: t.String() }),
  PUT_OrderTriggerDatesHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  POST_PaymentMethodsHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  POST_PaymentMethodsCreditCardHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  GET_PaymentMethodsCreditCardParams: t.Object({ 'account-key': t.String() }),
  GET_PaymentMethodsCreditCardQuery: t.Object({
    pageSize: t.Optional(t.Integer({ maximum: 40, default: 20 })),
  }),
  GET_PaymentMethodsCreditCardHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  PUT_PaymentMethodsCreditCardParams: t.Object({ 'payment-method-id': t.String() }),
  PUT_PaymentMethodsCreditCardHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  POST_PaymentMethodsDecryptionHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  GET_PaymentMethodParams: t.Object({ 'payment-method-id': t.String() }),
  GET_PaymentMethodHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  PUT_PaymentMethodParams: t.Object({ 'payment-method-id': t.String() }),
  PUT_PaymentMethodHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  DELETE_PaymentMethodsParams: t.Object({ 'payment-method-id': t.String() }),
  DELETE_PaymentMethodsHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  POST_CreateAuthorizationParams: t.Object({ 'payment-method-id': t.String() }),
  POST_CreateAuthorizationHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  GET_StoredCredentialProfilesParams: t.Object({ 'payment-method-id': t.String() }),
  GET_StoredCredentialProfilesQuery: t.Object({
    includeAll: t.Optional(t.Boolean({ default: false })),
  }),
  GET_StoredCredentialProfilesHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  POST_CreateStoredCredentialProfileParams: t.Object({ 'payment-method-id': t.String() }),
  POST_CreateStoredCredentialProfileHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  POST_CancelStoredCredentialProfileParams: t.Object({
    'payment-method-id': t.String(),
    'profile-number': t.Integer({ maximum: 9007199254740991 }),
  }),
  POST_CancelStoredCredentialProfileHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  POST_ExpireStoredCredentialProfileParams: t.Object({
    'payment-method-id': t.String(),
    'profile-number': t.Integer({ maximum: 9007199254740991 }),
  }),
  POST_ExpireStoredCredentialProfileHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  PUT_ScrubPaymentMethodsParams: t.Object({ 'payment-method-id': t.String() }),
  PUT_ScrubPaymentMethodsHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  PUT_VerifyPaymentMethodsParams: t.Object({ 'payment-method-id': t.String() }),
  PUT_VerifyPaymentMethodsHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  POST_CancelAuthorizationParams: t.Object({ 'payment-method-id': t.String() }),
  POST_CancelAuthorizationHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  GET_PaymentRunsQuery: t.Object({
    pageSize: t.Optional(t.Integer({ maximum: 40, default: 20 })),
    createdById: t.Optional(t.String()),
    createdDate: t.Optional(t.Date()),
    status: t.Optional(
      t.UnionEnum(['Pending', 'Processing', 'Completed', 'Error', 'Canceled'], {
        default: undefined,
      }),
    ),
    targetDate: t.Optional(t.Date()),
    updatedById: t.Optional(t.String()),
    updatedDate: t.Optional(t.Date()),
    sort: t.Optional(t.String()),
  }),
  GET_PaymentRunsHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  POST_PaymentRunHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  GET_PaymentRunParams: t.Object({ paymentRunId: t.String() }),
  GET_PaymentRunHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  PUT_PaymentRunParams: t.Object({ paymentRunId: t.String() }),
  PUT_PaymentRunHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  DELETE_PaymentRunParams: t.Object({ paymentRunId: t.String() }),
  DELETE_PaymentRunHeaders: t.Object({ 'zuora-track-id': t.Optional(t.String({ maxLength: 64 })) }),
  GET_PaymentRunDataParams: t.Object({ paymentRunId: t.String() }),
  GET_PaymentRunDataHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  GET_PaymentRunSummaryParams: t.Object({ paymentRunId: t.String() }),
  GET_PaymentRunSummaryHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  GET_PaymentgatewaysHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  GET_RetrieveAllPaymentsQuery: t.Object({
    pageSize: t.Optional(t.Integer({ maximum: 40, default: 20 })),
    accountId: t.Optional(t.String()),
    amount: t.Optional(t.Number({ format: 'double' })),
    appliedAmount: t.Optional(t.Number({ format: 'double' })),
    createdById: t.Optional(t.String()),
    createdDate: t.Optional(t.Date()),
    creditBalanceAmount: t.Optional(t.Number({ format: 'double' })),
    currency: t.Optional(t.String()),
    effectiveDate: t.Optional(t.Date()),
    number: t.Optional(t.String()),
    refundAmount: t.Optional(t.Number({ format: 'double' })),
    status: t.Optional(
      t.UnionEnum(['Draft', 'Processing', 'Processed', 'Error', 'Canceled', 'Posted'], {
        default: undefined,
      }),
    ),
    type: t.Optional(t.UnionEnum(['External', 'Electronic'], { default: undefined })),
    unappliedAmount: t.Optional(t.Number({ format: 'double' })),
    updatedById: t.Optional(t.String()),
    updatedDate: t.Optional(t.Date()),
    sort: t.Optional(t.String()),
  }),
  GET_RetrieveAllPaymentsHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  POST_CreatePaymentHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  GET_PaymentParams: t.Object({ paymentId: t.String() }),
  GET_PaymentHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  PUT_UpdatePaymentParams: t.Object({ paymentId: t.String() }),
  PUT_UpdatePaymentHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  DELETE_PaymentParams: t.Object({ paymentId: t.String() }),
  DELETE_PaymentHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  PUT_ApplyPaymentParams: t.Object({ paymentId: t.String() }),
  PUT_ApplyPaymentHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  PUT_CancelPaymentParams: t.Object({ paymentId: t.String() }),
  PUT_CancelPaymentHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  GET_PaymentPartsParams: t.Object({ paymentId: t.String() }),
  GET_PaymentPartsQuery: t.Object({
    pageSize: t.Optional(t.Integer({ maximum: 40, default: 20 })),
  }),
  GET_PaymentPartsHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  GET_PaymentPartParams: t.Object({ partid: t.String(), paymentId: t.String() }),
  GET_PaymentPartHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  GET_PaymentItemPartsParams: t.Object({ partid: t.String(), paymentId: t.String() }),
  GET_PaymentItemPartsQuery: t.Object({
    pageSize: t.Optional(t.Integer({ maximum: 40, default: 20 })),
  }),
  GET_PaymentItemPartsHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  GET_PaymentItemPartParams: t.Object({
    partid: t.String(),
    itempartid: t.String(),
    paymentId: t.String(),
  }),
  GET_PaymentItemPartHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  POST_RefundPaymentParams: t.Object({ paymentId: t.String() }),
  POST_RefundPaymentHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  PUT_TransferPaymentParams: t.Object({ paymentId: t.String() }),
  PUT_TransferPaymentHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  PUT_UnapplyPaymentParams: t.Object({ paymentId: t.String() }),
  PUT_UnapplyPaymentHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  POST_QuotesDocumentHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  GET_RampByRampNumberParams: t.Object({ rampNumber: t.String() }),
  GET_RampByRampNumberHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  GET_RampMetricsByRampNumberParams: t.Object({ rampNumber: t.String() }),
  GET_RampMetricsByRampNumberHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  GET_ProductRatePlansParams: t.Object({ product_id: t.String() }),
  GET_ProductRatePlansQuery: t.Object({
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    pageSize: t.Optional(t.Integer({ maximum: 40, default: 20 })),
  }),
  GET_ProductRatePlansHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  GET_RefundsQuery: t.Object({
    pageSize: t.Optional(t.Integer({ maximum: 40, default: 20 })),
    accountId: t.Optional(t.String()),
    amount: t.Optional(t.Number({ format: 'double' })),
    createdById: t.Optional(t.String()),
    createdDate: t.Optional(t.Date()),
    methodType: t.Optional(
      t.UnionEnum(
        [
          'ACH',
          'Cash',
          'Check',
          'CreditCard',
          'PayPal',
          'WireTransfer',
          'DebitCard',
          'CreditCardReferenceTransaction',
          'BankTransfer',
          'Other',
        ],
        { default: undefined },
      ),
    ),
    number: t.Optional(t.String()),
    paymentId: t.Optional(t.String()),
    refundDate: t.Optional(t.Date()),
    status: t.Optional(
      t.UnionEnum(['Processed', 'Canceled', 'Error', 'Processing'], { default: undefined }),
    ),
    type: t.Optional(t.UnionEnum(['External', 'Electronic'], { default: undefined })),
    updatedById: t.Optional(t.String()),
    updatedDate: t.Optional(t.Date()),
    sort: t.Optional(t.String()),
  }),
  GET_RefundsHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  POST_ReconcileRefundParams: t.Object({ 'refund-id': t.String() }),
  POST_ReconcileRefundHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  GET_RefundParams: t.Object({ refundId: t.String() }),
  GET_RefundHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  PUT_UpdateRefundParams: t.Object({ refundId: t.String() }),
  PUT_UpdateRefundHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  DELETE_RefundParams: t.Object({ refundId: t.String() }),
  DELETE_RefundHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  PUT_CancelRefundParams: t.Object({ refundId: t.String() }),
  PUT_CancelRefundHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  GET_RefundPartsParams: t.Object({ refundId: t.String() }),
  GET_RefundPartsHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  GET_RefundPartParams: t.Object({ refundpartid: t.String(), refundId: t.String() }),
  GET_RefundPartHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  GET_RefundItemPartsParams: t.Object({ refundpartid: t.String(), refundId: t.String() }),
  GET_RefundItemPartsQuery: t.Object({
    pageSize: t.Optional(t.Integer({ maximum: 40, default: 20 })),
  }),
  GET_RefundItemPartsHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  GET_RefundItemPartParams: t.Object({
    itempartid: t.String(),
    refundpartid: t.String(),
    refundId: t.String(),
  }),
  GET_RefundItemPartHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  GET_RevenueEventForRevenueScheduleParams: t.Object({ 'rs-number': t.String() }),
  GET_RevenueEventForRevenueScheduleQuery: t.Object({
    pageSize: t.Optional(t.Integer({ maximum: 300, default: 8 })),
  }),
  GET_RevenueEventForRevenueScheduleHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  GET_RevenueEventDetailsParams: t.Object({ 'event-number': t.String() }),
  GET_RevenueEventDetailsHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  GET_RevenueItemsByChargeRevenueSummaryNumberParams: t.Object({ 'crs-number': t.String() }),
  GET_RevenueItemsByChargeRevenueSummaryNumberQuery: t.Object({
    pageSize: t.Optional(t.Integer({ maximum: 300, default: 300 })),
  }),
  GET_RevenueItemsByChargeRevenueSummaryNumberHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  GET_RevenueItemsByChargeRevenueEventNumberParams: t.Object({ 'event-number': t.String() }),
  GET_RevenueItemsByChargeRevenueEventNumberQuery: t.Object({
    pageSize: t.Optional(t.Integer({ maximum: 300, default: 300 })),
  }),
  GET_RevenueItemsByChargeRevenueEventNumberHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  PUT_CustomFieldsonRevenueItemsByRevenueEventParams: t.Object({ 'event-number': t.String() }),
  PUT_CustomFieldsonRevenueItemsByRevenueEventHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  GET_RevenueItemsByRevenueScheduleParams: t.Object({ 'rs-number': t.String() }),
  GET_RevenueItemsByRevenueScheduleQuery: t.Object({
    pageSize: t.Optional(t.Integer({ maximum: 300, default: 300 })),
  }),
  GET_RevenueItemsByRevenueScheduleHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  PUT_CustomFieldsonRevenueItemsByRevenueScheduleParams: t.Object({ 'rs-number': t.String() }),
  PUT_CustomFieldsonRevenueItemsByRevenueScheduleHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  GET_RevenueRecRulebyProductRatePlanChargeParams: t.Object({ 'charge-key': t.String() }),
  GET_RevenueRecRulebyProductRatePlanChargeHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  GET_RevenueRecRulesParams: t.Object({ 'charge-key': t.String() }),
  GET_RevenueRecRulesHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  GET_RSbyCreditMemoItemParams: t.Object({ 'cmi-id': t.String() }),
  GET_RSbyCreditMemoItemHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  POST_RSforCreditMemoItem_ManualDistributionParams: t.Object({ 'cmi-id': t.String() }),
  POST_RSforCreditMemoItem_ManualDistributionHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  POST_RSforCreditMemoItem_DistributeByDateRangeParams: t.Object({ 'cmi-id': t.String() }),
  POST_RSforCreditMemoItem_DistributeByDateRangeHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  GET_RSbyDebitMemoItemParams: t.Object({ 'dmi-id': t.String() }),
  GET_RSbyDebitMemoItemHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  POST_RSforDebitMemoItem_ManualDistributionParams: t.Object({ 'dmi-id': t.String() }),
  POST_RSforDebitMemoItem_ManualDistributionHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  POST_RSforDebitMemoItem_DistributeByDateRangeParams: t.Object({ 'dmi-id': t.String() }),
  POST_RSforDebitMemoItem_DistributeByDateRangeHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  GET_RSbyInvoiceItemAdjustmentParams: t.Object({ 'invoice-item-adj-key': t.String() }),
  GET_RSbyInvoiceItemAdjustmentHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  POST_RSforInvoiceItemAdjustment_ManualDistributionParams: t.Object({
    'invoice-item-adj-key': t.String(),
  }),
  POST_RSforInvoiceItemAdjustment_ManualDistributionHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  POST_RSforInvoiceItemAdjustment_DistributeByDateRangeParams: t.Object({
    'invoice-item-adj-key': t.String(),
  }),
  POST_RSforInvoiceItemAdjustment_DistributeByDateRangeHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  GET_RSbyInvoiceItemParams: t.Object({ 'invoice-item-id': t.String() }),
  GET_RSbyInvoiceItemHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  POST_RSforInvoiceItem_ManualDistributionParams: t.Object({ 'invoice-item-id': t.String() }),
  POST_RSforInvoiceItem_ManualDistributionHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  POST_RSforInvoiceItem_DistributeByDateRangeParams: t.Object({ 'invoice-item-id': t.String() }),
  POST_RSforInvoiceItem_DistributeByDateRangeHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  GET_RSbyProductChargeAndBillingAccountParams: t.Object({
    'account-key': t.String(),
    'charge-key': t.String(),
  }),
  GET_RSbyProductChargeAndBillingAccountQuery: t.Object({
    pageSize: t.Optional(t.Integer({ maximum: 300, default: 8 })),
  }),
  GET_RSbyProductChargeAndBillingAccountHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  GET_RSforSubscChargeParams: t.Object({ 'charge-key': t.String() }),
  GET_RSforSubscChargeQuery: t.Object({
    pageSize: t.Optional(t.Integer({ maximum: 300, default: 8 })),
  }),
  GET_RSforSubscChargeHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  POST_RSforSubscChargeParams: t.Object({ 'charge-key': t.String() }),
  POST_RSforSubscChargeHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  GET_RSParams: t.Object({ 'rs-number': t.String() }),
  GET_RSHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  DELETE_RSParams: t.Object({ 'rs-number': t.String() }),
  DELETE_RSHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  PUT_RSBasicInfoParams: t.Object({ 'rs-number': t.String() }),
  PUT_RSBasicInfoHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  PUT_RevenueAcrossAPParams: t.Object({ 'rs-number': t.String() }),
  PUT_RevenueAcrossAPHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  PUT_RevenueSpecificDateParams: t.Object({ 'rs-number': t.String() }),
  PUT_RevenueSpecificDateHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  PUT_RevenueByRecognitionStartandEndDatesParams: t.Object({ 'rs-number': t.String() }),
  PUT_RevenueByRecognitionStartandEndDatesHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  PUT_RevProAccountingCodesHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    authorization: t.String(),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  POST_RSASignaturesHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  POST_DecryptRSASignaturesHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  GET_SequenceSetsQuery: t.Object({
    pageSize: t.Optional(t.Integer({ maximum: 40, default: 20 })),
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    name: t.Optional(t.String()),
  }),
  GET_SequenceSetsHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  POST_SequenceSetsHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  GET_SequenceSetParams: t.Object({ id: t.String() }),
  GET_SequenceSetHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  PUT_SequenceSetParams: t.Object({ id: t.String() }),
  PUT_SequenceSetHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  DELETE_SequenceSetParams: t.Object({ id: t.String() }),
  DELETE_SequenceSetHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  GET_RevenueAutomationStartDateHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  POST_SubscriptionHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-version': t.Optional(t.String()),
  }),
  GET_SubscriptionsByAccountParams: t.Object({ 'account-key': t.String() }),
  GET_SubscriptionsByAccountQuery: t.Object({
    pageSize: t.Optional(t.Integer({ maximum: 40, default: 20 })),
    'charge-detail': t.Optional(t.String()),
  }),
  GET_SubscriptionsByAccountHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  POST_PreviewSubscriptionHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-version': t.Optional(t.String()),
  }),
  GET_SubscriptionsByKeyParams: t.Object({ 'subscription-key': t.String() }),
  GET_SubscriptionsByKeyQuery: t.Object({ 'charge-detail': t.Optional(t.String()) }),
  GET_SubscriptionsByKeyHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  PUT_SubscriptionParams: t.Object({ 'subscription-key': t.String() }),
  PUT_SubscriptionHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-version': t.Optional(t.String()),
  }),
  PUT_CancelSubscriptionParams: t.Object({ 'subscription-key': t.String() }),
  PUT_CancelSubscriptionHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-version': t.Optional(t.String()),
  }),
  PUT_RenewSubscriptionParams: t.Object({ 'subscription-key': t.String() }),
  PUT_RenewSubscriptionHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-version': t.Optional(t.String()),
  }),
  PUT_ResumeSubscriptionParams: t.Object({ 'subscription-key': t.String() }),
  PUT_ResumeSubscriptionHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-version': t.Optional(t.String()),
  }),
  PUT_SuspendSubscriptionParams: t.Object({ 'subscription-key': t.String() }),
  PUT_SuspendSubscriptionHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-version': t.Optional(t.String()),
  }),
  GET_SubscriptionsByKeyAndVersionParams: t.Object({
    'subscription-key': t.String(),
    version: t.String(),
  }),
  GET_SubscriptionsByKeyAndVersionQuery: t.Object({ 'charge-detail': t.Optional(t.String()) }),
  GET_SubscriptionsByKeyAndVersionHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  GET_RampMetricsBySubscriptionKeyParams: t.Object({ subscriptionKey: t.String() }),
  GET_RampMetricsBySubscriptionKeyHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  GET_RampsBySubscriptionKeyParams: t.Object({ subscriptionKey: t.String() }),
  GET_RampsBySubscriptionKeyHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  PUT_UpdateSubscriptionCustomFieldsParams: t.Object({ subscriptionNumber: t.String() }),
  PUT_UpdateSubscriptionCustomFieldsHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  PUT_UpdateSubscriptionCustomFieldsOfASpecifiedVersionParams: t.Object({
    subscriptionNumber: t.String(),
    version: t.String(),
  }),
  PUT_UpdateSubscriptionCustomFieldsOfASpecifiedVersionHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  GET_TaxationItemParams: t.Object({ id: t.String() }),
  GET_TaxationItemHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  PUT_TaxationItemParams: t.Object({ id: t.String() }),
  PUT_TaxationItemHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  DELETE_TaxationItemParams: t.Object({ id: t.String() }),
  DELETE_TaxationItemHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  GET_TransactionInvoiceParams: t.Object({ 'account-key': t.String() }),
  GET_TransactionInvoiceQuery: t.Object({
    pageSize: t.Optional(t.Integer({ maximum: 40, default: 20 })),
  }),
  GET_TransactionInvoiceHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  GET_TransactionPaymentParams: t.Object({ 'account-key': t.String() }),
  GET_TransactionPaymentQuery: t.Object({
    pageSize: t.Optional(t.Integer({ maximum: 40, default: 20 })),
  }),
  GET_TransactionPaymentHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  POST_UsageHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  POST_UsageBody: t.Form({ file: t.File({ description: 'The usage data to import.\n' }) }),
  GET_UsageParams: t.Object({ 'account-key': t.String() }),
  GET_UsageQuery: t.Object({ pageSize: t.Optional(t.Integer({ maximum: 40, default: 20 })) }),
  GET_UsageHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  PUT_AcceptUserAccessParams: t.Object({ username: t.String() }),
  PUT_AcceptUserAccessHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  GET_EntitiesUserAccessibleParams: t.Object({ username: t.String() }),
  GET_EntitiesUserAccessibleHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  PUT_DenyUserAccessParams: t.Object({ username: t.String() }),
  PUT_DenyUserAccessHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  PUT_SendUserAccessRequestsParams: t.Object({ username: t.String() }),
  PUT_SendUserAccessRequestsHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
} as const

export type V1Model = { [k in keyof typeof V1Model]: UnwrapSchema<(typeof V1Model)[k]> }
