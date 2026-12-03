import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  AccountPasswordRulesSchema,
  CloudStorageProvidersSchema,
  EnvelopeCustomFieldsSchema,
  EnvelopeDocumentFieldsSchema,
  EnvelopeRecipientTabsSchema,
  EnvelopeRecipientsSchema,
  NotarySchema,
  NotaryJurisdictionSchema,
  NotificationDefaultsSchema,
  SigningGroupUsersSchema,
  TemplateCustomFieldsSchema,
  TemplateRecipientsSchema,
  AccountSettingsInformationSchema,
  AccountSharedAccessSchema,
  AccountSignatureDefinitionSchema,
  AccountSignaturesInformationSchema,
  AttachmentSchema,
  BccEmailArchiveSchema,
  BillingPaymentRequestSchema,
  BillingPlanInformationSchema,
  BrandSchema,
  BrandsRequestSchema,
  BulkSendBatchActionRequestSchema,
  BulkSendBatchRequestSchema,
  BulkSendRequestSchema,
  BulkSendingListSchema,
  CaptiveRecipientInformationSchema,
  ChunkedUploadRequestSchema,
  ConnectCustomConfigurationSchema,
  ConnectFailureFilterSchema,
  ConnectHistoricalEnvelopeRepublishSchema,
  ConnectOAuthConfigSchema,
  ConsoleViewRequestSchema,
  ConsumerDisclosureSchema,
  ContactModRequestSchema,
  CorrectViewRequestSchema,
  CustomFieldSchema,
  CustomSettingsInformationSchema,
  DelayedRoutingSchema,
  DiagnosticsSettingsInformationSchema,
  DocumentFieldsInformationSchema,
  DocumentHtmlDefinitionSchema,
  DocumentTemplateListSchema,
  DocumentVisibilityListSchema,
  DowngradeBillingPlanInformationSchema,
  ENoteConfigurationSchema,
  EmailSettingsSchema,
  EnvelopeSchema,
  EnvelopeAttachmentsRequestSchema,
  EnvelopeDefinitionSchema,
  EnvelopeIdsRequestSchema,
  EnvelopeNotificationRequestSchema,
  EnvelopePurgeConfigurationSchema,
  EnvelopeTemplateSchema,
  EnvelopeTransferRuleSchema,
  EnvelopeTransferRuleInformationSchema,
  EnvelopeTransferRuleRequestSchema,
  FavoriteTemplatesInfoSchema,
  FoldersRequestSchema,
  GroupInformationSchema,
  LockRequestSchema,
  NewAccountDefinitionSchema,
  NewUsersDefinitionSchema,
  PageRequestSchema,
  PermissionProfileSchema,
  PowerFormSchema,
  PowerFormsRequestSchema,
  PurchasedEnvelopesInformationSchema,
  RecipientPreviewRequestSchema,
  RecipientViewRequestSchema,
  ReturnUrlRequestSchema,
  ScheduledSendingSchema,
  SigningGroupSchema,
  SigningGroupInformationSchema,
  TabAccountSettingsSchema,
  TabMetadataSchema,
  TabsSchema,
  TemplateDocumentVisibilityListSchema,
  TemplateNotificationRequestSchema,
  TemplateTabsSchema,
  UserInfoListSchema,
  UserInformationSchema,
  UserInformationListSchema,
  UserProfileSchema,
  UserSettingsInformationSchema,
  UserSignatureDefinitionSchema,
  UserSignaturesInformationSchema,
  WatermarkSchema,
  WorkflowSchema,
  WorkflowStepSchema,
  WorkspaceSchema,
  WorkspaceItemListSchema,
} from '../components'

