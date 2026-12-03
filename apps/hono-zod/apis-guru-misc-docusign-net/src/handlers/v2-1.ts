import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
  .post('/v2.1/accounts', sValidator('json', NewAccountDefinitionSchema), (c) => { throw new Error('Not implemented') })
  .get('/v2.1/accounts/provisioning', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2.1/accounts/:accountId',
    sValidator('param', z.object({ accountId: z.string() })),
    sValidator('query', z.object({ include_account_settings: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId',
    sValidator('param', z.object({ accountId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/billing_charges',
    sValidator('param', z.object({ accountId: z.string() })),
    sValidator('query', z.object({ include_charges: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/billing_invoices',
    sValidator('param', z.object({ accountId: z.string() })),
    sValidator(
      'query',
      z.object({ from_date: z.string().exactOptional(), to_date: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/billing_invoices/:invoiceId',
    sValidator('param', z.object({ accountId: z.string(), invoiceId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/billing_invoices_past_due',
    sValidator('param', z.object({ accountId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/billing_payments',
    sValidator('param', z.object({ accountId: z.string() })),
    sValidator(
      'query',
      z.object({ from_date: z.string().exactOptional(), to_date: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/billing_payments',
    sValidator('param', z.object({ accountId: z.string() })),
    sValidator('json', BillingPaymentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/billing_payments/:paymentId',
    sValidator('param', z.object({ accountId: z.string(), paymentId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/billing_plan',
    sValidator('param', z.object({ accountId: z.string() })),
    sValidator(
      'query',
      z.object({
        include_credit_card_information: z.string().exactOptional(),
        include_downgrade_information: z.string().exactOptional(),
        include_metadata: z.string().exactOptional(),
        include_successor_plans: z.string().exactOptional(),
        include_tax_exempt_id: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/billing_plan',
    sValidator('param', z.object({ accountId: z.string() })),
    sValidator('query', z.object({ preview_billing_plan: z.string().exactOptional() })),
    sValidator('json', BillingPlanInformationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/billing_plan/credit_card',
    sValidator('param', z.object({ accountId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/billing_plan/downgrade',
    sValidator('param', z.object({ accountId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/billing_plan/downgrade',
    sValidator('param', z.object({ accountId: z.string() })),
    sValidator('json', DowngradeBillingPlanInformationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/billing_plan/purchased_envelopes',
    sValidator('param', z.object({ accountId: z.string() })),
    sValidator('json', PurchasedEnvelopesInformationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/brands',
    sValidator('param', z.object({ accountId: z.string() })),
    sValidator(
      'query',
      z.object({
        exclude_distributor_brand: z.string().exactOptional(),
        include_logos: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/brands',
    sValidator('param', z.object({ accountId: z.string() })),
    sValidator('json', BrandSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/brands',
    sValidator('param', z.object({ accountId: z.string() })),
    sValidator('json', BrandsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/brands/:brandId',
    sValidator('param', z.object({ accountId: z.string(), brandId: z.string() })),
    sValidator(
      'query',
      z.object({
        include_external_references: z.string().exactOptional(),
        include_logos: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/brands/:brandId',
    sValidator('param', z.object({ accountId: z.string(), brandId: z.string() })),
    sValidator('query', z.object({ replace_brand: z.string().exactOptional() })),
    sValidator('json', BrandSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/brands/:brandId',
    sValidator('param', z.object({ accountId: z.string(), brandId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/brands/:brandId/file',
    sValidator('param', z.object({ accountId: z.string(), brandId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/brands/:brandId/logos/:logoType',
    sValidator(
      'param',
      z.object({ accountId: z.string(), brandId: z.string(), logoType: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/brands/:brandId/logos/:logoType',
    sValidator(
      'param',
      z.object({ accountId: z.string(), brandId: z.string(), logoType: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/brands/:brandId/logos/:logoType',
    sValidator(
      'param',
      z.object({ accountId: z.string(), brandId: z.string(), logoType: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/brands/:brandId/resources',
    sValidator('param', z.object({ accountId: z.string(), brandId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/brands/:brandId/resources/:resourceContentType',
    sValidator(
      'param',
      z.object({ accountId: z.string(), brandId: z.string(), resourceContentType: z.string() }),
    ),
    sValidator(
      'query',
      z.object({ langcode: z.string().exactOptional(), return_master: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/brands/:brandId/resources/:resourceContentType',
    sValidator(
      'param',
      z.object({ accountId: z.string(), brandId: z.string(), resourceContentType: z.string() }),
    ),
    sValidator(
      'form',
      z.object({ 'file.xml': z.file().meta({ description: 'Brand resource XML file.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/bulk_send_batch',
    sValidator('param', z.object({ accountId: z.string() })),
    sValidator(
      'query',
      z.object({
        batch_ids: z.string().exactOptional(),
        count: z.string().exactOptional(),
        from_date: z.string().exactOptional(),
        search_text: z.string().exactOptional(),
        start_position: z.string().exactOptional(),
        status: z.string().exactOptional(),
        to_date: z.string().exactOptional(),
        user_id: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/bulk_send_batch/:bulkSendBatchId',
    sValidator('param', z.object({ accountId: z.string(), bulkSendBatchId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/bulk_send_batch/:bulkSendBatchId',
    sValidator('param', z.object({ accountId: z.string(), bulkSendBatchId: z.string() })),
    sValidator('json', BulkSendBatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/bulk_send_batch/:bulkSendBatchId/envelopes',
    sValidator('param', z.object({ accountId: z.string(), bulkSendBatchId: z.string() })),
    sValidator(
      'query',
      z.object({
        count: z.string().exactOptional(),
        include: z.string().exactOptional(),
        order: z.string().exactOptional(),
        order_by: z.string().exactOptional(),
        search_text: z.string().exactOptional(),
        start_position: z.string().exactOptional(),
        status: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/bulk_send_batch/:bulkSendBatchId/:bulkAction',
    sValidator(
      'param',
      z.object({ accountId: z.string(), bulkAction: z.string(), bulkSendBatchId: z.string() }),
    ),
    sValidator('json', BulkSendBatchActionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/bulk_send_lists',
    sValidator('param', z.object({ accountId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/bulk_send_lists',
    sValidator('param', z.object({ accountId: z.string() })),
    sValidator('json', BulkSendingListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/bulk_send_lists/:bulkSendListId',
    sValidator('param', z.object({ accountId: z.string(), bulkSendListId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/bulk_send_lists/:bulkSendListId',
    sValidator('param', z.object({ accountId: z.string(), bulkSendListId: z.string() })),
    sValidator('json', BulkSendingListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/bulk_send_lists/:bulkSendListId',
    sValidator('param', z.object({ accountId: z.string(), bulkSendListId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/bulk_send_lists/:bulkSendListId/send',
    sValidator('param', z.object({ accountId: z.string(), bulkSendListId: z.string() })),
    sValidator('json', BulkSendRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/bulk_send_lists/:bulkSendListId/test',
    sValidator('param', z.object({ accountId: z.string(), bulkSendListId: z.string() })),
    sValidator('json', BulkSendRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/captive_recipients/:recipientPart',
    sValidator('param', z.object({ accountId: z.string(), recipientPart: z.string() })),
    sValidator('json', CaptiveRecipientInformationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/chunked_uploads',
    sValidator('param', z.object({ accountId: z.string() })),
    sValidator('json', ChunkedUploadRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/chunked_uploads/:chunkedUploadId',
    sValidator('param', z.object({ accountId: z.string(), chunkedUploadId: z.string() })),
    sValidator('query', z.object({ include: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/chunked_uploads/:chunkedUploadId',
    sValidator('param', z.object({ accountId: z.string(), chunkedUploadId: z.string() })),
    sValidator('query', z.object({ action: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/chunked_uploads/:chunkedUploadId',
    sValidator('param', z.object({ accountId: z.string(), chunkedUploadId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/chunked_uploads/:chunkedUploadId/:chunkedUploadPartSeq',
    sValidator(
      'param',
      z.object({
        accountId: z.string(),
        chunkedUploadId: z.string(),
        chunkedUploadPartSeq: z.string(),
      }),
    ),
    sValidator('json', ChunkedUploadRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/connect',
    sValidator('param', z.object({ accountId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/connect',
    sValidator('param', z.object({ accountId: z.string() })),
    sValidator('json', ConnectCustomConfigurationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/connect',
    sValidator('param', z.object({ accountId: z.string() })),
    sValidator('json', ConnectCustomConfigurationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/connect/envelopes/publish/historical',
    sValidator('param', z.object({ accountId: z.string() })),
    sValidator('json', ConnectHistoricalEnvelopeRepublishSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/connect/envelopes/retry_queue',
    sValidator('param', z.object({ accountId: z.string() })),
    sValidator('json', ConnectFailureFilterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/connect/envelopes/:envelopeId/retry_queue',
    sValidator('param', z.object({ accountId: z.string(), envelopeId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/connect/failures',
    sValidator('param', z.object({ accountId: z.string() })),
    sValidator(
      'query',
      z.object({ from_date: z.string().exactOptional(), to_date: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/connect/failures/:failureId',
    sValidator('param', z.object({ accountId: z.string(), failureId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/connect/logs',
    sValidator('param', z.object({ accountId: z.string() })),
    sValidator(
      'query',
      z.object({ from_date: z.string().exactOptional(), to_date: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/connect/logs',
    sValidator('param', z.object({ accountId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/connect/logs/:logId',
    sValidator('param', z.object({ accountId: z.string(), logId: z.string() })),
    sValidator('query', z.object({ additional_info: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/connect/logs/:logId',
    sValidator('param', z.object({ accountId: z.string(), logId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/connect/oauth',
    sValidator('param', z.object({ accountId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/connect/oauth',
    sValidator('param', z.object({ accountId: z.string() })),
    sValidator('json', ConnectOAuthConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/connect/oauth',
    sValidator('param', z.object({ accountId: z.string() })),
    sValidator('json', ConnectOAuthConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/connect/oauth',
    sValidator('param', z.object({ accountId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/connect/:connectId',
    sValidator('param', z.object({ accountId: z.string(), connectId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/connect/:connectId',
    sValidator('param', z.object({ accountId: z.string(), connectId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/connect/:connectId/all/users',
    sValidator('param', z.object({ accountId: z.string(), connectId: z.string() })),
    sValidator(
      'query',
      z.object({
        count: z.string().exactOptional(),
        domain_users_only: z.string().exactOptional(),
        email_substring: z.string().exactOptional(),
        start_position: z.string().exactOptional(),
        status: z.string().exactOptional(),
        user_name_substring: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/connect/:connectId/users',
    sValidator('param', z.object({ accountId: z.string(), connectId: z.string() })),
    sValidator(
      'query',
      z.object({
        count: z.string().exactOptional(),
        email_substring: z.string().exactOptional(),
        list_included_users: z.string().exactOptional(),
        start_position: z.string().exactOptional(),
        status: z.string().exactOptional(),
        user_name_substring: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/consumer_disclosure',
    sValidator('param', z.object({ accountId: z.string() })),
    sValidator('query', z.object({ langCode: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/consumer_disclosure/:langCode',
    sValidator('param', z.object({ accountId: z.string(), langCode: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/consumer_disclosure/:langCode',
    sValidator('param', z.object({ accountId: z.string(), langCode: z.string() })),
    sValidator('query', z.object({ include_metadata: z.string().exactOptional() })),
    sValidator('json', ConsumerDisclosureSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/contacts',
    sValidator('param', z.object({ accountId: z.string() })),
    sValidator('json', ContactModRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/contacts',
    sValidator('param', z.object({ accountId: z.string() })),
    sValidator('json', ContactModRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/contacts',
    sValidator('param', z.object({ accountId: z.string() })),
    sValidator('json', ContactModRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/contacts/:contactId',
    sValidator('param', z.object({ accountId: z.string(), contactId: z.string() })),
    sValidator('query', z.object({ cloud_provider: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/contacts/:contactId',
    sValidator('param', z.object({ accountId: z.string(), contactId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/custom_fields',
    sValidator('param', z.object({ accountId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/custom_fields',
    sValidator('param', z.object({ accountId: z.string() })),
    sValidator('query', z.object({ apply_to_templates: z.string().exactOptional() })),
    sValidator('json', CustomFieldSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/custom_fields/:customFieldId',
    sValidator('param', z.object({ accountId: z.string(), customFieldId: z.string() })),
    sValidator('query', z.object({ apply_to_templates: z.string().exactOptional() })),
    sValidator('json', CustomFieldSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/custom_fields/:customFieldId',
    sValidator('param', z.object({ accountId: z.string(), customFieldId: z.string() })),
    sValidator('query', z.object({ apply_to_templates: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes',
    sValidator('param', z.object({ accountId: z.string() })),
    sValidator(
      'query',
      z.object({
        ac_status: z.string().exactOptional(),
        block: z.string().exactOptional(),
        cdse_mode: z.string().exactOptional(),
        continuation_token: z.string().exactOptional(),
        count: z.string().exactOptional(),
        custom_field: z.string().exactOptional(),
        email: z.string().exactOptional(),
        envelope_ids: z.string().exactOptional(),
        exclude: z.string().exactOptional(),
        folder_ids: z.string().exactOptional(),
        folder_types: z.string().exactOptional(),
        from_date: z.string().exactOptional(),
        from_to_status: z.string().exactOptional(),
        include: z.string().exactOptional(),
        include_purge_information: z.string().exactOptional(),
        intersecting_folder_ids: z.string().exactOptional(),
        last_queried_date: z.string().exactOptional(),
        order: z.string().exactOptional(),
        order_by: z.string().exactOptional(),
        powerformids: z.string().exactOptional(),
        query_budget: z.string().exactOptional(),
        requester_date_format: z.string().exactOptional(),
        search_text: z.string().exactOptional(),
        start_position: z.string().exactOptional(),
        status: z.string().exactOptional(),
        to_date: z.string().exactOptional(),
        transaction_ids: z.string().exactOptional(),
        user_filter: z.string().exactOptional(),
        user_id: z.string().exactOptional(),
        user_name: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes',
    sValidator('param', z.object({ accountId: z.string() })),
    sValidator(
      'query',
      z.object({
        cdse_mode: z.string().exactOptional(),
        change_routing_order: z.string().exactOptional(),
        completed_documents_only: z.string().exactOptional(),
        merge_roles_on_draft: z.string().exactOptional(),
      }),
    ),
    sValidator('json', EnvelopeDefinitionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/status',
    sValidator('param', z.object({ accountId: z.string() })),
    sValidator(
      'query',
      z.object({
        ac_status: z.string().exactOptional(),
        block: z.string().exactOptional(),
        count: z.string().exactOptional(),
        email: z.string().exactOptional(),
        envelope_ids: z.string().exactOptional(),
        from_date: z.string().exactOptional(),
        from_to_status: z.string().exactOptional(),
        start_position: z.string().exactOptional(),
        status: z.string().exactOptional(),
        to_date: z.string().exactOptional(),
        transaction_ids: z.string().exactOptional(),
        user_name: z.string().exactOptional(),
      }),
    ),
    sValidator('json', EnvelopeIdsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/transfer_rules',
    sValidator('param', z.object({ accountId: z.string() })),
    sValidator(
      'query',
      z.object({ count: z.string().exactOptional(), start_position: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/transfer_rules',
    sValidator('param', z.object({ accountId: z.string() })),
    sValidator('json', EnvelopeTransferRuleInformationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/transfer_rules',
    sValidator('param', z.object({ accountId: z.string() })),
    sValidator('json', EnvelopeTransferRuleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/transfer_rules/:envelopeTransferRuleId',
    sValidator('param', z.object({ accountId: z.string(), envelopeTransferRuleId: z.string() })),
    sValidator('json', EnvelopeTransferRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/transfer_rules/:envelopeTransferRuleId',
    sValidator('param', z.object({ accountId: z.string(), envelopeTransferRuleId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId',
    sValidator('param', z.object({ accountId: z.string(), envelopeId: z.string() })),
    sValidator(
      'query',
      z.object({
        advanced_update: z.string().exactOptional(),
        include: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId',
    sValidator('param', z.object({ accountId: z.string(), envelopeId: z.string() })),
    sValidator(
      'query',
      z.object({
        advanced_update: z.string().exactOptional(),
        resend_envelope: z.string().exactOptional(),
      }),
    ),
    sValidator('json', EnvelopeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/attachments',
    sValidator('param', z.object({ accountId: z.string(), envelopeId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/attachments',
    sValidator('param', z.object({ accountId: z.string(), envelopeId: z.string() })),
    sValidator('json', EnvelopeAttachmentsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/attachments',
    sValidator('param', z.object({ accountId: z.string(), envelopeId: z.string() })),
    sValidator('json', EnvelopeAttachmentsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/attachments/:attachmentId',
    sValidator(
      'param',
      z.object({ accountId: z.string(), attachmentId: z.string(), envelopeId: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/attachments/:attachmentId',
    sValidator(
      'param',
      z.object({ accountId: z.string(), attachmentId: z.string(), envelopeId: z.string() }),
    ),
    sValidator('json', AttachmentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/audit_events',
    sValidator('param', z.object({ accountId: z.string(), envelopeId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/comments/transcript',
    sValidator('param', z.object({ accountId: z.string(), envelopeId: z.string() })),
    sValidator('query', z.object({ encoding: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/custom_fields',
    sValidator('param', z.object({ accountId: z.string(), envelopeId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/custom_fields',
    sValidator('param', z.object({ accountId: z.string(), envelopeId: z.string() })),
    sValidator('json', EnvelopeCustomFieldsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/custom_fields',
    sValidator('param', z.object({ accountId: z.string(), envelopeId: z.string() })),
    sValidator('json', EnvelopeCustomFieldsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/custom_fields',
    sValidator('param', z.object({ accountId: z.string(), envelopeId: z.string() })),
    sValidator('json', EnvelopeCustomFieldsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents',
    sValidator('param', z.object({ accountId: z.string(), envelopeId: z.string() })),
    sValidator(
      'query',
      z.object({
        documents_by_userid: z.string().exactOptional(),
        include_docgen_formfields: z.string().exactOptional(),
        include_metadata: z.string().exactOptional(),
        include_tabs: z.string().exactOptional(),
        recipient_id: z.string().exactOptional(),
        shared_user_id: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents',
    sValidator('param', z.object({ accountId: z.string(), envelopeId: z.string() })),
    sValidator('json', EnvelopeDefinitionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents',
    sValidator('param', z.object({ accountId: z.string(), envelopeId: z.string() })),
    sValidator('json', EnvelopeDefinitionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId',
    sValidator(
      'param',
      z.object({ accountId: z.string(), documentId: z.string(), envelopeId: z.string() }),
    ),
    sValidator(
      'query',
      z.object({
        certificate: z.string().exactOptional(),
        documents_by_userid: z.string().exactOptional(),
        encoding: z.string().exactOptional(),
        encrypt: z.string().exactOptional(),
        language: z.string().exactOptional(),
        recipient_id: z.string().exactOptional(),
        shared_user_id: z.string().exactOptional(),
        show_changes: z.string().exactOptional(),
        watermark: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId',
    sValidator(
      'param',
      z.object({ accountId: z.string(), documentId: z.string(), envelopeId: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/fields',
    sValidator(
      'param',
      z.object({ accountId: z.string(), documentId: z.string(), envelopeId: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/fields',
    sValidator(
      'param',
      z.object({ accountId: z.string(), documentId: z.string(), envelopeId: z.string() }),
    ),
    sValidator('json', EnvelopeDocumentFieldsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/fields',
    sValidator(
      'param',
      z.object({ accountId: z.string(), documentId: z.string(), envelopeId: z.string() }),
    ),
    sValidator('json', EnvelopeDocumentFieldsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/fields',
    sValidator(
      'param',
      z.object({ accountId: z.string(), documentId: z.string(), envelopeId: z.string() }),
    ),
    sValidator('json', EnvelopeDocumentFieldsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/html_definitions',
    sValidator(
      'param',
      z.object({ accountId: z.string(), documentId: z.string(), envelopeId: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/pages',
    sValidator(
      'param',
      z.object({ accountId: z.string(), documentId: z.string(), envelopeId: z.string() }),
    ),
    sValidator(
      'query',
      z.object({
        count: z.string().exactOptional(),
        dpi: z.string().exactOptional(),
        max_height: z.string().exactOptional(),
        max_width: z.string().exactOptional(),
        nocache: z.string().exactOptional(),
        show_changes: z.string().exactOptional(),
        start_position: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/pages/:pageNumber',
    sValidator(
      'param',
      z.object({
        accountId: z.string(),
        documentId: z.string(),
        envelopeId: z.string(),
        pageNumber: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/pages/:pageNumber/page_image',
    sValidator(
      'param',
      z.object({
        accountId: z.string(),
        documentId: z.string(),
        envelopeId: z.string(),
        pageNumber: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        dpi: z.string().exactOptional(),
        max_height: z.string().exactOptional(),
        max_width: z.string().exactOptional(),
        show_changes: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/pages/:pageNumber/page_image',
    sValidator(
      'param',
      z.object({
        accountId: z.string(),
        documentId: z.string(),
        envelopeId: z.string(),
        pageNumber: z.string(),
      }),
    ),
    sValidator('json', PageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/pages/:pageNumber/tabs',
    sValidator(
      'param',
      z.object({
        accountId: z.string(),
        documentId: z.string(),
        envelopeId: z.string(),
        pageNumber: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/responsive_html_preview',
    sValidator(
      'param',
      z.object({ accountId: z.string(), documentId: z.string(), envelopeId: z.string() }),
    ),
    sValidator('json', DocumentHtmlDefinitionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/tabs',
    sValidator(
      'param',
      z.object({ accountId: z.string(), documentId: z.string(), envelopeId: z.string() }),
    ),
    sValidator(
      'query',
      z.object({
        include_metadata: z.string().exactOptional(),
        page_numbers: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/tabs',
    sValidator(
      'param',
      z.object({ accountId: z.string(), documentId: z.string(), envelopeId: z.string() }),
    ),
    sValidator('json', TabsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/tabs',
    sValidator(
      'param',
      z.object({ accountId: z.string(), documentId: z.string(), envelopeId: z.string() }),
    ),
    sValidator('json', TabsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/tabs',
    sValidator(
      'param',
      z.object({ accountId: z.string(), documentId: z.string(), envelopeId: z.string() }),
    ),
    sValidator('json', TabsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/templates',
    sValidator(
      'param',
      z.object({ accountId: z.string(), documentId: z.string(), envelopeId: z.string() }),
    ),
    sValidator('query', z.object({ include: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/templates',
    sValidator(
      'param',
      z.object({ accountId: z.string(), documentId: z.string(), envelopeId: z.string() }),
    ),
    sValidator('query', z.object({ preserve_template_recipient: z.string().exactOptional() })),
    sValidator('json', DocumentTemplateListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/templates/:templateId',
    sValidator(
      'param',
      z.object({
        accountId: z.string(),
        documentId: z.string(),
        envelopeId: z.string(),
        templateId: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/email_settings',
    sValidator('param', z.object({ accountId: z.string(), envelopeId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/email_settings',
    sValidator('param', z.object({ accountId: z.string(), envelopeId: z.string() })),
    sValidator('json', EmailSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/email_settings',
    sValidator('param', z.object({ accountId: z.string(), envelopeId: z.string() })),
    sValidator('json', EmailSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/email_settings',
    sValidator('param', z.object({ accountId: z.string(), envelopeId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/form_data',
    sValidator('param', z.object({ accountId: z.string(), envelopeId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/html_definitions',
    sValidator('param', z.object({ accountId: z.string(), envelopeId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/lock',
    sValidator('param', z.object({ accountId: z.string(), envelopeId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/lock',
    sValidator('param', z.object({ accountId: z.string(), envelopeId: z.string() })),
    sValidator('json', LockRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/lock',
    sValidator('param', z.object({ accountId: z.string(), envelopeId: z.string() })),
    sValidator('json', LockRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/lock',
    sValidator('param', z.object({ accountId: z.string(), envelopeId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/notification',
    sValidator('param', z.object({ accountId: z.string(), envelopeId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/notification',
    sValidator('param', z.object({ accountId: z.string(), envelopeId: z.string() })),
    sValidator('json', EnvelopeNotificationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients',
    sValidator('param', z.object({ accountId: z.string(), envelopeId: z.string() })),
    sValidator(
      'query',
      z.object({
        include_anchor_tab_locations: z.string().exactOptional(),
        include_extended: z.string().exactOptional(),
        include_metadata: z.string().exactOptional(),
        include_tabs: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients',
    sValidator('param', z.object({ accountId: z.string(), envelopeId: z.string() })),
    sValidator(
      'query',
      z.object({
        combine_same_order_recipients: z.string().exactOptional(),
        offline_signing: z.string().exactOptional(),
        resend_envelope: z.string().exactOptional(),
      }),
    ),
    sValidator('json', EnvelopeRecipientsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients',
    sValidator('param', z.object({ accountId: z.string(), envelopeId: z.string() })),
    sValidator('query', z.object({ resend_envelope: z.string().exactOptional() })),
    sValidator('json', EnvelopeRecipientsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients',
    sValidator('param', z.object({ accountId: z.string(), envelopeId: z.string() })),
    sValidator('json', EnvelopeRecipientsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/document_visibility',
    sValidator('param', z.object({ accountId: z.string(), envelopeId: z.string() })),
    sValidator('json', DocumentVisibilityListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/:recipientId',
    sValidator(
      'param',
      z.object({ accountId: z.string(), envelopeId: z.string(), recipientId: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/:recipientId/consumer_disclosure',
    sValidator(
      'param',
      z.object({ accountId: z.string(), envelopeId: z.string(), recipientId: z.string() }),
    ),
    sValidator('query', z.object({ langCode: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/:recipientId/consumer_disclosure/:langCode',
    sValidator(
      'param',
      z.object({
        accountId: z.string(),
        envelopeId: z.string(),
        langCode: z.string(),
        recipientId: z.string(),
      }),
    ),
    sValidator('query', z.object({ langCode: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/:recipientId/document_visibility',
    sValidator(
      'param',
      z.object({ accountId: z.string(), envelopeId: z.string(), recipientId: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/:recipientId/document_visibility',
    sValidator(
      'param',
      z.object({ accountId: z.string(), envelopeId: z.string(), recipientId: z.string() }),
    ),
    sValidator('json', DocumentVisibilityListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/:recipientId/identity_proof_token',
    sValidator(
      'param',
      z.object({ accountId: z.string(), envelopeId: z.string(), recipientId: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/:recipientId/initials_image',
    sValidator(
      'param',
      z.object({ accountId: z.string(), envelopeId: z.string(), recipientId: z.string() }),
    ),
    sValidator('query', z.object({ include_chrome: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/:recipientId/initials_image',
    sValidator(
      'param',
      z.object({ accountId: z.string(), envelopeId: z.string(), recipientId: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/:recipientId/signature',
    sValidator(
      'param',
      z.object({ accountId: z.string(), envelopeId: z.string(), recipientId: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/:recipientId/signature_image',
    sValidator(
      'param',
      z.object({ accountId: z.string(), envelopeId: z.string(), recipientId: z.string() }),
    ),
    sValidator('query', z.object({ include_chrome: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/:recipientId/signature_image',
    sValidator(
      'param',
      z.object({ accountId: z.string(), envelopeId: z.string(), recipientId: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/:recipientId/tabs',
    sValidator(
      'param',
      z.object({ accountId: z.string(), envelopeId: z.string(), recipientId: z.string() }),
    ),
    sValidator(
      'query',
      z.object({
        include_anchor_tab_locations: z.string().exactOptional(),
        include_metadata: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/:recipientId/tabs',
    sValidator(
      'param',
      z.object({ accountId: z.string(), envelopeId: z.string(), recipientId: z.string() }),
    ),
    sValidator('json', EnvelopeRecipientTabsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/:recipientId/tabs',
    sValidator(
      'param',
      z.object({ accountId: z.string(), envelopeId: z.string(), recipientId: z.string() }),
    ),
    sValidator('json', EnvelopeRecipientTabsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/:recipientId/tabs',
    sValidator(
      'param',
      z.object({ accountId: z.string(), envelopeId: z.string(), recipientId: z.string() }),
    ),
    sValidator('json', EnvelopeRecipientTabsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/:recipientId/views/identity_manual_review',
    sValidator(
      'param',
      z.object({ accountId: z.string(), envelopeId: z.string(), recipientId: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/responsive_html_preview',
    sValidator('param', z.object({ accountId: z.string(), envelopeId: z.string() })),
    sValidator('json', DocumentHtmlDefinitionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/tabs_blob',
    sValidator('param', z.object({ accountId: z.string(), envelopeId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/tabs_blob',
    sValidator('param', z.object({ accountId: z.string(), envelopeId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/templates',
    sValidator('param', z.object({ accountId: z.string(), envelopeId: z.string() })),
    sValidator('query', z.object({ include: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/templates',
    sValidator('param', z.object({ accountId: z.string(), envelopeId: z.string() })),
    sValidator('query', z.object({ preserve_template_recipient: z.string().exactOptional() })),
    sValidator('json', DocumentTemplateListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/views/correct',
    sValidator('param', z.object({ accountId: z.string(), envelopeId: z.string() })),
    sValidator('json', CorrectViewRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/views/correct',
    sValidator('param', z.object({ accountId: z.string(), envelopeId: z.string() })),
    sValidator('json', CorrectViewRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/views/edit',
    sValidator('param', z.object({ accountId: z.string(), envelopeId: z.string() })),
    sValidator('json', ReturnUrlRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/views/recipient',
    sValidator('param', z.object({ accountId: z.string(), envelopeId: z.string() })),
    sValidator('json', RecipientViewRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/views/recipient_preview',
    sValidator('param', z.object({ accountId: z.string(), envelopeId: z.string() })),
    sValidator('json', RecipientPreviewRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/views/sender',
    sValidator('param', z.object({ accountId: z.string(), envelopeId: z.string() })),
    sValidator('json', ReturnUrlRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/views/shared',
    sValidator('param', z.object({ accountId: z.string(), envelopeId: z.string() })),
    sValidator('json', RecipientViewRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/workflow',
    sValidator('param', z.object({ accountId: z.string(), envelopeId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/workflow',
    sValidator('param', z.object({ accountId: z.string(), envelopeId: z.string() })),
    sValidator('json', WorkflowSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/workflow',
    sValidator('param', z.object({ accountId: z.string(), envelopeId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/workflow/scheduledSending',
    sValidator('param', z.object({ accountId: z.string(), envelopeId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/workflow/scheduledSending',
    sValidator('param', z.object({ accountId: z.string(), envelopeId: z.string() })),
    sValidator('json', ScheduledSendingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/workflow/scheduledSending',
    sValidator('param', z.object({ accountId: z.string(), envelopeId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/workflow/steps',
    sValidator('param', z.object({ accountId: z.string(), envelopeId: z.string() })),
    sValidator('json', WorkflowStepSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/workflow/steps/:workflowStepId',
    sValidator(
      'param',
      z.object({ accountId: z.string(), envelopeId: z.string(), workflowStepId: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/workflow/steps/:workflowStepId',
    sValidator(
      'param',
      z.object({ accountId: z.string(), envelopeId: z.string(), workflowStepId: z.string() }),
    ),
    sValidator('json', WorkflowStepSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/workflow/steps/:workflowStepId',
    sValidator(
      'param',
      z.object({ accountId: z.string(), envelopeId: z.string(), workflowStepId: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/workflow/steps/:workflowStepId/delayedRouting',
    sValidator(
      'param',
      z.object({ accountId: z.string(), envelopeId: z.string(), workflowStepId: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/workflow/steps/:workflowStepId/delayedRouting',
    sValidator(
      'param',
      z.object({ accountId: z.string(), envelopeId: z.string(), workflowStepId: z.string() }),
    ),
    sValidator('json', DelayedRoutingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/workflow/steps/:workflowStepId/delayedRouting',
    sValidator(
      'param',
      z.object({ accountId: z.string(), envelopeId: z.string(), workflowStepId: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/favorite_templates',
    sValidator('param', z.object({ accountId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/favorite_templates',
    sValidator('param', z.object({ accountId: z.string() })),
    sValidator('json', FavoriteTemplatesInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/favorite_templates',
    sValidator('param', z.object({ accountId: z.string() })),
    sValidator('json', FavoriteTemplatesInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/folders',
    sValidator('param', z.object({ accountId: z.string() })),
    sValidator(
      'query',
      z.object({
        count: z.string().exactOptional(),
        include: z.string().exactOptional(),
        include_items: z.string().exactOptional(),
        start_position: z.string().exactOptional(),
        sub_folder_depth: z.string().exactOptional(),
        template: z.string().exactOptional(),
        user_filter: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/folders/:folderId',
    sValidator('param', z.object({ accountId: z.string(), folderId: z.string() })),
    sValidator(
      'query',
      z.object({
        from_date: z.string().exactOptional(),
        include_items: z.string().exactOptional(),
        owner_email: z.string().exactOptional(),
        owner_name: z.string().exactOptional(),
        search_text: z.string().exactOptional(),
        start_position: z.string().exactOptional(),
        status: z.string().exactOptional(),
        to_date: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/folders/:folderId',
    sValidator('param', z.object({ accountId: z.string(), folderId: z.string() })),
    sValidator('json', FoldersRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/groups',
    sValidator('param', z.object({ accountId: z.string() })),
    sValidator(
      'query',
      z.object({
        count: z.string().exactOptional(),
        group_type: z.string().exactOptional(),
        include_usercount: z.string().exactOptional(),
        search_text: z.string().exactOptional(),
        start_position: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/groups',
    sValidator('param', z.object({ accountId: z.string() })),
    sValidator('json', GroupInformationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/groups',
    sValidator('param', z.object({ accountId: z.string() })),
    sValidator('json', GroupInformationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/groups',
    sValidator('param', z.object({ accountId: z.string() })),
    sValidator('json', GroupInformationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/groups/:groupId/brands',
    sValidator('param', z.object({ accountId: z.string(), groupId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/groups/:groupId/brands',
    sValidator('param', z.object({ accountId: z.string(), groupId: z.string() })),
    sValidator('json', BrandsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/groups/:groupId/brands',
    sValidator('param', z.object({ accountId: z.string(), groupId: z.string() })),
    sValidator('json', BrandsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/groups/:groupId/users',
    sValidator('param', z.object({ accountId: z.string(), groupId: z.string() })),
    sValidator(
      'query',
      z.object({ count: z.string().exactOptional(), start_position: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/groups/:groupId/users',
    sValidator('param', z.object({ accountId: z.string(), groupId: z.string() })),
    sValidator('json', UserInfoListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/groups/:groupId/users',
    sValidator('param', z.object({ accountId: z.string(), groupId: z.string() })),
    sValidator('json', UserInfoListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/identity_verification',
    sValidator('param', z.object({ accountId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/payment_gateway_accounts',
    sValidator('param', z.object({ accountId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/permission_profiles',
    sValidator('param', z.object({ accountId: z.string() })),
    sValidator('query', z.object({ include: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/permission_profiles',
    sValidator('param', z.object({ accountId: z.string() })),
    sValidator('query', z.object({ include: z.string().exactOptional() })),
    sValidator('json', PermissionProfileSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/permission_profiles/:permissionProfileId',
    sValidator('param', z.object({ accountId: z.string(), permissionProfileId: z.string() })),
    sValidator('query', z.object({ include: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/permission_profiles/:permissionProfileId',
    sValidator('param', z.object({ accountId: z.string(), permissionProfileId: z.string() })),
    sValidator('query', z.object({ include: z.string().exactOptional() })),
    sValidator('json', PermissionProfileSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/permission_profiles/:permissionProfileId',
    sValidator('param', z.object({ accountId: z.string(), permissionProfileId: z.string() })),
    sValidator('query', z.object({ move_users_to: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/powerforms',
    sValidator('param', z.object({ accountId: z.string() })),
    sValidator(
      'query',
      z.object({
        from_date: z.string().exactOptional(),
        order: z.string().exactOptional(),
        order_by: z.string().exactOptional(),
        search_fields: z.string().exactOptional(),
        search_text: z.string().exactOptional(),
        to_date: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/powerforms',
    sValidator('param', z.object({ accountId: z.string() })),
    sValidator('json', PowerFormSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/powerforms',
    sValidator('param', z.object({ accountId: z.string() })),
    sValidator('json', PowerFormsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/powerforms/senders',
    sValidator('param', z.object({ accountId: z.string() })),
    sValidator('query', z.object({ start_position: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/powerforms/:powerFormId',
    sValidator('param', z.object({ accountId: z.string(), powerFormId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/powerforms/:powerFormId',
    sValidator('param', z.object({ accountId: z.string(), powerFormId: z.string() })),
    sValidator('json', PowerFormSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/powerforms/:powerFormId',
    sValidator('param', z.object({ accountId: z.string(), powerFormId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/powerforms/:powerFormId/form_data',
    sValidator('param', z.object({ accountId: z.string(), powerFormId: z.string() })),
    sValidator(
      'query',
      z.object({
        data_layout: z.string().exactOptional(),
        from_date: z.string().exactOptional(),
        to_date: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/recipient_names',
    sValidator('param', z.object({ accountId: z.string() })),
    sValidator('query', z.object({ email: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/seals',
    sValidator('param', z.object({ accountId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/search_folders/:searchFolderId',
    sValidator('param', z.object({ accountId: z.string(), searchFolderId: z.string() })),
    sValidator(
      'query',
      z.object({
        all: z.string().exactOptional(),
        count: z.string().exactOptional(),
        from_date: z.string().exactOptional(),
        include_recipients: z.string().exactOptional(),
        order: z.string().exactOptional(),
        order_by: z.string().exactOptional(),
        start_position: z.string().exactOptional(),
        to_date: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/settings',
    sValidator('param', z.object({ accountId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/settings',
    sValidator('param', z.object({ accountId: z.string() })),
    sValidator('json', AccountSettingsInformationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/settings/bcc_email_archives',
    sValidator('param', z.object({ accountId: z.string() })),
    sValidator(
      'query',
      z.object({ count: z.string().exactOptional(), start_position: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/settings/bcc_email_archives',
    sValidator('param', z.object({ accountId: z.string() })),
    sValidator('json', BccEmailArchiveSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/settings/bcc_email_archives/:bccEmailArchiveId',
    sValidator('param', z.object({ accountId: z.string(), bccEmailArchiveId: z.string() })),
    sValidator(
      'query',
      z.object({ count: z.string().exactOptional(), start_position: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/settings/bcc_email_archives/:bccEmailArchiveId',
    sValidator('param', z.object({ accountId: z.string(), bccEmailArchiveId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/settings/enote_configuration',
    sValidator('param', z.object({ accountId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/settings/enote_configuration',
    sValidator('param', z.object({ accountId: z.string() })),
    sValidator('json', ENoteConfigurationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/settings/enote_configuration',
    sValidator('param', z.object({ accountId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/settings/envelope_purge_configuration',
    sValidator('param', z.object({ accountId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/settings/envelope_purge_configuration',
    sValidator('param', z.object({ accountId: z.string() })),
    sValidator('json', EnvelopePurgeConfigurationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/settings/notification_defaults',
    sValidator('param', z.object({ accountId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/settings/notification_defaults',
    sValidator('param', z.object({ accountId: z.string() })),
    sValidator('json', NotificationDefaultsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/settings/password_rules',
    sValidator('param', z.object({ accountId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/settings/password_rules',
    sValidator('param', z.object({ accountId: z.string() })),
    sValidator('json', AccountPasswordRulesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/settings/tabs',
    sValidator('param', z.object({ accountId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/settings/tabs',
    sValidator('param', z.object({ accountId: z.string() })),
    sValidator('json', TabAccountSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/shared_access',
    sValidator('param', z.object({ accountId: z.string() })),
    sValidator(
      'query',
      z.object({
        count: z.string().exactOptional(),
        envelopes_not_shared_user_status: z.string().exactOptional(),
        folder_ids: z.string().exactOptional(),
        item_type: z.string().exactOptional(),
        search_text: z.string().exactOptional(),
        shared: z.string().exactOptional(),
        start_position: z.string().exactOptional(),
        user_ids: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/shared_access',
    sValidator('param', z.object({ accountId: z.string() })),
    sValidator(
      'query',
      z.object({
        item_type: z.string().exactOptional(),
        preserve_existing_shared_access: z.string().exactOptional(),
        user_ids: z.string().exactOptional(),
      }),
    ),
    sValidator('json', AccountSharedAccessSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/signatureProviders',
    sValidator('param', z.object({ accountId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/signatures',
    sValidator('param', z.object({ accountId: z.string() })),
    sValidator(
      'query',
      z.object({
        stamp_format: z.string().exactOptional(),
        stamp_name: z.string().exactOptional(),
        stamp_type: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/signatures',
    sValidator('param', z.object({ accountId: z.string() })),
    sValidator('json', AccountSignaturesInformationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/signatures',
    sValidator('param', z.object({ accountId: z.string() })),
    sValidator('query', z.object({ decode_only: z.string().exactOptional() })),
    sValidator('json', AccountSignaturesInformationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/signatures/:signatureId',
    sValidator('param', z.object({ accountId: z.string(), signatureId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/signatures/:signatureId',
    sValidator('param', z.object({ accountId: z.string(), signatureId: z.string() })),
    sValidator('query', z.object({ close_existing_signature: z.string().exactOptional() })),
    sValidator('json', AccountSignatureDefinitionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/signatures/:signatureId',
    sValidator('param', z.object({ accountId: z.string(), signatureId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/signatures/:signatureId/:imageType',
    sValidator(
      'param',
      z.object({ accountId: z.string(), imageType: z.string(), signatureId: z.string() }),
    ),
    sValidator('query', z.object({ include_chrome: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/signatures/:signatureId/:imageType',
    sValidator(
      'param',
      z.object({ accountId: z.string(), imageType: z.string(), signatureId: z.string() }),
    ),
    sValidator('query', z.object({ transparent_png: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/signatures/:signatureId/:imageType',
    sValidator(
      'param',
      z.object({ accountId: z.string(), imageType: z.string(), signatureId: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/signing_groups',
    sValidator('param', z.object({ accountId: z.string() })),
    sValidator(
      'query',
      z.object({
        group_type: z.string().exactOptional(),
        include_users: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/signing_groups',
    sValidator('param', z.object({ accountId: z.string() })),
    sValidator('json', SigningGroupInformationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/signing_groups',
    sValidator('param', z.object({ accountId: z.string() })),
    sValidator('json', SigningGroupInformationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/signing_groups',
    sValidator('param', z.object({ accountId: z.string() })),
    sValidator('json', SigningGroupInformationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/signing_groups/:signingGroupId',
    sValidator('param', z.object({ accountId: z.string(), signingGroupId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/signing_groups/:signingGroupId',
    sValidator('param', z.object({ accountId: z.string(), signingGroupId: z.string() })),
    sValidator('json', SigningGroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/signing_groups/:signingGroupId/users',
    sValidator('param', z.object({ accountId: z.string(), signingGroupId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/signing_groups/:signingGroupId/users',
    sValidator('param', z.object({ accountId: z.string(), signingGroupId: z.string() })),
    sValidator('json', SigningGroupUsersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/signing_groups/:signingGroupId/users',
    sValidator('param', z.object({ accountId: z.string(), signingGroupId: z.string() })),
    sValidator('json', SigningGroupUsersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/supported_languages',
    sValidator('param', z.object({ accountId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/tab_definitions',
    sValidator('param', z.object({ accountId: z.string() })),
    sValidator('query', z.object({ custom_tab_only: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/tab_definitions',
    sValidator('param', z.object({ accountId: z.string() })),
    sValidator('json', TabMetadataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/tab_definitions/:customTabId',
    sValidator('param', z.object({ accountId: z.string(), customTabId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/tab_definitions/:customTabId',
    sValidator('param', z.object({ accountId: z.string(), customTabId: z.string() })),
    sValidator('json', TabMetadataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/tab_definitions/:customTabId',
    sValidator('param', z.object({ accountId: z.string(), customTabId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/templates',
    sValidator('param', z.object({ accountId: z.string() })),
    sValidator(
      'query',
      z.object({
        count: z.string().exactOptional(),
        created_from_date: z.string().exactOptional(),
        created_to_date: z.string().exactOptional(),
        folder_ids: z.string().exactOptional(),
        folder_types: z.string().exactOptional(),
        from_date: z.string().exactOptional(),
        include: z.string().exactOptional(),
        is_deleted_template_only: z.string().exactOptional(),
        is_download: z.string().exactOptional(),
        modified_from_date: z.string().exactOptional(),
        modified_to_date: z.string().exactOptional(),
        order: z.string().exactOptional(),
        order_by: z.string().exactOptional(),
        search_fields: z.string().exactOptional(),
        search_text: z.string().exactOptional(),
        shared_by_me: z.string().exactOptional(),
        start_position: z.string().exactOptional(),
        template_ids: z.string().exactOptional(),
        to_date: z.string().exactOptional(),
        used_from_date: z.string().exactOptional(),
        used_to_date: z.string().exactOptional(),
        user_filter: z.string().exactOptional(),
        user_id: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/templates',
    sValidator('param', z.object({ accountId: z.string() })),
    sValidator('json', EnvelopeTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId',
    sValidator('param', z.object({ accountId: z.string(), templateId: z.string() })),
    sValidator('query', z.object({ include: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId',
    sValidator('param', z.object({ accountId: z.string(), templateId: z.string() })),
    sValidator('json', EnvelopeTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/custom_fields',
    sValidator('param', z.object({ accountId: z.string(), templateId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId/custom_fields',
    sValidator('param', z.object({ accountId: z.string(), templateId: z.string() })),
    sValidator('json', TemplateCustomFieldsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/templates/:templateId/custom_fields',
    sValidator('param', z.object({ accountId: z.string(), templateId: z.string() })),
    sValidator('json', TemplateCustomFieldsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/templates/:templateId/custom_fields',
    sValidator('param', z.object({ accountId: z.string(), templateId: z.string() })),
    sValidator('json', TemplateCustomFieldsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/documents',
    sValidator('param', z.object({ accountId: z.string(), templateId: z.string() })),
    sValidator('query', z.object({ include_tabs: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId/documents',
    sValidator('param', z.object({ accountId: z.string(), templateId: z.string() })),
    sValidator('json', EnvelopeDefinitionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/templates/:templateId/documents',
    sValidator('param', z.object({ accountId: z.string(), templateId: z.string() })),
    sValidator('json', EnvelopeDefinitionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId',
    sValidator(
      'param',
      z.object({ accountId: z.string(), documentId: z.string(), templateId: z.string() }),
    ),
    sValidator(
      'query',
      z.object({ encrypt: z.string().exactOptional(), show_changes: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId',
    sValidator(
      'param',
      z.object({ accountId: z.string(), documentId: z.string(), templateId: z.string() }),
    ),
    sValidator('query', z.object({ is_envelope_definition: z.string().exactOptional() })),
    sValidator('json', EnvelopeDefinitionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId/fields',
    sValidator(
      'param',
      z.object({ accountId: z.string(), documentId: z.string(), templateId: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId/fields',
    sValidator(
      'param',
      z.object({ accountId: z.string(), documentId: z.string(), templateId: z.string() }),
    ),
    sValidator('json', DocumentFieldsInformationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId/fields',
    sValidator(
      'param',
      z.object({ accountId: z.string(), documentId: z.string(), templateId: z.string() }),
    ),
    sValidator('json', DocumentFieldsInformationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId/fields',
    sValidator(
      'param',
      z.object({ accountId: z.string(), documentId: z.string(), templateId: z.string() }),
    ),
    sValidator('json', DocumentFieldsInformationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId/html_definitions',
    sValidator(
      'param',
      z.object({ accountId: z.string(), documentId: z.string(), templateId: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId/pages',
    sValidator(
      'param',
      z.object({ accountId: z.string(), documentId: z.string(), templateId: z.string() }),
    ),
    sValidator(
      'query',
      z.object({
        count: z.string().exactOptional(),
        dpi: z.string().exactOptional(),
        max_height: z.string().exactOptional(),
        max_width: z.string().exactOptional(),
        nocache: z.string().exactOptional(),
        show_changes: z.string().exactOptional(),
        start_position: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId/pages/:pageNumber',
    sValidator(
      'param',
      z.object({
        accountId: z.string(),
        documentId: z.string(),
        pageNumber: z.string(),
        templateId: z.string(),
      }),
    ),
    sValidator('json', PageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId/pages/:pageNumber/page_image',
    sValidator(
      'param',
      z.object({
        accountId: z.string(),
        documentId: z.string(),
        pageNumber: z.string(),
        templateId: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        dpi: z.string().exactOptional(),
        max_height: z.string().exactOptional(),
        max_width: z.string().exactOptional(),
        show_changes: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId/pages/:pageNumber/page_image',
    sValidator(
      'param',
      z.object({
        accountId: z.string(),
        documentId: z.string(),
        pageNumber: z.string(),
        templateId: z.string(),
      }),
    ),
    sValidator('json', PageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId/pages/:pageNumber/tabs',
    sValidator(
      'param',
      z.object({
        accountId: z.string(),
        documentId: z.string(),
        pageNumber: z.string(),
        templateId: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId/responsive_html_preview',
    sValidator(
      'param',
      z.object({ accountId: z.string(), documentId: z.string(), templateId: z.string() }),
    ),
    sValidator('json', DocumentHtmlDefinitionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId/tabs',
    sValidator(
      'param',
      z.object({ accountId: z.string(), documentId: z.string(), templateId: z.string() }),
    ),
    sValidator('query', z.object({ page_numbers: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId/tabs',
    sValidator(
      'param',
      z.object({ accountId: z.string(), documentId: z.string(), templateId: z.string() }),
    ),
    sValidator('json', TemplateTabsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId/tabs',
    sValidator(
      'param',
      z.object({ accountId: z.string(), documentId: z.string(), templateId: z.string() }),
    ),
    sValidator('json', TemplateTabsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId/tabs',
    sValidator(
      'param',
      z.object({ accountId: z.string(), documentId: z.string(), templateId: z.string() }),
    ),
    sValidator('json', TemplateTabsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/html_definitions',
    sValidator('param', z.object({ accountId: z.string(), templateId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/lock',
    sValidator('param', z.object({ accountId: z.string(), templateId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId/lock',
    sValidator('param', z.object({ accountId: z.string(), templateId: z.string() })),
    sValidator('json', LockRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/templates/:templateId/lock',
    sValidator('param', z.object({ accountId: z.string(), templateId: z.string() })),
    sValidator('json', LockRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/templates/:templateId/lock',
    sValidator('param', z.object({ accountId: z.string(), templateId: z.string() })),
    sValidator('json', LockRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/notification',
    sValidator('param', z.object({ accountId: z.string(), templateId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId/notification',
    sValidator('param', z.object({ accountId: z.string(), templateId: z.string() })),
    sValidator('json', TemplateNotificationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/recipients',
    sValidator('param', z.object({ accountId: z.string(), templateId: z.string() })),
    sValidator(
      'query',
      z.object({
        include_anchor_tab_locations: z.string().exactOptional(),
        include_extended: z.string().exactOptional(),
        include_tabs: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId/recipients',
    sValidator('param', z.object({ accountId: z.string(), templateId: z.string() })),
    sValidator('query', z.object({ resend_envelope: z.string().exactOptional() })),
    sValidator('json', TemplateRecipientsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/templates/:templateId/recipients',
    sValidator('param', z.object({ accountId: z.string(), templateId: z.string() })),
    sValidator('query', z.object({ resend_envelope: z.string().exactOptional() })),
    sValidator('json', TemplateRecipientsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/templates/:templateId/recipients',
    sValidator('param', z.object({ accountId: z.string(), templateId: z.string() })),
    sValidator('json', TemplateRecipientsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId/recipients/document_visibility',
    sValidator('param', z.object({ accountId: z.string(), templateId: z.string() })),
    sValidator('json', TemplateDocumentVisibilityListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/templates/:templateId/recipients/:recipientId',
    sValidator(
      'param',
      z.object({ accountId: z.string(), recipientId: z.string(), templateId: z.string() }),
    ),
    sValidator('json', TemplateRecipientsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/templates/:templateId/recipients/:recipientId/bulk_recipients',
    sValidator(
      'param',
      z.object({ accountId: z.string(), recipientId: z.string(), templateId: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/recipients/:recipientId/document_visibility',
    sValidator(
      'param',
      z.object({ accountId: z.string(), recipientId: z.string(), templateId: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId/recipients/:recipientId/document_visibility',
    sValidator(
      'param',
      z.object({ accountId: z.string(), recipientId: z.string(), templateId: z.string() }),
    ),
    sValidator('json', TemplateDocumentVisibilityListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/recipients/:recipientId/tabs',
    sValidator(
      'param',
      z.object({ accountId: z.string(), recipientId: z.string(), templateId: z.string() }),
    ),
    sValidator(
      'query',
      z.object({
        include_anchor_tab_locations: z.string().exactOptional(),
        include_metadata: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId/recipients/:recipientId/tabs',
    sValidator(
      'param',
      z.object({ accountId: z.string(), recipientId: z.string(), templateId: z.string() }),
    ),
    sValidator('json', TemplateTabsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/templates/:templateId/recipients/:recipientId/tabs',
    sValidator(
      'param',
      z.object({ accountId: z.string(), recipientId: z.string(), templateId: z.string() }),
    ),
    sValidator('json', TemplateTabsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/templates/:templateId/recipients/:recipientId/tabs',
    sValidator(
      'param',
      z.object({ accountId: z.string(), recipientId: z.string(), templateId: z.string() }),
    ),
    sValidator('json', TemplateTabsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/templates/:templateId/responsive_html_preview',
    sValidator('param', z.object({ accountId: z.string(), templateId: z.string() })),
    sValidator('json', DocumentHtmlDefinitionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/templates/:templateId/views/edit',
    sValidator('param', z.object({ accountId: z.string(), templateId: z.string() })),
    sValidator('json', ReturnUrlRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/templates/:templateId/views/recipient_preview',
    sValidator('param', z.object({ accountId: z.string(), templateId: z.string() })),
    sValidator('json', RecipientPreviewRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/workflow',
    sValidator('param', z.object({ accountId: z.string(), templateId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId/workflow',
    sValidator('param', z.object({ accountId: z.string(), templateId: z.string() })),
    sValidator('json', WorkflowSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/templates/:templateId/workflow',
    sValidator('param', z.object({ accountId: z.string(), templateId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/workflow/scheduledSending',
    sValidator('param', z.object({ accountId: z.string(), templateId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId/workflow/scheduledSending',
    sValidator('param', z.object({ accountId: z.string(), templateId: z.string() })),
    sValidator('json', ScheduledSendingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/templates/:templateId/workflow/scheduledSending',
    sValidator('param', z.object({ accountId: z.string(), templateId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/templates/:templateId/workflow/steps',
    sValidator('param', z.object({ accountId: z.string(), templateId: z.string() })),
    sValidator('json', WorkflowStepSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/workflow/steps/:workflowStepId',
    sValidator(
      'param',
      z.object({ accountId: z.string(), templateId: z.string(), workflowStepId: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId/workflow/steps/:workflowStepId',
    sValidator(
      'param',
      z.object({ accountId: z.string(), templateId: z.string(), workflowStepId: z.string() }),
    ),
    sValidator('json', WorkflowStepSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/templates/:templateId/workflow/steps/:workflowStepId',
    sValidator(
      'param',
      z.object({ accountId: z.string(), templateId: z.string(), workflowStepId: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/workflow/steps/:workflowStepId/delayedRouting',
    sValidator(
      'param',
      z.object({ accountId: z.string(), templateId: z.string(), workflowStepId: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId/workflow/steps/:workflowStepId/delayedRouting',
    sValidator(
      'param',
      z.object({ accountId: z.string(), templateId: z.string(), workflowStepId: z.string() }),
    ),
    sValidator('json', DelayedRoutingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/templates/:templateId/workflow/steps/:workflowStepId/delayedRouting',
    sValidator(
      'param',
      z.object({ accountId: z.string(), templateId: z.string(), workflowStepId: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId/:templatePart',
    sValidator(
      'param',
      z.object({ accountId: z.string(), templateId: z.string(), templatePart: z.string() }),
    ),
    sValidator('json', GroupInformationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/templates/:templateId/:templatePart',
    sValidator(
      'param',
      z.object({ accountId: z.string(), templateId: z.string(), templatePart: z.string() }),
    ),
    sValidator('json', GroupInformationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/unsupported_file_types',
    sValidator('param', z.object({ accountId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/users',
    sValidator('param', z.object({ accountId: z.string() })),
    sValidator(
      'query',
      z.object({
        additional_info: z.string().exactOptional(),
        alternate_admins_only: z.string().exactOptional(),
        count: z.string().exactOptional(),
        domain_users_only: z.string().exactOptional(),
        email: z.string().exactOptional(),
        email_substring: z.string().exactOptional(),
        group_id: z.string().exactOptional(),
        include_usersettings_for_csv: z.string().exactOptional(),
        login_status: z.string().exactOptional(),
        not_group_id: z.string().exactOptional(),
        start_position: z.string().exactOptional(),
        status: z.string().exactOptional(),
        user_name_substring: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/users',
    sValidator('param', z.object({ accountId: z.string() })),
    sValidator('query', z.object({ allow_all_languages: z.string().exactOptional() })),
    sValidator('json', UserInformationListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/users',
    sValidator('param', z.object({ accountId: z.string() })),
    sValidator('json', NewUsersDefinitionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/users',
    sValidator('param', z.object({ accountId: z.string() })),
    sValidator('query', z.object({ delete: z.string().exactOptional() })),
    sValidator('json', UserInfoListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/users/:userId',
    sValidator('param', z.object({ accountId: z.string(), userId: z.string() })),
    sValidator(
      'query',
      z.object({ additional_info: z.string().exactOptional(), email: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/users/:userId',
    sValidator('param', z.object({ accountId: z.string(), userId: z.string() })),
    sValidator('query', z.object({ allow_all_languages: z.string().exactOptional() })),
    sValidator('json', UserInformationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/users/:userId/cloud_storage',
    sValidator('param', z.object({ accountId: z.string(), userId: z.string() })),
    sValidator('query', z.object({ redirectUrl: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/users/:userId/cloud_storage',
    sValidator('param', z.object({ accountId: z.string(), userId: z.string() })),
    sValidator('json', CloudStorageProvidersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/users/:userId/cloud_storage',
    sValidator('param', z.object({ accountId: z.string(), userId: z.string() })),
    sValidator('json', CloudStorageProvidersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/users/:userId/cloud_storage/:serviceId',
    sValidator(
      'param',
      z.object({ accountId: z.string(), serviceId: z.string(), userId: z.string() }),
    ),
    sValidator('query', z.object({ redirectUrl: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/users/:userId/cloud_storage/:serviceId',
    sValidator(
      'param',
      z.object({ accountId: z.string(), serviceId: z.string(), userId: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/users/:userId/cloud_storage/:serviceId/folders',
    sValidator(
      'param',
      z.object({ accountId: z.string(), serviceId: z.string(), userId: z.string() }),
    ),
    sValidator(
      'query',
      z.object({
        cloud_storage_folder_path: z.string().exactOptional(),
        count: z.string().exactOptional(),
        order: z.string().exactOptional(),
        order_by: z.string().exactOptional(),
        search_text: z.string().exactOptional(),
        start_position: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/users/:userId/cloud_storage/:serviceId/folders/:folderId',
    sValidator(
      'param',
      z.object({
        accountId: z.string(),
        folderId: z.string(),
        serviceId: z.string(),
        userId: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        cloud_storage_folder_path: z.string().exactOptional(),
        cloud_storage_folderid_plain: z.string().exactOptional(),
        count: z.string().exactOptional(),
        order: z.string().exactOptional(),
        order_by: z.string().exactOptional(),
        search_text: z.string().exactOptional(),
        start_position: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/users/:userId/custom_settings',
    sValidator('param', z.object({ accountId: z.string(), userId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/users/:userId/custom_settings',
    sValidator('param', z.object({ accountId: z.string(), userId: z.string() })),
    sValidator('json', CustomSettingsInformationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/users/:userId/custom_settings',
    sValidator('param', z.object({ accountId: z.string(), userId: z.string() })),
    sValidator('json', CustomSettingsInformationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/users/:userId/profile',
    sValidator('param', z.object({ accountId: z.string(), userId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/users/:userId/profile',
    sValidator('param', z.object({ accountId: z.string(), userId: z.string() })),
    sValidator('json', UserProfileSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/users/:userId/profile/image',
    sValidator('param', z.object({ accountId: z.string(), userId: z.string() })),
    sValidator('query', z.object({ encoding: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/users/:userId/profile/image',
    sValidator('param', z.object({ accountId: z.string(), userId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/users/:userId/profile/image',
    sValidator('param', z.object({ accountId: z.string(), userId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/users/:userId/settings',
    sValidator('param', z.object({ accountId: z.string(), userId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/users/:userId/settings',
    sValidator('param', z.object({ accountId: z.string(), userId: z.string() })),
    sValidator('query', z.object({ allow_all_languages: z.string().exactOptional() })),
    sValidator('json', UserSettingsInformationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/users/:userId/signatures',
    sValidator('param', z.object({ accountId: z.string(), userId: z.string() })),
    sValidator('query', z.object({ stamp_type: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/users/:userId/signatures',
    sValidator('param', z.object({ accountId: z.string(), userId: z.string() })),
    sValidator('json', UserSignaturesInformationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/users/:userId/signatures',
    sValidator('param', z.object({ accountId: z.string(), userId: z.string() })),
    sValidator('json', UserSignaturesInformationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/users/:userId/signatures/:signatureId',
    sValidator(
      'param',
      z.object({ accountId: z.string(), signatureId: z.string(), userId: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/users/:userId/signatures/:signatureId',
    sValidator(
      'param',
      z.object({ accountId: z.string(), signatureId: z.string(), userId: z.string() }),
    ),
    sValidator('query', z.object({ close_existing_signature: z.string().exactOptional() })),
    sValidator('json', UserSignatureDefinitionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/users/:userId/signatures/:signatureId',
    sValidator(
      'param',
      z.object({ accountId: z.string(), signatureId: z.string(), userId: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/users/:userId/signatures/:signatureId/:imageType',
    sValidator(
      'param',
      z.object({
        accountId: z.string(),
        imageType: z.string(),
        signatureId: z.string(),
        userId: z.string(),
      }),
    ),
    sValidator('query', z.object({ include_chrome: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/users/:userId/signatures/:signatureId/:imageType',
    sValidator(
      'param',
      z.object({
        accountId: z.string(),
        imageType: z.string(),
        signatureId: z.string(),
        userId: z.string(),
      }),
    ),
    sValidator('query', z.object({ transparent_png: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/users/:userId/signatures/:signatureId/:imageType',
    sValidator(
      'param',
      z.object({
        accountId: z.string(),
        imageType: z.string(),
        signatureId: z.string(),
        userId: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/views/console',
    sValidator('param', z.object({ accountId: z.string() })),
    sValidator('json', ConsoleViewRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/watermark',
    sValidator('param', z.object({ accountId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/watermark',
    sValidator('param', z.object({ accountId: z.string() })),
    sValidator('json', WatermarkSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/watermark/preview',
    sValidator('param', z.object({ accountId: z.string() })),
    sValidator('json', WatermarkSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/workspaces',
    sValidator('param', z.object({ accountId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/workspaces',
    sValidator('param', z.object({ accountId: z.string() })),
    sValidator('json', WorkspaceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/workspaces/:workspaceId',
    sValidator('param', z.object({ accountId: z.string(), workspaceId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/workspaces/:workspaceId',
    sValidator('param', z.object({ accountId: z.string(), workspaceId: z.string() })),
    sValidator('json', WorkspaceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/workspaces/:workspaceId',
    sValidator('param', z.object({ accountId: z.string(), workspaceId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/workspaces/:workspaceId/folders/:folderId',
    sValidator(
      'param',
      z.object({ accountId: z.string(), folderId: z.string(), workspaceId: z.string() }),
    ),
    sValidator(
      'query',
      z.object({
        count: z.string().exactOptional(),
        include_files: z.string().exactOptional(),
        include_sub_folders: z.string().exactOptional(),
        include_thumbnails: z.string().exactOptional(),
        include_user_detail: z.string().exactOptional(),
        start_position: z.string().exactOptional(),
        workspace_user_id: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/workspaces/:workspaceId/folders/:folderId',
    sValidator(
      'param',
      z.object({ accountId: z.string(), folderId: z.string(), workspaceId: z.string() }),
    ),
    sValidator('json', WorkspaceItemListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/workspaces/:workspaceId/folders/:folderId/files',
    sValidator(
      'param',
      z.object({ accountId: z.string(), folderId: z.string(), workspaceId: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/workspaces/:workspaceId/folders/:folderId/files/:fileId',
    sValidator(
      'param',
      z.object({
        accountId: z.string(),
        fileId: z.string(),
        folderId: z.string(),
        workspaceId: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        is_download: z.string().exactOptional(),
        pdf_version: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/workspaces/:workspaceId/folders/:folderId/files/:fileId',
    sValidator(
      'param',
      z.object({
        accountId: z.string(),
        fileId: z.string(),
        folderId: z.string(),
        workspaceId: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/workspaces/:workspaceId/folders/:folderId/files/:fileId/pages',
    sValidator(
      'param',
      z.object({
        accountId: z.string(),
        fileId: z.string(),
        folderId: z.string(),
        workspaceId: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        count: z.string().exactOptional(),
        dpi: z.string().exactOptional(),
        max_height: z.string().exactOptional(),
        max_width: z.string().exactOptional(),
        start_position: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2.1/billing_plans', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2.1/billing_plans/:billingPlanId',
    sValidator('param', z.object({ billingPlanId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/current_user/notary',
    sValidator('query', z.object({ include_jurisdictions: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/v2.1/current_user/notary', sValidator('json', NotarySchema), (c) => { throw new Error('Not implemented') })
  .post('/v2.1/current_user/notary', sValidator('json', NotarySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2.1/current_user/notary/journals',
    sValidator(
      'query',
      z.object({
        count: z.string().exactOptional(),
        search_text: z.string().exactOptional(),
        start_position: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2.1/current_user/notary/jurisdictions', (c) => { throw new Error('Not implemented') })
  .post(
    '/v2.1/current_user/notary/jurisdictions',
    sValidator('json', NotaryJurisdictionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/current_user/notary/jurisdictions/:jurisdictionId',
    sValidator('param', z.object({ jurisdictionId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/current_user/notary/jurisdictions/:jurisdictionId',
    sValidator('param', z.object({ jurisdictionId: z.string() })),
    sValidator('json', NotaryJurisdictionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/current_user/notary/jurisdictions/:jurisdictionId',
    sValidator('param', z.object({ jurisdictionId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2.1/current_user/password_rules', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2.1/diagnostics/request_logs',
    sValidator('query', z.object({ encoding: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v2.1/diagnostics/request_logs', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2.1/diagnostics/request_logs/:requestLogId',
    sValidator('param', z.object({ requestLogId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2.1/diagnostics/settings', (c) => { throw new Error('Not implemented') })
  .put(
    '/v2.1/diagnostics/settings',
    sValidator('json', DiagnosticsSettingsInformationSchema),
    (c) => { throw new Error('Not implemented') },
  )