export const v21Handler = new Hono()
  .get('/v2.1', (c) => { throw new Error('Not implemented') })
  .post(
    '/v2.1/accounts',
    sValidator('json', Schema.toStandardSchemaV1(NewAccountDefinitionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2.1/accounts/provisioning', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2.1/accounts/:accountId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ include_account_settings: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/billing_charges',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ include_charges: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/billing_invoices',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from_date: Schema.optionalKey(Schema.String),
          to_date: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/billing_invoices/:invoiceId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, invoiceId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/billing_invoices_past_due',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/billing_payments',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from_date: Schema.optionalKey(Schema.String),
          to_date: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/billing_payments',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(BillingPaymentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/billing_payments/:paymentId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, paymentId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/billing_plan',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include_credit_card_information: Schema.optionalKey(Schema.String),
          include_downgrade_information: Schema.optionalKey(Schema.String),
          include_metadata: Schema.optionalKey(Schema.String),
          include_successor_plans: Schema.optionalKey(Schema.String),
          include_tax_exempt_id: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/billing_plan',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ preview_billing_plan: Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(BillingPlanInformationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/billing_plan/credit_card',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/billing_plan/downgrade',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/billing_plan/downgrade',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(DowngradeBillingPlanInformationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/billing_plan/purchased_envelopes',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(PurchasedEnvelopesInformationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/brands',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          exclude_distributor_brand: Schema.optionalKey(Schema.String),
          include_logos: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/brands',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(BrandSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/brands',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(BrandsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/brands/:brandId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, brandId: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include_external_references: Schema.optionalKey(Schema.String),
          include_logos: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/brands/:brandId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, brandId: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ replace_brand: Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(BrandSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/brands/:brandId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, brandId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/brands/:brandId/file',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, brandId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/brands/:brandId/logos/:logoType',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          brandId: Schema.String,
          logoType: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/brands/:brandId/logos/:logoType',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          brandId: Schema.String,
          logoType: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/brands/:brandId/logos/:logoType',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          brandId: Schema.String,
          logoType: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/brands/:brandId/resources',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, brandId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/brands/:brandId/resources/:resourceContentType',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          brandId: Schema.String,
          resourceContentType: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          langcode: Schema.optionalKey(Schema.String),
          return_master: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/brands/:brandId/resources/:resourceContentType',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          brandId: Schema.String,
          resourceContentType: Schema.String,
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'file.xml': Schema.instanceOf(File).annotate({ description: 'Brand resource XML file.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/bulk_send_batch',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          batch_ids: Schema.optionalKey(Schema.String),
          count: Schema.optionalKey(Schema.String),
          from_date: Schema.optionalKey(Schema.String),
          search_text: Schema.optionalKey(Schema.String),
          start_position: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.String),
          to_date: Schema.optionalKey(Schema.String),
          user_id: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/bulk_send_batch/:bulkSendBatchId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, bulkSendBatchId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/bulk_send_batch/:bulkSendBatchId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, bulkSendBatchId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(BulkSendBatchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/bulk_send_batch/:bulkSendBatchId/envelopes',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, bulkSendBatchId: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.optionalKey(Schema.String),
          include: Schema.optionalKey(Schema.String),
          order: Schema.optionalKey(Schema.String),
          order_by: Schema.optionalKey(Schema.String),
          search_text: Schema.optionalKey(Schema.String),
          start_position: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/bulk_send_batch/:bulkSendBatchId/:bulkAction',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          bulkAction: Schema.String,
          bulkSendBatchId: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(BulkSendBatchActionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/bulk_send_lists',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/bulk_send_lists',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(BulkSendingListSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/bulk_send_lists/:bulkSendListId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, bulkSendListId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/bulk_send_lists/:bulkSendListId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, bulkSendListId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(BulkSendingListSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/bulk_send_lists/:bulkSendListId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, bulkSendListId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/bulk_send_lists/:bulkSendListId/send',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, bulkSendListId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(BulkSendRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/bulk_send_lists/:bulkSendListId/test',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, bulkSendListId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(BulkSendRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/captive_recipients/:recipientPart',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, recipientPart: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CaptiveRecipientInformationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/chunked_uploads',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ChunkedUploadRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/chunked_uploads/:chunkedUploadId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, chunkedUploadId: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ include: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/chunked_uploads/:chunkedUploadId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, chunkedUploadId: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ action: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/chunked_uploads/:chunkedUploadId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, chunkedUploadId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/chunked_uploads/:chunkedUploadId/:chunkedUploadPartSeq',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          chunkedUploadId: Schema.String,
          chunkedUploadPartSeq: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ChunkedUploadRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/connect',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/connect',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ConnectCustomConfigurationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/connect',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ConnectCustomConfigurationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/connect/envelopes/publish/historical',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ConnectHistoricalEnvelopeRepublishSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/connect/envelopes/retry_queue',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ConnectFailureFilterSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/connect/envelopes/:envelopeId/retry_queue',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, envelopeId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/connect/failures',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from_date: Schema.optionalKey(Schema.String),
          to_date: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/connect/failures/:failureId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, failureId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/connect/logs',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from_date: Schema.optionalKey(Schema.String),
          to_date: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/connect/logs',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/connect/logs/:logId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String, logId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ additional_info: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/connect/logs/:logId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String, logId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/connect/oauth',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/connect/oauth',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ConnectOAuthConfigSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/connect/oauth',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ConnectOAuthConfigSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/connect/oauth',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/connect/:connectId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, connectId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/connect/:connectId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, connectId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/connect/:connectId/all/users',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, connectId: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.optionalKey(Schema.String),
          domain_users_only: Schema.optionalKey(Schema.String),
          email_substring: Schema.optionalKey(Schema.String),
          start_position: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.String),
          user_name_substring: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/connect/:connectId/users',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, connectId: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.optionalKey(Schema.String),
          email_substring: Schema.optionalKey(Schema.String),
          list_included_users: Schema.optionalKey(Schema.String),
          start_position: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.String),
          user_name_substring: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/consumer_disclosure',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ langCode: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/consumer_disclosure/:langCode',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, langCode: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/consumer_disclosure/:langCode',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, langCode: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ include_metadata: Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ConsumerDisclosureSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/contacts',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ContactModRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/contacts',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ContactModRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/contacts',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ContactModRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/contacts/:contactId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, contactId: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ cloud_provider: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/contacts/:contactId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, contactId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/custom_fields',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/custom_fields',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ apply_to_templates: Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CustomFieldSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/custom_fields/:customFieldId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, customFieldId: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ apply_to_templates: Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CustomFieldSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/custom_fields/:customFieldId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, customFieldId: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ apply_to_templates: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ac_status: Schema.optionalKey(Schema.String),
          block: Schema.optionalKey(Schema.String),
          cdse_mode: Schema.optionalKey(Schema.String),
          continuation_token: Schema.optionalKey(Schema.String),
          count: Schema.optionalKey(Schema.String),
          custom_field: Schema.optionalKey(Schema.String),
          email: Schema.optionalKey(Schema.String),
          envelope_ids: Schema.optionalKey(Schema.String),
          exclude: Schema.optionalKey(Schema.String),
          folder_ids: Schema.optionalKey(Schema.String),
          folder_types: Schema.optionalKey(Schema.String),
          from_date: Schema.optionalKey(Schema.String),
          from_to_status: Schema.optionalKey(Schema.String),
          include: Schema.optionalKey(Schema.String),
          include_purge_information: Schema.optionalKey(Schema.String),
          intersecting_folder_ids: Schema.optionalKey(Schema.String),
          last_queried_date: Schema.optionalKey(Schema.String),
          order: Schema.optionalKey(Schema.String),
          order_by: Schema.optionalKey(Schema.String),
          powerformids: Schema.optionalKey(Schema.String),
          query_budget: Schema.optionalKey(Schema.String),
          requester_date_format: Schema.optionalKey(Schema.String),
          search_text: Schema.optionalKey(Schema.String),
          start_position: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.String),
          to_date: Schema.optionalKey(Schema.String),
          transaction_ids: Schema.optionalKey(Schema.String),
          user_filter: Schema.optionalKey(Schema.String),
          user_id: Schema.optionalKey(Schema.String),
          user_name: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cdse_mode: Schema.optionalKey(Schema.String),
          change_routing_order: Schema.optionalKey(Schema.String),
          completed_documents_only: Schema.optionalKey(Schema.String),
          merge_roles_on_draft: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(EnvelopeDefinitionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/status',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ac_status: Schema.optionalKey(Schema.String),
          block: Schema.optionalKey(Schema.String),
          count: Schema.optionalKey(Schema.String),
          email: Schema.optionalKey(Schema.String),
          envelope_ids: Schema.optionalKey(Schema.String),
          from_date: Schema.optionalKey(Schema.String),
          from_to_status: Schema.optionalKey(Schema.String),
          start_position: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.String),
          to_date: Schema.optionalKey(Schema.String),
          transaction_ids: Schema.optionalKey(Schema.String),
          user_name: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(EnvelopeIdsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/transfer_rules',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.optionalKey(Schema.String),
          start_position: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/transfer_rules',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(EnvelopeTransferRuleInformationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/transfer_rules',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(EnvelopeTransferRuleRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/transfer_rules/:envelopeTransferRuleId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, envelopeTransferRuleId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(EnvelopeTransferRuleSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/transfer_rules/:envelopeTransferRuleId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, envelopeTransferRuleId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, envelopeId: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          advanced_update: Schema.optionalKey(Schema.String),
          include: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, envelopeId: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          advanced_update: Schema.optionalKey(Schema.String),
          resend_envelope: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(EnvelopeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/attachments',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, envelopeId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/attachments',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, envelopeId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(EnvelopeAttachmentsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/attachments',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, envelopeId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(EnvelopeAttachmentsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/attachments/:attachmentId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          attachmentId: Schema.String,
          envelopeId: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/attachments/:attachmentId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          attachmentId: Schema.String,
          envelopeId: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AttachmentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/audit_events',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, envelopeId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/comments/transcript',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, envelopeId: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ encoding: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/custom_fields',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, envelopeId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/custom_fields',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, envelopeId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(EnvelopeCustomFieldsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/custom_fields',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, envelopeId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(EnvelopeCustomFieldsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/custom_fields',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, envelopeId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(EnvelopeCustomFieldsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, envelopeId: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          documents_by_userid: Schema.optionalKey(Schema.String),
          include_docgen_formfields: Schema.optionalKey(Schema.String),
          include_metadata: Schema.optionalKey(Schema.String),
          include_tabs: Schema.optionalKey(Schema.String),
          recipient_id: Schema.optionalKey(Schema.String),
          shared_user_id: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, envelopeId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(EnvelopeDefinitionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, envelopeId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(EnvelopeDefinitionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          documentId: Schema.String,
          envelopeId: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          certificate: Schema.optionalKey(Schema.String),
          documents_by_userid: Schema.optionalKey(Schema.String),
          encoding: Schema.optionalKey(Schema.String),
          encrypt: Schema.optionalKey(Schema.String),
          language: Schema.optionalKey(Schema.String),
          recipient_id: Schema.optionalKey(Schema.String),
          shared_user_id: Schema.optionalKey(Schema.String),
          show_changes: Schema.optionalKey(Schema.String),
          watermark: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          documentId: Schema.String,
          envelopeId: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/fields',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          documentId: Schema.String,
          envelopeId: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/fields',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          documentId: Schema.String,
          envelopeId: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(EnvelopeDocumentFieldsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/fields',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          documentId: Schema.String,
          envelopeId: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(EnvelopeDocumentFieldsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/fields',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          documentId: Schema.String,
          envelopeId: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(EnvelopeDocumentFieldsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/html_definitions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          documentId: Schema.String,
          envelopeId: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/pages',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          documentId: Schema.String,
          envelopeId: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.optionalKey(Schema.String),
          dpi: Schema.optionalKey(Schema.String),
          max_height: Schema.optionalKey(Schema.String),
          max_width: Schema.optionalKey(Schema.String),
          nocache: Schema.optionalKey(Schema.String),
          show_changes: Schema.optionalKey(Schema.String),
          start_position: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/pages/:pageNumber',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          documentId: Schema.String,
          envelopeId: Schema.String,
          pageNumber: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/pages/:pageNumber/page_image',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          documentId: Schema.String,
          envelopeId: Schema.String,
          pageNumber: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dpi: Schema.optionalKey(Schema.String),
          max_height: Schema.optionalKey(Schema.String),
          max_width: Schema.optionalKey(Schema.String),
          show_changes: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/pages/:pageNumber/page_image',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          documentId: Schema.String,
          envelopeId: Schema.String,
          pageNumber: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/pages/:pageNumber/tabs',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          documentId: Schema.String,
          envelopeId: Schema.String,
          pageNumber: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/responsive_html_preview',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          documentId: Schema.String,
          envelopeId: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DocumentHtmlDefinitionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/tabs',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          documentId: Schema.String,
          envelopeId: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include_metadata: Schema.optionalKey(Schema.String),
          page_numbers: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/tabs',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          documentId: Schema.String,
          envelopeId: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TabsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/tabs',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          documentId: Schema.String,
          envelopeId: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TabsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/tabs',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          documentId: Schema.String,
          envelopeId: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TabsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/templates',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          documentId: Schema.String,
          envelopeId: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ include: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/templates',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          documentId: Schema.String,
          envelopeId: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ preserve_template_recipient: Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DocumentTemplateListSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/templates/:templateId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          documentId: Schema.String,
          envelopeId: Schema.String,
          templateId: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/email_settings',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, envelopeId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/email_settings',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, envelopeId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(EmailSettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/email_settings',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, envelopeId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(EmailSettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/email_settings',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, envelopeId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/form_data',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, envelopeId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/html_definitions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, envelopeId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/lock',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, envelopeId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/lock',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, envelopeId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(LockRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/lock',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, envelopeId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(LockRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/lock',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, envelopeId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/notification',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, envelopeId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/notification',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, envelopeId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(EnvelopeNotificationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, envelopeId: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include_anchor_tab_locations: Schema.optionalKey(Schema.String),
          include_extended: Schema.optionalKey(Schema.String),
          include_metadata: Schema.optionalKey(Schema.String),
          include_tabs: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, envelopeId: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          combine_same_order_recipients: Schema.optionalKey(Schema.String),
          offline_signing: Schema.optionalKey(Schema.String),
          resend_envelope: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(EnvelopeRecipientsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, envelopeId: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ resend_envelope: Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(EnvelopeRecipientsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, envelopeId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(EnvelopeRecipientsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/document_visibility',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, envelopeId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DocumentVisibilityListSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/:recipientId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          envelopeId: Schema.String,
          recipientId: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/:recipientId/consumer_disclosure',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          envelopeId: Schema.String,
          recipientId: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ langCode: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/:recipientId/consumer_disclosure/:langCode',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          envelopeId: Schema.String,
          langCode: Schema.String,
          recipientId: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ langCode: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/:recipientId/document_visibility',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          envelopeId: Schema.String,
          recipientId: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/:recipientId/document_visibility',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          envelopeId: Schema.String,
          recipientId: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DocumentVisibilityListSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/:recipientId/identity_proof_token',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          envelopeId: Schema.String,
          recipientId: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/:recipientId/initials_image',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          envelopeId: Schema.String,
          recipientId: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ include_chrome: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/:recipientId/initials_image',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          envelopeId: Schema.String,
          recipientId: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/:recipientId/signature',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          envelopeId: Schema.String,
          recipientId: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/:recipientId/signature_image',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          envelopeId: Schema.String,
          recipientId: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ include_chrome: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/:recipientId/signature_image',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          envelopeId: Schema.String,
          recipientId: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/:recipientId/tabs',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          envelopeId: Schema.String,
          recipientId: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include_anchor_tab_locations: Schema.optionalKey(Schema.String),
          include_metadata: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/:recipientId/tabs',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          envelopeId: Schema.String,
          recipientId: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(EnvelopeRecipientTabsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/:recipientId/tabs',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          envelopeId: Schema.String,
          recipientId: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(EnvelopeRecipientTabsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/:recipientId/tabs',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          envelopeId: Schema.String,
          recipientId: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(EnvelopeRecipientTabsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/:recipientId/views/identity_manual_review',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          envelopeId: Schema.String,
          recipientId: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/responsive_html_preview',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, envelopeId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DocumentHtmlDefinitionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/tabs_blob',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, envelopeId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/tabs_blob',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, envelopeId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/templates',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, envelopeId: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ include: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/templates',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, envelopeId: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ preserve_template_recipient: Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DocumentTemplateListSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/views/correct',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, envelopeId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CorrectViewRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/views/correct',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, envelopeId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CorrectViewRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/views/edit',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, envelopeId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ReturnUrlRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/views/recipient',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, envelopeId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(RecipientViewRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/views/recipient_preview',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, envelopeId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(RecipientPreviewRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/views/sender',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, envelopeId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ReturnUrlRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/views/shared',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, envelopeId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(RecipientViewRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/workflow',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, envelopeId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/workflow',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, envelopeId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WorkflowSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/workflow',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, envelopeId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/workflow/scheduledSending',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, envelopeId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/workflow/scheduledSending',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, envelopeId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ScheduledSendingSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/workflow/scheduledSending',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, envelopeId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/workflow/steps',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, envelopeId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WorkflowStepSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/workflow/steps/:workflowStepId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          envelopeId: Schema.String,
          workflowStepId: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/workflow/steps/:workflowStepId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          envelopeId: Schema.String,
          workflowStepId: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WorkflowStepSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/workflow/steps/:workflowStepId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          envelopeId: Schema.String,
          workflowStepId: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/workflow/steps/:workflowStepId/delayedRouting',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          envelopeId: Schema.String,
          workflowStepId: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/workflow/steps/:workflowStepId/delayedRouting',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          envelopeId: Schema.String,
          workflowStepId: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DelayedRoutingSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/workflow/steps/:workflowStepId/delayedRouting',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          envelopeId: Schema.String,
          workflowStepId: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/favorite_templates',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/favorite_templates',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(FavoriteTemplatesInfoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/favorite_templates',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(FavoriteTemplatesInfoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/folders',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.optionalKey(Schema.String),
          include: Schema.optionalKey(Schema.String),
          include_items: Schema.optionalKey(Schema.String),
          start_position: Schema.optionalKey(Schema.String),
          sub_folder_depth: Schema.optionalKey(Schema.String),
          template: Schema.optionalKey(Schema.String),
          user_filter: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/folders/:folderId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, folderId: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from_date: Schema.optionalKey(Schema.String),
          include_items: Schema.optionalKey(Schema.String),
          owner_email: Schema.optionalKey(Schema.String),
          owner_name: Schema.optionalKey(Schema.String),
          search_text: Schema.optionalKey(Schema.String),
          start_position: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.String),
          to_date: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/folders/:folderId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, folderId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(FoldersRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/groups',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.optionalKey(Schema.String),
          group_type: Schema.optionalKey(Schema.String),
          include_usercount: Schema.optionalKey(Schema.String),
          search_text: Schema.optionalKey(Schema.String),
          start_position: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/groups',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(GroupInformationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/groups',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(GroupInformationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/groups',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(GroupInformationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/groups/:groupId/brands',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, groupId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/groups/:groupId/brands',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, groupId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(BrandsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/groups/:groupId/brands',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, groupId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(BrandsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/groups/:groupId/users',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, groupId: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.optionalKey(Schema.String),
          start_position: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/groups/:groupId/users',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, groupId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UserInfoListSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/groups/:groupId/users',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, groupId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UserInfoListSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/identity_verification',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/payment_gateway_accounts',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/permission_profiles',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ include: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/permission_profiles',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ include: Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PermissionProfileSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/permission_profiles/:permissionProfileId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, permissionProfileId: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ include: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/permission_profiles/:permissionProfileId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, permissionProfileId: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ include: Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PermissionProfileSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/permission_profiles/:permissionProfileId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, permissionProfileId: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ move_users_to: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/powerforms',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from_date: Schema.optionalKey(Schema.String),
          order: Schema.optionalKey(Schema.String),
          order_by: Schema.optionalKey(Schema.String),
          search_fields: Schema.optionalKey(Schema.String),
          search_text: Schema.optionalKey(Schema.String),
          to_date: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/powerforms',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(PowerFormSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/powerforms',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(PowerFormsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/powerforms/senders',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ start_position: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/powerforms/:powerFormId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, powerFormId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/powerforms/:powerFormId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, powerFormId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PowerFormSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/powerforms/:powerFormId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, powerFormId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/powerforms/:powerFormId/form_data',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, powerFormId: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data_layout: Schema.optionalKey(Schema.String),
          from_date: Schema.optionalKey(Schema.String),
          to_date: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/recipient_names',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ email: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/seals',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/search_folders/:searchFolderId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, searchFolderId: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          all: Schema.optionalKey(Schema.String),
          count: Schema.optionalKey(Schema.String),
          from_date: Schema.optionalKey(Schema.String),
          include_recipients: Schema.optionalKey(Schema.String),
          order: Schema.optionalKey(Schema.String),
          order_by: Schema.optionalKey(Schema.String),
          start_position: Schema.optionalKey(Schema.String),
          to_date: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/settings',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/settings',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(AccountSettingsInformationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/settings/bcc_email_archives',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.optionalKey(Schema.String),
          start_position: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/settings/bcc_email_archives',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(BccEmailArchiveSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/settings/bcc_email_archives/:bccEmailArchiveId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, bccEmailArchiveId: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.optionalKey(Schema.String),
          start_position: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/settings/bcc_email_archives/:bccEmailArchiveId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, bccEmailArchiveId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/settings/enote_configuration',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/settings/enote_configuration',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ENoteConfigurationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/settings/enote_configuration',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/settings/envelope_purge_configuration',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/settings/envelope_purge_configuration',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(EnvelopePurgeConfigurationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/settings/notification_defaults',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/settings/notification_defaults',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(NotificationDefaultsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/settings/password_rules',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/settings/password_rules',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(AccountPasswordRulesSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/settings/tabs',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/settings/tabs',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(TabAccountSettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/shared_access',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.optionalKey(Schema.String),
          envelopes_not_shared_user_status: Schema.optionalKey(Schema.String),
          folder_ids: Schema.optionalKey(Schema.String),
          item_type: Schema.optionalKey(Schema.String),
          search_text: Schema.optionalKey(Schema.String),
          shared: Schema.optionalKey(Schema.String),
          start_position: Schema.optionalKey(Schema.String),
          user_ids: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/shared_access',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          item_type: Schema.optionalKey(Schema.String),
          preserve_existing_shared_access: Schema.optionalKey(Schema.String),
          user_ids: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AccountSharedAccessSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/signatureProviders',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/signatures',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stamp_format: Schema.optionalKey(Schema.String),
          stamp_name: Schema.optionalKey(Schema.String),
          stamp_type: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/signatures',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(AccountSignaturesInformationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/signatures',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ decode_only: Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AccountSignaturesInformationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/signatures/:signatureId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, signatureId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/signatures/:signatureId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, signatureId: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ close_existing_signature: Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AccountSignatureDefinitionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/signatures/:signatureId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, signatureId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/signatures/:signatureId/:imageType',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          imageType: Schema.String,
          signatureId: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ include_chrome: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/signatures/:signatureId/:imageType',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          imageType: Schema.String,
          signatureId: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ transparent_png: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/signatures/:signatureId/:imageType',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          imageType: Schema.String,
          signatureId: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/signing_groups',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_type: Schema.optionalKey(Schema.String),
          include_users: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/signing_groups',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(SigningGroupInformationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/signing_groups',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(SigningGroupInformationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/signing_groups',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(SigningGroupInformationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/signing_groups/:signingGroupId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, signingGroupId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/signing_groups/:signingGroupId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, signingGroupId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SigningGroupSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/signing_groups/:signingGroupId/users',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, signingGroupId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/signing_groups/:signingGroupId/users',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, signingGroupId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SigningGroupUsersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/signing_groups/:signingGroupId/users',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, signingGroupId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SigningGroupUsersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/supported_languages',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/tab_definitions',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ custom_tab_only: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/tab_definitions',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(TabMetadataSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/tab_definitions/:customTabId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, customTabId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/tab_definitions/:customTabId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, customTabId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TabMetadataSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/tab_definitions/:customTabId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, customTabId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/templates',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.optionalKey(Schema.String),
          created_from_date: Schema.optionalKey(Schema.String),
          created_to_date: Schema.optionalKey(Schema.String),
          folder_ids: Schema.optionalKey(Schema.String),
          folder_types: Schema.optionalKey(Schema.String),
          from_date: Schema.optionalKey(Schema.String),
          include: Schema.optionalKey(Schema.String),
          is_deleted_template_only: Schema.optionalKey(Schema.String),
          is_download: Schema.optionalKey(Schema.String),
          modified_from_date: Schema.optionalKey(Schema.String),
          modified_to_date: Schema.optionalKey(Schema.String),
          order: Schema.optionalKey(Schema.String),
          order_by: Schema.optionalKey(Schema.String),
          search_fields: Schema.optionalKey(Schema.String),
          search_text: Schema.optionalKey(Schema.String),
          shared_by_me: Schema.optionalKey(Schema.String),
          start_position: Schema.optionalKey(Schema.String),
          template_ids: Schema.optionalKey(Schema.String),
          to_date: Schema.optionalKey(Schema.String),
          used_from_date: Schema.optionalKey(Schema.String),
          used_to_date: Schema.optionalKey(Schema.String),
          user_filter: Schema.optionalKey(Schema.String),
          user_id: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/templates',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(EnvelopeTemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, templateId: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ include: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, templateId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(EnvelopeTemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/custom_fields',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, templateId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId/custom_fields',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, templateId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TemplateCustomFieldsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/templates/:templateId/custom_fields',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, templateId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TemplateCustomFieldsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/templates/:templateId/custom_fields',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, templateId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TemplateCustomFieldsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/documents',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, templateId: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ include_tabs: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId/documents',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, templateId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(EnvelopeDefinitionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/templates/:templateId/documents',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, templateId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(EnvelopeDefinitionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          documentId: Schema.String,
          templateId: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          encrypt: Schema.optionalKey(Schema.String),
          show_changes: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          documentId: Schema.String,
          templateId: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ is_envelope_definition: Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(EnvelopeDefinitionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId/fields',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          documentId: Schema.String,
          templateId: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId/fields',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          documentId: Schema.String,
          templateId: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DocumentFieldsInformationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId/fields',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          documentId: Schema.String,
          templateId: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DocumentFieldsInformationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId/fields',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          documentId: Schema.String,
          templateId: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DocumentFieldsInformationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId/html_definitions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          documentId: Schema.String,
          templateId: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId/pages',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          documentId: Schema.String,
          templateId: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.optionalKey(Schema.String),
          dpi: Schema.optionalKey(Schema.String),
          max_height: Schema.optionalKey(Schema.String),
          max_width: Schema.optionalKey(Schema.String),
          nocache: Schema.optionalKey(Schema.String),
          show_changes: Schema.optionalKey(Schema.String),
          start_position: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId/pages/:pageNumber',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          documentId: Schema.String,
          pageNumber: Schema.String,
          templateId: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId/pages/:pageNumber/page_image',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          documentId: Schema.String,
          pageNumber: Schema.String,
          templateId: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dpi: Schema.optionalKey(Schema.String),
          max_height: Schema.optionalKey(Schema.String),
          max_width: Schema.optionalKey(Schema.String),
          show_changes: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId/pages/:pageNumber/page_image',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          documentId: Schema.String,
          pageNumber: Schema.String,
          templateId: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId/pages/:pageNumber/tabs',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          documentId: Schema.String,
          pageNumber: Schema.String,
          templateId: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId/responsive_html_preview',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          documentId: Schema.String,
          templateId: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DocumentHtmlDefinitionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId/tabs',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          documentId: Schema.String,
          templateId: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ page_numbers: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId/tabs',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          documentId: Schema.String,
          templateId: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TemplateTabsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId/tabs',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          documentId: Schema.String,
          templateId: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TemplateTabsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId/tabs',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          documentId: Schema.String,
          templateId: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TemplateTabsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/html_definitions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, templateId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/lock',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, templateId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId/lock',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, templateId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(LockRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/templates/:templateId/lock',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, templateId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(LockRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/templates/:templateId/lock',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, templateId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(LockRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/notification',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, templateId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId/notification',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, templateId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TemplateNotificationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/recipients',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, templateId: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include_anchor_tab_locations: Schema.optionalKey(Schema.String),
          include_extended: Schema.optionalKey(Schema.String),
          include_tabs: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId/recipients',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, templateId: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ resend_envelope: Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TemplateRecipientsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/templates/:templateId/recipients',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, templateId: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ resend_envelope: Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TemplateRecipientsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/templates/:templateId/recipients',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, templateId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TemplateRecipientsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId/recipients/document_visibility',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, templateId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TemplateDocumentVisibilityListSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/templates/:templateId/recipients/:recipientId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          recipientId: Schema.String,
          templateId: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TemplateRecipientsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/templates/:templateId/recipients/:recipientId/bulk_recipients',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          recipientId: Schema.String,
          templateId: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/recipients/:recipientId/document_visibility',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          recipientId: Schema.String,
          templateId: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId/recipients/:recipientId/document_visibility',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          recipientId: Schema.String,
          templateId: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TemplateDocumentVisibilityListSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/recipients/:recipientId/tabs',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          recipientId: Schema.String,
          templateId: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include_anchor_tab_locations: Schema.optionalKey(Schema.String),
          include_metadata: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId/recipients/:recipientId/tabs',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          recipientId: Schema.String,
          templateId: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TemplateTabsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/templates/:templateId/recipients/:recipientId/tabs',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          recipientId: Schema.String,
          templateId: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TemplateTabsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/templates/:templateId/recipients/:recipientId/tabs',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          recipientId: Schema.String,
          templateId: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TemplateTabsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/templates/:templateId/responsive_html_preview',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, templateId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DocumentHtmlDefinitionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/templates/:templateId/views/edit',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, templateId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ReturnUrlRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/templates/:templateId/views/recipient_preview',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, templateId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(RecipientPreviewRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/workflow',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, templateId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId/workflow',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, templateId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WorkflowSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/templates/:templateId/workflow',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, templateId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/workflow/scheduledSending',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, templateId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId/workflow/scheduledSending',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, templateId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ScheduledSendingSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/templates/:templateId/workflow/scheduledSending',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, templateId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/templates/:templateId/workflow/steps',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, templateId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WorkflowStepSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/workflow/steps/:workflowStepId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          templateId: Schema.String,
          workflowStepId: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId/workflow/steps/:workflowStepId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          templateId: Schema.String,
          workflowStepId: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WorkflowStepSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/templates/:templateId/workflow/steps/:workflowStepId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          templateId: Schema.String,
          workflowStepId: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/workflow/steps/:workflowStepId/delayedRouting',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          templateId: Schema.String,
          workflowStepId: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId/workflow/steps/:workflowStepId/delayedRouting',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          templateId: Schema.String,
          workflowStepId: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DelayedRoutingSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/templates/:templateId/workflow/steps/:workflowStepId/delayedRouting',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          templateId: Schema.String,
          workflowStepId: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId/:templatePart',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          templateId: Schema.String,
          templatePart: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GroupInformationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/templates/:templateId/:templatePart',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          templateId: Schema.String,
          templatePart: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GroupInformationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/unsupported_file_types',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/users',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          additional_info: Schema.optionalKey(Schema.String),
          alternate_admins_only: Schema.optionalKey(Schema.String),
          count: Schema.optionalKey(Schema.String),
          domain_users_only: Schema.optionalKey(Schema.String),
          email: Schema.optionalKey(Schema.String),
          email_substring: Schema.optionalKey(Schema.String),
          group_id: Schema.optionalKey(Schema.String),
          include_usersettings_for_csv: Schema.optionalKey(Schema.String),
          login_status: Schema.optionalKey(Schema.String),
          not_group_id: Schema.optionalKey(Schema.String),
          start_position: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.String),
          user_name_substring: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/users',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ allow_all_languages: Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UserInformationListSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/users',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(NewUsersDefinitionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/users',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ delete: Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UserInfoListSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/users/:userId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String, userId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          additional_info: Schema.optionalKey(Schema.String),
          email: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/users/:userId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String, userId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ allow_all_languages: Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UserInformationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/users/:userId/cloud_storage',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String, userId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ redirectUrl: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/users/:userId/cloud_storage',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String, userId: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CloudStorageProvidersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/users/:userId/cloud_storage',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String, userId: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CloudStorageProvidersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/users/:userId/cloud_storage/:serviceId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          serviceId: Schema.String,
          userId: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ redirectUrl: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/users/:userId/cloud_storage/:serviceId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          serviceId: Schema.String,
          userId: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/users/:userId/cloud_storage/:serviceId/folders',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          serviceId: Schema.String,
          userId: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cloud_storage_folder_path: Schema.optionalKey(Schema.String),
          count: Schema.optionalKey(Schema.String),
          order: Schema.optionalKey(Schema.String),
          order_by: Schema.optionalKey(Schema.String),
          search_text: Schema.optionalKey(Schema.String),
          start_position: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/users/:userId/cloud_storage/:serviceId/folders/:folderId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          folderId: Schema.String,
          serviceId: Schema.String,
          userId: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cloud_storage_folder_path: Schema.optionalKey(Schema.String),
          cloud_storage_folderid_plain: Schema.optionalKey(Schema.String),
          count: Schema.optionalKey(Schema.String),
          order: Schema.optionalKey(Schema.String),
          order_by: Schema.optionalKey(Schema.String),
          search_text: Schema.optionalKey(Schema.String),
          start_position: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/users/:userId/custom_settings',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String, userId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/users/:userId/custom_settings',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String, userId: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CustomSettingsInformationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/users/:userId/custom_settings',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String, userId: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CustomSettingsInformationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/users/:userId/profile',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String, userId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/users/:userId/profile',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String, userId: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UserProfileSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/users/:userId/profile/image',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String, userId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ encoding: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/users/:userId/profile/image',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String, userId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/users/:userId/profile/image',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String, userId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/users/:userId/settings',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String, userId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/users/:userId/settings',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String, userId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ allow_all_languages: Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UserSettingsInformationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/users/:userId/signatures',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String, userId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ stamp_type: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/users/:userId/signatures',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String, userId: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UserSignaturesInformationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/users/:userId/signatures',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String, userId: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UserSignaturesInformationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/users/:userId/signatures/:signatureId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          signatureId: Schema.String,
          userId: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/users/:userId/signatures/:signatureId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          signatureId: Schema.String,
          userId: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ close_existing_signature: Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UserSignatureDefinitionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/users/:userId/signatures/:signatureId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          signatureId: Schema.String,
          userId: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/users/:userId/signatures/:signatureId/:imageType',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          imageType: Schema.String,
          signatureId: Schema.String,
          userId: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ include_chrome: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/users/:userId/signatures/:signatureId/:imageType',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          imageType: Schema.String,
          signatureId: Schema.String,
          userId: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ transparent_png: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/users/:userId/signatures/:signatureId/:imageType',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          imageType: Schema.String,
          signatureId: Schema.String,
          userId: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/views/console',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ConsoleViewRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/watermark',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/watermark',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(WatermarkSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/watermark/preview',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(WatermarkSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/workspaces',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/workspaces',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(WorkspaceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/workspaces/:workspaceId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, workspaceId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/workspaces/:workspaceId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, workspaceId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WorkspaceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/workspaces/:workspaceId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, workspaceId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/workspaces/:workspaceId/folders/:folderId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          folderId: Schema.String,
          workspaceId: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.optionalKey(Schema.String),
          include_files: Schema.optionalKey(Schema.String),
          include_sub_folders: Schema.optionalKey(Schema.String),
          include_thumbnails: Schema.optionalKey(Schema.String),
          include_user_detail: Schema.optionalKey(Schema.String),
          start_position: Schema.optionalKey(Schema.String),
          workspace_user_id: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/workspaces/:workspaceId/folders/:folderId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          folderId: Schema.String,
          workspaceId: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WorkspaceItemListSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/workspaces/:workspaceId/folders/:folderId/files',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          folderId: Schema.String,
          workspaceId: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/workspaces/:workspaceId/folders/:folderId/files/:fileId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          fileId: Schema.String,
          folderId: Schema.String,
          workspaceId: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          is_download: Schema.optionalKey(Schema.String),
          pdf_version: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/workspaces/:workspaceId/folders/:folderId/files/:fileId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          fileId: Schema.String,
          folderId: Schema.String,
          workspaceId: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/workspaces/:workspaceId/folders/:folderId/files/:fileId/pages',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String,
          fileId: Schema.String,
          folderId: Schema.String,
          workspaceId: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.optionalKey(Schema.String),
          dpi: Schema.optionalKey(Schema.String),
          max_height: Schema.optionalKey(Schema.String),
          max_width: Schema.optionalKey(Schema.String),
          start_position: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2.1/billing_plans', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2.1/billing_plans/:billingPlanId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ billingPlanId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/current_user/notary',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ include_jurisdictions: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/current_user/notary',
    sValidator('json', Schema.toStandardSchemaV1(NotarySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/current_user/notary',
    sValidator('json', Schema.toStandardSchemaV1(NotarySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/current_user/notary/journals',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.optionalKey(Schema.String),
          search_text: Schema.optionalKey(Schema.String),
          start_position: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2.1/current_user/notary/jurisdictions', (c) => { throw new Error('Not implemented') })
  .post(
    '/v2.1/current_user/notary/jurisdictions',
    sValidator('json', Schema.toStandardSchemaV1(NotaryJurisdictionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/current_user/notary/jurisdictions/:jurisdictionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ jurisdictionId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/current_user/notary/jurisdictions/:jurisdictionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ jurisdictionId: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NotaryJurisdictionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/current_user/notary/jurisdictions/:jurisdictionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ jurisdictionId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2.1/current_user/password_rules', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2.1/diagnostics/request_logs',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ encoding: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v2.1/diagnostics/request_logs', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2.1/diagnostics/request_logs/:requestLogId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ requestLogId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2.1/diagnostics/settings', (c) => { throw new Error('Not implemented') })
  .put(
    '/v2.1/diagnostics/settings',
    sValidator('json', Schema.toStandardSchemaV1(DiagnosticsSettingsInformationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
