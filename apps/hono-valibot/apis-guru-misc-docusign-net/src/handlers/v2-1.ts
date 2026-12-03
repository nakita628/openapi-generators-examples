import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
    sValidator('param', v.object({ accountId: v.string() })),
    sValidator('query', v.partial(v.object({ include_account_settings: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId',
    sValidator('param', v.object({ accountId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/billing_charges',
    sValidator('param', v.object({ accountId: v.string() })),
    sValidator('query', v.partial(v.object({ include_charges: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/billing_invoices',
    sValidator('param', v.object({ accountId: v.string() })),
    sValidator('query', v.partial(v.object({ from_date: v.string(), to_date: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/billing_invoices/:invoiceId',
    sValidator('param', v.object({ accountId: v.string(), invoiceId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/billing_invoices_past_due',
    sValidator('param', v.object({ accountId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/billing_payments',
    sValidator('param', v.object({ accountId: v.string() })),
    sValidator('query', v.partial(v.object({ from_date: v.string(), to_date: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/billing_payments',
    sValidator('param', v.object({ accountId: v.string() })),
    sValidator('json', BillingPaymentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/billing_payments/:paymentId',
    sValidator('param', v.object({ accountId: v.string(), paymentId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/billing_plan',
    sValidator('param', v.object({ accountId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          include_credit_card_information: v.string(),
          include_downgrade_information: v.string(),
          include_metadata: v.string(),
          include_successor_plans: v.string(),
          include_tax_exempt_id: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/billing_plan',
    sValidator('param', v.object({ accountId: v.string() })),
    sValidator('query', v.partial(v.object({ preview_billing_plan: v.string() }))),
    sValidator('json', BillingPlanInformationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/billing_plan/credit_card',
    sValidator('param', v.object({ accountId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/billing_plan/downgrade',
    sValidator('param', v.object({ accountId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/billing_plan/downgrade',
    sValidator('param', v.object({ accountId: v.string() })),
    sValidator('json', DowngradeBillingPlanInformationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/billing_plan/purchased_envelopes',
    sValidator('param', v.object({ accountId: v.string() })),
    sValidator('json', PurchasedEnvelopesInformationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/brands',
    sValidator('param', v.object({ accountId: v.string() })),
    sValidator(
      'query',
      v.partial(v.object({ exclude_distributor_brand: v.string(), include_logos: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/brands',
    sValidator('param', v.object({ accountId: v.string() })),
    sValidator('json', BrandSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/brands',
    sValidator('param', v.object({ accountId: v.string() })),
    sValidator('json', BrandsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/brands/:brandId',
    sValidator('param', v.object({ accountId: v.string(), brandId: v.string() })),
    sValidator(
      'query',
      v.partial(v.object({ include_external_references: v.string(), include_logos: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/brands/:brandId',
    sValidator('param', v.object({ accountId: v.string(), brandId: v.string() })),
    sValidator('query', v.partial(v.object({ replace_brand: v.string() }))),
    sValidator('json', BrandSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/brands/:brandId',
    sValidator('param', v.object({ accountId: v.string(), brandId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/brands/:brandId/file',
    sValidator('param', v.object({ accountId: v.string(), brandId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/brands/:brandId/logos/:logoType',
    sValidator(
      'param',
      v.object({ accountId: v.string(), brandId: v.string(), logoType: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/brands/:brandId/logos/:logoType',
    sValidator(
      'param',
      v.object({ accountId: v.string(), brandId: v.string(), logoType: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/brands/:brandId/logos/:logoType',
    sValidator(
      'param',
      v.object({ accountId: v.string(), brandId: v.string(), logoType: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/brands/:brandId/resources',
    sValidator('param', v.object({ accountId: v.string(), brandId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/brands/:brandId/resources/:resourceContentType',
    sValidator(
      'param',
      v.object({ accountId: v.string(), brandId: v.string(), resourceContentType: v.string() }),
    ),
    sValidator('query', v.partial(v.object({ langcode: v.string(), return_master: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/brands/:brandId/resources/:resourceContentType',
    sValidator(
      'param',
      v.object({ accountId: v.string(), brandId: v.string(), resourceContentType: v.string() }),
    ),
    sValidator(
      'form',
      v.object({ 'file.xml': v.pipe(v.file(), v.description('Brand resource XML file.')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/bulk_send_batch',
    sValidator('param', v.object({ accountId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          batch_ids: v.string(),
          count: v.string(),
          from_date: v.string(),
          search_text: v.string(),
          start_position: v.string(),
          status: v.string(),
          to_date: v.string(),
          user_id: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/bulk_send_batch/:bulkSendBatchId',
    sValidator('param', v.object({ accountId: v.string(), bulkSendBatchId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/bulk_send_batch/:bulkSendBatchId',
    sValidator('param', v.object({ accountId: v.string(), bulkSendBatchId: v.string() })),
    sValidator('json', BulkSendBatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/bulk_send_batch/:bulkSendBatchId/envelopes',
    sValidator('param', v.object({ accountId: v.string(), bulkSendBatchId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          count: v.string(),
          include: v.string(),
          order: v.string(),
          order_by: v.string(),
          search_text: v.string(),
          start_position: v.string(),
          status: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/bulk_send_batch/:bulkSendBatchId/:bulkAction',
    sValidator(
      'param',
      v.object({ accountId: v.string(), bulkAction: v.string(), bulkSendBatchId: v.string() }),
    ),
    sValidator('json', BulkSendBatchActionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/bulk_send_lists',
    sValidator('param', v.object({ accountId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/bulk_send_lists',
    sValidator('param', v.object({ accountId: v.string() })),
    sValidator('json', BulkSendingListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/bulk_send_lists/:bulkSendListId',
    sValidator('param', v.object({ accountId: v.string(), bulkSendListId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/bulk_send_lists/:bulkSendListId',
    sValidator('param', v.object({ accountId: v.string(), bulkSendListId: v.string() })),
    sValidator('json', BulkSendingListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/bulk_send_lists/:bulkSendListId',
    sValidator('param', v.object({ accountId: v.string(), bulkSendListId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/bulk_send_lists/:bulkSendListId/send',
    sValidator('param', v.object({ accountId: v.string(), bulkSendListId: v.string() })),
    sValidator('json', BulkSendRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/bulk_send_lists/:bulkSendListId/test',
    sValidator('param', v.object({ accountId: v.string(), bulkSendListId: v.string() })),
    sValidator('json', BulkSendRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/captive_recipients/:recipientPart',
    sValidator('param', v.object({ accountId: v.string(), recipientPart: v.string() })),
    sValidator('json', CaptiveRecipientInformationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/chunked_uploads',
    sValidator('param', v.object({ accountId: v.string() })),
    sValidator('json', ChunkedUploadRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/chunked_uploads/:chunkedUploadId',
    sValidator('param', v.object({ accountId: v.string(), chunkedUploadId: v.string() })),
    sValidator('query', v.partial(v.object({ include: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/chunked_uploads/:chunkedUploadId',
    sValidator('param', v.object({ accountId: v.string(), chunkedUploadId: v.string() })),
    sValidator('query', v.partial(v.object({ action: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/chunked_uploads/:chunkedUploadId',
    sValidator('param', v.object({ accountId: v.string(), chunkedUploadId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/chunked_uploads/:chunkedUploadId/:chunkedUploadPartSeq',
    sValidator(
      'param',
      v.object({
        accountId: v.string(),
        chunkedUploadId: v.string(),
        chunkedUploadPartSeq: v.string(),
      }),
    ),
    sValidator('json', ChunkedUploadRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/connect',
    sValidator('param', v.object({ accountId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/connect',
    sValidator('param', v.object({ accountId: v.string() })),
    sValidator('json', ConnectCustomConfigurationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/connect',
    sValidator('param', v.object({ accountId: v.string() })),
    sValidator('json', ConnectCustomConfigurationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/connect/envelopes/publish/historical',
    sValidator('param', v.object({ accountId: v.string() })),
    sValidator('json', ConnectHistoricalEnvelopeRepublishSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/connect/envelopes/retry_queue',
    sValidator('param', v.object({ accountId: v.string() })),
    sValidator('json', ConnectFailureFilterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/connect/envelopes/:envelopeId/retry_queue',
    sValidator('param', v.object({ accountId: v.string(), envelopeId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/connect/failures',
    sValidator('param', v.object({ accountId: v.string() })),
    sValidator('query', v.partial(v.object({ from_date: v.string(), to_date: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/connect/failures/:failureId',
    sValidator('param', v.object({ accountId: v.string(), failureId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/connect/logs',
    sValidator('param', v.object({ accountId: v.string() })),
    sValidator('query', v.partial(v.object({ from_date: v.string(), to_date: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/connect/logs',
    sValidator('param', v.object({ accountId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/connect/logs/:logId',
    sValidator('param', v.object({ accountId: v.string(), logId: v.string() })),
    sValidator('query', v.partial(v.object({ additional_info: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/connect/logs/:logId',
    sValidator('param', v.object({ accountId: v.string(), logId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/connect/oauth',
    sValidator('param', v.object({ accountId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/connect/oauth',
    sValidator('param', v.object({ accountId: v.string() })),
    sValidator('json', ConnectOAuthConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/connect/oauth',
    sValidator('param', v.object({ accountId: v.string() })),
    sValidator('json', ConnectOAuthConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/connect/oauth',
    sValidator('param', v.object({ accountId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/connect/:connectId',
    sValidator('param', v.object({ accountId: v.string(), connectId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/connect/:connectId',
    sValidator('param', v.object({ accountId: v.string(), connectId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/connect/:connectId/all/users',
    sValidator('param', v.object({ accountId: v.string(), connectId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          count: v.string(),
          domain_users_only: v.string(),
          email_substring: v.string(),
          start_position: v.string(),
          status: v.string(),
          user_name_substring: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/connect/:connectId/users',
    sValidator('param', v.object({ accountId: v.string(), connectId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          count: v.string(),
          email_substring: v.string(),
          list_included_users: v.string(),
          start_position: v.string(),
          status: v.string(),
          user_name_substring: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/consumer_disclosure',
    sValidator('param', v.object({ accountId: v.string() })),
    sValidator('query', v.partial(v.object({ langCode: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/consumer_disclosure/:langCode',
    sValidator('param', v.object({ accountId: v.string(), langCode: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/consumer_disclosure/:langCode',
    sValidator('param', v.object({ accountId: v.string(), langCode: v.string() })),
    sValidator('query', v.partial(v.object({ include_metadata: v.string() }))),
    sValidator('json', ConsumerDisclosureSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/contacts',
    sValidator('param', v.object({ accountId: v.string() })),
    sValidator('json', ContactModRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/contacts',
    sValidator('param', v.object({ accountId: v.string() })),
    sValidator('json', ContactModRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/contacts',
    sValidator('param', v.object({ accountId: v.string() })),
    sValidator('json', ContactModRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/contacts/:contactId',
    sValidator('param', v.object({ accountId: v.string(), contactId: v.string() })),
    sValidator('query', v.partial(v.object({ cloud_provider: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/contacts/:contactId',
    sValidator('param', v.object({ accountId: v.string(), contactId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/custom_fields',
    sValidator('param', v.object({ accountId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/custom_fields',
    sValidator('param', v.object({ accountId: v.string() })),
    sValidator('query', v.partial(v.object({ apply_to_templates: v.string() }))),
    sValidator('json', CustomFieldSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/custom_fields/:customFieldId',
    sValidator('param', v.object({ accountId: v.string(), customFieldId: v.string() })),
    sValidator('query', v.partial(v.object({ apply_to_templates: v.string() }))),
    sValidator('json', CustomFieldSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/custom_fields/:customFieldId',
    sValidator('param', v.object({ accountId: v.string(), customFieldId: v.string() })),
    sValidator('query', v.partial(v.object({ apply_to_templates: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes',
    sValidator('param', v.object({ accountId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          ac_status: v.string(),
          block: v.string(),
          cdse_mode: v.string(),
          continuation_token: v.string(),
          count: v.string(),
          custom_field: v.string(),
          email: v.string(),
          envelope_ids: v.string(),
          exclude: v.string(),
          folder_ids: v.string(),
          folder_types: v.string(),
          from_date: v.string(),
          from_to_status: v.string(),
          include: v.string(),
          include_purge_information: v.string(),
          intersecting_folder_ids: v.string(),
          last_queried_date: v.string(),
          order: v.string(),
          order_by: v.string(),
          powerformids: v.string(),
          query_budget: v.string(),
          requester_date_format: v.string(),
          search_text: v.string(),
          start_position: v.string(),
          status: v.string(),
          to_date: v.string(),
          transaction_ids: v.string(),
          user_filter: v.string(),
          user_id: v.string(),
          user_name: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes',
    sValidator('param', v.object({ accountId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          cdse_mode: v.string(),
          change_routing_order: v.string(),
          completed_documents_only: v.string(),
          merge_roles_on_draft: v.string(),
        }),
      ),
    ),
    sValidator('json', EnvelopeDefinitionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/status',
    sValidator('param', v.object({ accountId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          ac_status: v.string(),
          block: v.string(),
          count: v.string(),
          email: v.string(),
          envelope_ids: v.string(),
          from_date: v.string(),
          from_to_status: v.string(),
          start_position: v.string(),
          status: v.string(),
          to_date: v.string(),
          transaction_ids: v.string(),
          user_name: v.string(),
        }),
      ),
    ),
    sValidator('json', EnvelopeIdsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/transfer_rules',
    sValidator('param', v.object({ accountId: v.string() })),
    sValidator('query', v.partial(v.object({ count: v.string(), start_position: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/transfer_rules',
    sValidator('param', v.object({ accountId: v.string() })),
    sValidator('json', EnvelopeTransferRuleInformationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/transfer_rules',
    sValidator('param', v.object({ accountId: v.string() })),
    sValidator('json', EnvelopeTransferRuleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/transfer_rules/:envelopeTransferRuleId',
    sValidator('param', v.object({ accountId: v.string(), envelopeTransferRuleId: v.string() })),
    sValidator('json', EnvelopeTransferRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/transfer_rules/:envelopeTransferRuleId',
    sValidator('param', v.object({ accountId: v.string(), envelopeTransferRuleId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId',
    sValidator('param', v.object({ accountId: v.string(), envelopeId: v.string() })),
    sValidator('query', v.partial(v.object({ advanced_update: v.string(), include: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId',
    sValidator('param', v.object({ accountId: v.string(), envelopeId: v.string() })),
    sValidator(
      'query',
      v.partial(v.object({ advanced_update: v.string(), resend_envelope: v.string() })),
    ),
    sValidator('json', EnvelopeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/attachments',
    sValidator('param', v.object({ accountId: v.string(), envelopeId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/attachments',
    sValidator('param', v.object({ accountId: v.string(), envelopeId: v.string() })),
    sValidator('json', EnvelopeAttachmentsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/attachments',
    sValidator('param', v.object({ accountId: v.string(), envelopeId: v.string() })),
    sValidator('json', EnvelopeAttachmentsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/attachments/:attachmentId',
    sValidator(
      'param',
      v.object({ accountId: v.string(), attachmentId: v.string(), envelopeId: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/attachments/:attachmentId',
    sValidator(
      'param',
      v.object({ accountId: v.string(), attachmentId: v.string(), envelopeId: v.string() }),
    ),
    sValidator('json', AttachmentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/audit_events',
    sValidator('param', v.object({ accountId: v.string(), envelopeId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/comments/transcript',
    sValidator('param', v.object({ accountId: v.string(), envelopeId: v.string() })),
    sValidator('query', v.partial(v.object({ encoding: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/custom_fields',
    sValidator('param', v.object({ accountId: v.string(), envelopeId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/custom_fields',
    sValidator('param', v.object({ accountId: v.string(), envelopeId: v.string() })),
    sValidator('json', EnvelopeCustomFieldsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/custom_fields',
    sValidator('param', v.object({ accountId: v.string(), envelopeId: v.string() })),
    sValidator('json', EnvelopeCustomFieldsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/custom_fields',
    sValidator('param', v.object({ accountId: v.string(), envelopeId: v.string() })),
    sValidator('json', EnvelopeCustomFieldsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents',
    sValidator('param', v.object({ accountId: v.string(), envelopeId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          documents_by_userid: v.string(),
          include_docgen_formfields: v.string(),
          include_metadata: v.string(),
          include_tabs: v.string(),
          recipient_id: v.string(),
          shared_user_id: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents',
    sValidator('param', v.object({ accountId: v.string(), envelopeId: v.string() })),
    sValidator('json', EnvelopeDefinitionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents',
    sValidator('param', v.object({ accountId: v.string(), envelopeId: v.string() })),
    sValidator('json', EnvelopeDefinitionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId',
    sValidator(
      'param',
      v.object({ accountId: v.string(), documentId: v.string(), envelopeId: v.string() }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          certificate: v.string(),
          documents_by_userid: v.string(),
          encoding: v.string(),
          encrypt: v.string(),
          language: v.string(),
          recipient_id: v.string(),
          shared_user_id: v.string(),
          show_changes: v.string(),
          watermark: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId',
    sValidator(
      'param',
      v.object({ accountId: v.string(), documentId: v.string(), envelopeId: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/fields',
    sValidator(
      'param',
      v.object({ accountId: v.string(), documentId: v.string(), envelopeId: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/fields',
    sValidator(
      'param',
      v.object({ accountId: v.string(), documentId: v.string(), envelopeId: v.string() }),
    ),
    sValidator('json', EnvelopeDocumentFieldsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/fields',
    sValidator(
      'param',
      v.object({ accountId: v.string(), documentId: v.string(), envelopeId: v.string() }),
    ),
    sValidator('json', EnvelopeDocumentFieldsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/fields',
    sValidator(
      'param',
      v.object({ accountId: v.string(), documentId: v.string(), envelopeId: v.string() }),
    ),
    sValidator('json', EnvelopeDocumentFieldsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/html_definitions',
    sValidator(
      'param',
      v.object({ accountId: v.string(), documentId: v.string(), envelopeId: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/pages',
    sValidator(
      'param',
      v.object({ accountId: v.string(), documentId: v.string(), envelopeId: v.string() }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          count: v.string(),
          dpi: v.string(),
          max_height: v.string(),
          max_width: v.string(),
          nocache: v.string(),
          show_changes: v.string(),
          start_position: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/pages/:pageNumber',
    sValidator(
      'param',
      v.object({
        accountId: v.string(),
        documentId: v.string(),
        envelopeId: v.string(),
        pageNumber: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/pages/:pageNumber/page_image',
    sValidator(
      'param',
      v.object({
        accountId: v.string(),
        documentId: v.string(),
        envelopeId: v.string(),
        pageNumber: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          dpi: v.string(),
          max_height: v.string(),
          max_width: v.string(),
          show_changes: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/pages/:pageNumber/page_image',
    sValidator(
      'param',
      v.object({
        accountId: v.string(),
        documentId: v.string(),
        envelopeId: v.string(),
        pageNumber: v.string(),
      }),
    ),
    sValidator('json', PageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/pages/:pageNumber/tabs',
    sValidator(
      'param',
      v.object({
        accountId: v.string(),
        documentId: v.string(),
        envelopeId: v.string(),
        pageNumber: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/responsive_html_preview',
    sValidator(
      'param',
      v.object({ accountId: v.string(), documentId: v.string(), envelopeId: v.string() }),
    ),
    sValidator('json', DocumentHtmlDefinitionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/tabs',
    sValidator(
      'param',
      v.object({ accountId: v.string(), documentId: v.string(), envelopeId: v.string() }),
    ),
    sValidator(
      'query',
      v.partial(v.object({ include_metadata: v.string(), page_numbers: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/tabs',
    sValidator(
      'param',
      v.object({ accountId: v.string(), documentId: v.string(), envelopeId: v.string() }),
    ),
    sValidator('json', TabsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/tabs',
    sValidator(
      'param',
      v.object({ accountId: v.string(), documentId: v.string(), envelopeId: v.string() }),
    ),
    sValidator('json', TabsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/tabs',
    sValidator(
      'param',
      v.object({ accountId: v.string(), documentId: v.string(), envelopeId: v.string() }),
    ),
    sValidator('json', TabsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/templates',
    sValidator(
      'param',
      v.object({ accountId: v.string(), documentId: v.string(), envelopeId: v.string() }),
    ),
    sValidator('query', v.partial(v.object({ include: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/templates',
    sValidator(
      'param',
      v.object({ accountId: v.string(), documentId: v.string(), envelopeId: v.string() }),
    ),
    sValidator('query', v.partial(v.object({ preserve_template_recipient: v.string() }))),
    sValidator('json', DocumentTemplateListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/templates/:templateId',
    sValidator(
      'param',
      v.object({
        accountId: v.string(),
        documentId: v.string(),
        envelopeId: v.string(),
        templateId: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/email_settings',
    sValidator('param', v.object({ accountId: v.string(), envelopeId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/email_settings',
    sValidator('param', v.object({ accountId: v.string(), envelopeId: v.string() })),
    sValidator('json', EmailSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/email_settings',
    sValidator('param', v.object({ accountId: v.string(), envelopeId: v.string() })),
    sValidator('json', EmailSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/email_settings',
    sValidator('param', v.object({ accountId: v.string(), envelopeId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/form_data',
    sValidator('param', v.object({ accountId: v.string(), envelopeId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/html_definitions',
    sValidator('param', v.object({ accountId: v.string(), envelopeId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/lock',
    sValidator('param', v.object({ accountId: v.string(), envelopeId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/lock',
    sValidator('param', v.object({ accountId: v.string(), envelopeId: v.string() })),
    sValidator('json', LockRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/lock',
    sValidator('param', v.object({ accountId: v.string(), envelopeId: v.string() })),
    sValidator('json', LockRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/lock',
    sValidator('param', v.object({ accountId: v.string(), envelopeId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/notification',
    sValidator('param', v.object({ accountId: v.string(), envelopeId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/notification',
    sValidator('param', v.object({ accountId: v.string(), envelopeId: v.string() })),
    sValidator('json', EnvelopeNotificationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients',
    sValidator('param', v.object({ accountId: v.string(), envelopeId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          include_anchor_tab_locations: v.string(),
          include_extended: v.string(),
          include_metadata: v.string(),
          include_tabs: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients',
    sValidator('param', v.object({ accountId: v.string(), envelopeId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          combine_same_order_recipients: v.string(),
          offline_signing: v.string(),
          resend_envelope: v.string(),
        }),
      ),
    ),
    sValidator('json', EnvelopeRecipientsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients',
    sValidator('param', v.object({ accountId: v.string(), envelopeId: v.string() })),
    sValidator('query', v.partial(v.object({ resend_envelope: v.string() }))),
    sValidator('json', EnvelopeRecipientsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients',
    sValidator('param', v.object({ accountId: v.string(), envelopeId: v.string() })),
    sValidator('json', EnvelopeRecipientsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/document_visibility',
    sValidator('param', v.object({ accountId: v.string(), envelopeId: v.string() })),
    sValidator('json', DocumentVisibilityListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/:recipientId',
    sValidator(
      'param',
      v.object({ accountId: v.string(), envelopeId: v.string(), recipientId: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/:recipientId/consumer_disclosure',
    sValidator(
      'param',
      v.object({ accountId: v.string(), envelopeId: v.string(), recipientId: v.string() }),
    ),
    sValidator('query', v.partial(v.object({ langCode: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/:recipientId/consumer_disclosure/:langCode',
    sValidator(
      'param',
      v.object({
        accountId: v.string(),
        envelopeId: v.string(),
        langCode: v.string(),
        recipientId: v.string(),
      }),
    ),
    sValidator('query', v.partial(v.object({ langCode: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/:recipientId/document_visibility',
    sValidator(
      'param',
      v.object({ accountId: v.string(), envelopeId: v.string(), recipientId: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/:recipientId/document_visibility',
    sValidator(
      'param',
      v.object({ accountId: v.string(), envelopeId: v.string(), recipientId: v.string() }),
    ),
    sValidator('json', DocumentVisibilityListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/:recipientId/identity_proof_token',
    sValidator(
      'param',
      v.object({ accountId: v.string(), envelopeId: v.string(), recipientId: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/:recipientId/initials_image',
    sValidator(
      'param',
      v.object({ accountId: v.string(), envelopeId: v.string(), recipientId: v.string() }),
    ),
    sValidator('query', v.partial(v.object({ include_chrome: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/:recipientId/initials_image',
    sValidator(
      'param',
      v.object({ accountId: v.string(), envelopeId: v.string(), recipientId: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/:recipientId/signature',
    sValidator(
      'param',
      v.object({ accountId: v.string(), envelopeId: v.string(), recipientId: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/:recipientId/signature_image',
    sValidator(
      'param',
      v.object({ accountId: v.string(), envelopeId: v.string(), recipientId: v.string() }),
    ),
    sValidator('query', v.partial(v.object({ include_chrome: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/:recipientId/signature_image',
    sValidator(
      'param',
      v.object({ accountId: v.string(), envelopeId: v.string(), recipientId: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/:recipientId/tabs',
    sValidator(
      'param',
      v.object({ accountId: v.string(), envelopeId: v.string(), recipientId: v.string() }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({ include_anchor_tab_locations: v.string(), include_metadata: v.string() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/:recipientId/tabs',
    sValidator(
      'param',
      v.object({ accountId: v.string(), envelopeId: v.string(), recipientId: v.string() }),
    ),
    sValidator('json', EnvelopeRecipientTabsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/:recipientId/tabs',
    sValidator(
      'param',
      v.object({ accountId: v.string(), envelopeId: v.string(), recipientId: v.string() }),
    ),
    sValidator('json', EnvelopeRecipientTabsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/:recipientId/tabs',
    sValidator(
      'param',
      v.object({ accountId: v.string(), envelopeId: v.string(), recipientId: v.string() }),
    ),
    sValidator('json', EnvelopeRecipientTabsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/:recipientId/views/identity_manual_review',
    sValidator(
      'param',
      v.object({ accountId: v.string(), envelopeId: v.string(), recipientId: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/responsive_html_preview',
    sValidator('param', v.object({ accountId: v.string(), envelopeId: v.string() })),
    sValidator('json', DocumentHtmlDefinitionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/tabs_blob',
    sValidator('param', v.object({ accountId: v.string(), envelopeId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/tabs_blob',
    sValidator('param', v.object({ accountId: v.string(), envelopeId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/templates',
    sValidator('param', v.object({ accountId: v.string(), envelopeId: v.string() })),
    sValidator('query', v.partial(v.object({ include: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/templates',
    sValidator('param', v.object({ accountId: v.string(), envelopeId: v.string() })),
    sValidator('query', v.partial(v.object({ preserve_template_recipient: v.string() }))),
    sValidator('json', DocumentTemplateListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/views/correct',
    sValidator('param', v.object({ accountId: v.string(), envelopeId: v.string() })),
    sValidator('json', CorrectViewRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/views/correct',
    sValidator('param', v.object({ accountId: v.string(), envelopeId: v.string() })),
    sValidator('json', CorrectViewRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/views/edit',
    sValidator('param', v.object({ accountId: v.string(), envelopeId: v.string() })),
    sValidator('json', ReturnUrlRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/views/recipient',
    sValidator('param', v.object({ accountId: v.string(), envelopeId: v.string() })),
    sValidator('json', RecipientViewRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/views/recipient_preview',
    sValidator('param', v.object({ accountId: v.string(), envelopeId: v.string() })),
    sValidator('json', RecipientPreviewRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/views/sender',
    sValidator('param', v.object({ accountId: v.string(), envelopeId: v.string() })),
    sValidator('json', ReturnUrlRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/views/shared',
    sValidator('param', v.object({ accountId: v.string(), envelopeId: v.string() })),
    sValidator('json', RecipientViewRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/workflow',
    sValidator('param', v.object({ accountId: v.string(), envelopeId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/workflow',
    sValidator('param', v.object({ accountId: v.string(), envelopeId: v.string() })),
    sValidator('json', WorkflowSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/workflow',
    sValidator('param', v.object({ accountId: v.string(), envelopeId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/workflow/scheduledSending',
    sValidator('param', v.object({ accountId: v.string(), envelopeId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/workflow/scheduledSending',
    sValidator('param', v.object({ accountId: v.string(), envelopeId: v.string() })),
    sValidator('json', ScheduledSendingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/workflow/scheduledSending',
    sValidator('param', v.object({ accountId: v.string(), envelopeId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/workflow/steps',
    sValidator('param', v.object({ accountId: v.string(), envelopeId: v.string() })),
    sValidator('json', WorkflowStepSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/workflow/steps/:workflowStepId',
    sValidator(
      'param',
      v.object({ accountId: v.string(), envelopeId: v.string(), workflowStepId: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/workflow/steps/:workflowStepId',
    sValidator(
      'param',
      v.object({ accountId: v.string(), envelopeId: v.string(), workflowStepId: v.string() }),
    ),
    sValidator('json', WorkflowStepSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/workflow/steps/:workflowStepId',
    sValidator(
      'param',
      v.object({ accountId: v.string(), envelopeId: v.string(), workflowStepId: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/workflow/steps/:workflowStepId/delayedRouting',
    sValidator(
      'param',
      v.object({ accountId: v.string(), envelopeId: v.string(), workflowStepId: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/workflow/steps/:workflowStepId/delayedRouting',
    sValidator(
      'param',
      v.object({ accountId: v.string(), envelopeId: v.string(), workflowStepId: v.string() }),
    ),
    sValidator('json', DelayedRoutingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/workflow/steps/:workflowStepId/delayedRouting',
    sValidator(
      'param',
      v.object({ accountId: v.string(), envelopeId: v.string(), workflowStepId: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/favorite_templates',
    sValidator('param', v.object({ accountId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/favorite_templates',
    sValidator('param', v.object({ accountId: v.string() })),
    sValidator('json', FavoriteTemplatesInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/favorite_templates',
    sValidator('param', v.object({ accountId: v.string() })),
    sValidator('json', FavoriteTemplatesInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/folders',
    sValidator('param', v.object({ accountId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          count: v.string(),
          include: v.string(),
          include_items: v.string(),
          start_position: v.string(),
          sub_folder_depth: v.string(),
          template: v.string(),
          user_filter: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/folders/:folderId',
    sValidator('param', v.object({ accountId: v.string(), folderId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          from_date: v.string(),
          include_items: v.string(),
          owner_email: v.string(),
          owner_name: v.string(),
          search_text: v.string(),
          start_position: v.string(),
          status: v.string(),
          to_date: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/folders/:folderId',
    sValidator('param', v.object({ accountId: v.string(), folderId: v.string() })),
    sValidator('json', FoldersRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/groups',
    sValidator('param', v.object({ accountId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          count: v.string(),
          group_type: v.string(),
          include_usercount: v.string(),
          search_text: v.string(),
          start_position: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/groups',
    sValidator('param', v.object({ accountId: v.string() })),
    sValidator('json', GroupInformationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/groups',
    sValidator('param', v.object({ accountId: v.string() })),
    sValidator('json', GroupInformationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/groups',
    sValidator('param', v.object({ accountId: v.string() })),
    sValidator('json', GroupInformationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/groups/:groupId/brands',
    sValidator('param', v.object({ accountId: v.string(), groupId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/groups/:groupId/brands',
    sValidator('param', v.object({ accountId: v.string(), groupId: v.string() })),
    sValidator('json', BrandsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/groups/:groupId/brands',
    sValidator('param', v.object({ accountId: v.string(), groupId: v.string() })),
    sValidator('json', BrandsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/groups/:groupId/users',
    sValidator('param', v.object({ accountId: v.string(), groupId: v.string() })),
    sValidator('query', v.partial(v.object({ count: v.string(), start_position: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/groups/:groupId/users',
    sValidator('param', v.object({ accountId: v.string(), groupId: v.string() })),
    sValidator('json', UserInfoListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/groups/:groupId/users',
    sValidator('param', v.object({ accountId: v.string(), groupId: v.string() })),
    sValidator('json', UserInfoListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/identity_verification',
    sValidator('param', v.object({ accountId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/payment_gateway_accounts',
    sValidator('param', v.object({ accountId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/permission_profiles',
    sValidator('param', v.object({ accountId: v.string() })),
    sValidator('query', v.partial(v.object({ include: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/permission_profiles',
    sValidator('param', v.object({ accountId: v.string() })),
    sValidator('query', v.partial(v.object({ include: v.string() }))),
    sValidator('json', PermissionProfileSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/permission_profiles/:permissionProfileId',
    sValidator('param', v.object({ accountId: v.string(), permissionProfileId: v.string() })),
    sValidator('query', v.partial(v.object({ include: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/permission_profiles/:permissionProfileId',
    sValidator('param', v.object({ accountId: v.string(), permissionProfileId: v.string() })),
    sValidator('query', v.partial(v.object({ include: v.string() }))),
    sValidator('json', PermissionProfileSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/permission_profiles/:permissionProfileId',
    sValidator('param', v.object({ accountId: v.string(), permissionProfileId: v.string() })),
    sValidator('query', v.partial(v.object({ move_users_to: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/powerforms',
    sValidator('param', v.object({ accountId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          from_date: v.string(),
          order: v.string(),
          order_by: v.string(),
          search_fields: v.string(),
          search_text: v.string(),
          to_date: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/powerforms',
    sValidator('param', v.object({ accountId: v.string() })),
    sValidator('json', PowerFormSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/powerforms',
    sValidator('param', v.object({ accountId: v.string() })),
    sValidator('json', PowerFormsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/powerforms/senders',
    sValidator('param', v.object({ accountId: v.string() })),
    sValidator('query', v.partial(v.object({ start_position: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/powerforms/:powerFormId',
    sValidator('param', v.object({ accountId: v.string(), powerFormId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/powerforms/:powerFormId',
    sValidator('param', v.object({ accountId: v.string(), powerFormId: v.string() })),
    sValidator('json', PowerFormSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/powerforms/:powerFormId',
    sValidator('param', v.object({ accountId: v.string(), powerFormId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/powerforms/:powerFormId/form_data',
    sValidator('param', v.object({ accountId: v.string(), powerFormId: v.string() })),
    sValidator(
      'query',
      v.partial(v.object({ data_layout: v.string(), from_date: v.string(), to_date: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/recipient_names',
    sValidator('param', v.object({ accountId: v.string() })),
    sValidator('query', v.partial(v.object({ email: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/seals',
    sValidator('param', v.object({ accountId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/search_folders/:searchFolderId',
    sValidator('param', v.object({ accountId: v.string(), searchFolderId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          all: v.string(),
          count: v.string(),
          from_date: v.string(),
          include_recipients: v.string(),
          order: v.string(),
          order_by: v.string(),
          start_position: v.string(),
          to_date: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/settings',
    sValidator('param', v.object({ accountId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/settings',
    sValidator('param', v.object({ accountId: v.string() })),
    sValidator('json', AccountSettingsInformationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/settings/bcc_email_archives',
    sValidator('param', v.object({ accountId: v.string() })),
    sValidator('query', v.partial(v.object({ count: v.string(), start_position: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/settings/bcc_email_archives',
    sValidator('param', v.object({ accountId: v.string() })),
    sValidator('json', BccEmailArchiveSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/settings/bcc_email_archives/:bccEmailArchiveId',
    sValidator('param', v.object({ accountId: v.string(), bccEmailArchiveId: v.string() })),
    sValidator('query', v.partial(v.object({ count: v.string(), start_position: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/settings/bcc_email_archives/:bccEmailArchiveId',
    sValidator('param', v.object({ accountId: v.string(), bccEmailArchiveId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/settings/enote_configuration',
    sValidator('param', v.object({ accountId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/settings/enote_configuration',
    sValidator('param', v.object({ accountId: v.string() })),
    sValidator('json', ENoteConfigurationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/settings/enote_configuration',
    sValidator('param', v.object({ accountId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/settings/envelope_purge_configuration',
    sValidator('param', v.object({ accountId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/settings/envelope_purge_configuration',
    sValidator('param', v.object({ accountId: v.string() })),
    sValidator('json', EnvelopePurgeConfigurationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/settings/notification_defaults',
    sValidator('param', v.object({ accountId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/settings/notification_defaults',
    sValidator('param', v.object({ accountId: v.string() })),
    sValidator('json', NotificationDefaultsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/settings/password_rules',
    sValidator('param', v.object({ accountId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/settings/password_rules',
    sValidator('param', v.object({ accountId: v.string() })),
    sValidator('json', AccountPasswordRulesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/settings/tabs',
    sValidator('param', v.object({ accountId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/settings/tabs',
    sValidator('param', v.object({ accountId: v.string() })),
    sValidator('json', TabAccountSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/shared_access',
    sValidator('param', v.object({ accountId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          count: v.string(),
          envelopes_not_shared_user_status: v.string(),
          folder_ids: v.string(),
          item_type: v.string(),
          search_text: v.string(),
          shared: v.string(),
          start_position: v.string(),
          user_ids: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/shared_access',
    sValidator('param', v.object({ accountId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          item_type: v.string(),
          preserve_existing_shared_access: v.string(),
          user_ids: v.string(),
        }),
      ),
    ),
    sValidator('json', AccountSharedAccessSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/signatureProviders',
    sValidator('param', v.object({ accountId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/signatures',
    sValidator('param', v.object({ accountId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ stamp_format: v.string(), stamp_name: v.string(), stamp_type: v.string() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/signatures',
    sValidator('param', v.object({ accountId: v.string() })),
    sValidator('json', AccountSignaturesInformationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/signatures',
    sValidator('param', v.object({ accountId: v.string() })),
    sValidator('query', v.partial(v.object({ decode_only: v.string() }))),
    sValidator('json', AccountSignaturesInformationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/signatures/:signatureId',
    sValidator('param', v.object({ accountId: v.string(), signatureId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/signatures/:signatureId',
    sValidator('param', v.object({ accountId: v.string(), signatureId: v.string() })),
    sValidator('query', v.partial(v.object({ close_existing_signature: v.string() }))),
    sValidator('json', AccountSignatureDefinitionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/signatures/:signatureId',
    sValidator('param', v.object({ accountId: v.string(), signatureId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/signatures/:signatureId/:imageType',
    sValidator(
      'param',
      v.object({ accountId: v.string(), imageType: v.string(), signatureId: v.string() }),
    ),
    sValidator('query', v.partial(v.object({ include_chrome: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/signatures/:signatureId/:imageType',
    sValidator(
      'param',
      v.object({ accountId: v.string(), imageType: v.string(), signatureId: v.string() }),
    ),
    sValidator('query', v.partial(v.object({ transparent_png: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/signatures/:signatureId/:imageType',
    sValidator(
      'param',
      v.object({ accountId: v.string(), imageType: v.string(), signatureId: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/signing_groups',
    sValidator('param', v.object({ accountId: v.string() })),
    sValidator('query', v.partial(v.object({ group_type: v.string(), include_users: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/signing_groups',
    sValidator('param', v.object({ accountId: v.string() })),
    sValidator('json', SigningGroupInformationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/signing_groups',
    sValidator('param', v.object({ accountId: v.string() })),
    sValidator('json', SigningGroupInformationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/signing_groups',
    sValidator('param', v.object({ accountId: v.string() })),
    sValidator('json', SigningGroupInformationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/signing_groups/:signingGroupId',
    sValidator('param', v.object({ accountId: v.string(), signingGroupId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/signing_groups/:signingGroupId',
    sValidator('param', v.object({ accountId: v.string(), signingGroupId: v.string() })),
    sValidator('json', SigningGroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/signing_groups/:signingGroupId/users',
    sValidator('param', v.object({ accountId: v.string(), signingGroupId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/signing_groups/:signingGroupId/users',
    sValidator('param', v.object({ accountId: v.string(), signingGroupId: v.string() })),
    sValidator('json', SigningGroupUsersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/signing_groups/:signingGroupId/users',
    sValidator('param', v.object({ accountId: v.string(), signingGroupId: v.string() })),
    sValidator('json', SigningGroupUsersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/supported_languages',
    sValidator('param', v.object({ accountId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/tab_definitions',
    sValidator('param', v.object({ accountId: v.string() })),
    sValidator('query', v.partial(v.object({ custom_tab_only: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/tab_definitions',
    sValidator('param', v.object({ accountId: v.string() })),
    sValidator('json', TabMetadataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/tab_definitions/:customTabId',
    sValidator('param', v.object({ accountId: v.string(), customTabId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/tab_definitions/:customTabId',
    sValidator('param', v.object({ accountId: v.string(), customTabId: v.string() })),
    sValidator('json', TabMetadataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/tab_definitions/:customTabId',
    sValidator('param', v.object({ accountId: v.string(), customTabId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/templates',
    sValidator('param', v.object({ accountId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          count: v.string(),
          created_from_date: v.string(),
          created_to_date: v.string(),
          folder_ids: v.string(),
          folder_types: v.string(),
          from_date: v.string(),
          include: v.string(),
          is_deleted_template_only: v.string(),
          is_download: v.string(),
          modified_from_date: v.string(),
          modified_to_date: v.string(),
          order: v.string(),
          order_by: v.string(),
          search_fields: v.string(),
          search_text: v.string(),
          shared_by_me: v.string(),
          start_position: v.string(),
          template_ids: v.string(),
          to_date: v.string(),
          used_from_date: v.string(),
          used_to_date: v.string(),
          user_filter: v.string(),
          user_id: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/templates',
    sValidator('param', v.object({ accountId: v.string() })),
    sValidator('json', EnvelopeTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId',
    sValidator('param', v.object({ accountId: v.string(), templateId: v.string() })),
    sValidator('query', v.partial(v.object({ include: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId',
    sValidator('param', v.object({ accountId: v.string(), templateId: v.string() })),
    sValidator('json', EnvelopeTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/custom_fields',
    sValidator('param', v.object({ accountId: v.string(), templateId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId/custom_fields',
    sValidator('param', v.object({ accountId: v.string(), templateId: v.string() })),
    sValidator('json', TemplateCustomFieldsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/templates/:templateId/custom_fields',
    sValidator('param', v.object({ accountId: v.string(), templateId: v.string() })),
    sValidator('json', TemplateCustomFieldsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/templates/:templateId/custom_fields',
    sValidator('param', v.object({ accountId: v.string(), templateId: v.string() })),
    sValidator('json', TemplateCustomFieldsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/documents',
    sValidator('param', v.object({ accountId: v.string(), templateId: v.string() })),
    sValidator('query', v.partial(v.object({ include_tabs: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId/documents',
    sValidator('param', v.object({ accountId: v.string(), templateId: v.string() })),
    sValidator('json', EnvelopeDefinitionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/templates/:templateId/documents',
    sValidator('param', v.object({ accountId: v.string(), templateId: v.string() })),
    sValidator('json', EnvelopeDefinitionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId',
    sValidator(
      'param',
      v.object({ accountId: v.string(), documentId: v.string(), templateId: v.string() }),
    ),
    sValidator('query', v.partial(v.object({ encrypt: v.string(), show_changes: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId',
    sValidator(
      'param',
      v.object({ accountId: v.string(), documentId: v.string(), templateId: v.string() }),
    ),
    sValidator('query', v.partial(v.object({ is_envelope_definition: v.string() }))),
    sValidator('json', EnvelopeDefinitionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId/fields',
    sValidator(
      'param',
      v.object({ accountId: v.string(), documentId: v.string(), templateId: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId/fields',
    sValidator(
      'param',
      v.object({ accountId: v.string(), documentId: v.string(), templateId: v.string() }),
    ),
    sValidator('json', DocumentFieldsInformationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId/fields',
    sValidator(
      'param',
      v.object({ accountId: v.string(), documentId: v.string(), templateId: v.string() }),
    ),
    sValidator('json', DocumentFieldsInformationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId/fields',
    sValidator(
      'param',
      v.object({ accountId: v.string(), documentId: v.string(), templateId: v.string() }),
    ),
    sValidator('json', DocumentFieldsInformationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId/html_definitions',
    sValidator(
      'param',
      v.object({ accountId: v.string(), documentId: v.string(), templateId: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId/pages',
    sValidator(
      'param',
      v.object({ accountId: v.string(), documentId: v.string(), templateId: v.string() }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          count: v.string(),
          dpi: v.string(),
          max_height: v.string(),
          max_width: v.string(),
          nocache: v.string(),
          show_changes: v.string(),
          start_position: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId/pages/:pageNumber',
    sValidator(
      'param',
      v.object({
        accountId: v.string(),
        documentId: v.string(),
        pageNumber: v.string(),
        templateId: v.string(),
      }),
    ),
    sValidator('json', PageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId/pages/:pageNumber/page_image',
    sValidator(
      'param',
      v.object({
        accountId: v.string(),
        documentId: v.string(),
        pageNumber: v.string(),
        templateId: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          dpi: v.string(),
          max_height: v.string(),
          max_width: v.string(),
          show_changes: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId/pages/:pageNumber/page_image',
    sValidator(
      'param',
      v.object({
        accountId: v.string(),
        documentId: v.string(),
        pageNumber: v.string(),
        templateId: v.string(),
      }),
    ),
    sValidator('json', PageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId/pages/:pageNumber/tabs',
    sValidator(
      'param',
      v.object({
        accountId: v.string(),
        documentId: v.string(),
        pageNumber: v.string(),
        templateId: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId/responsive_html_preview',
    sValidator(
      'param',
      v.object({ accountId: v.string(), documentId: v.string(), templateId: v.string() }),
    ),
    sValidator('json', DocumentHtmlDefinitionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId/tabs',
    sValidator(
      'param',
      v.object({ accountId: v.string(), documentId: v.string(), templateId: v.string() }),
    ),
    sValidator('query', v.partial(v.object({ page_numbers: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId/tabs',
    sValidator(
      'param',
      v.object({ accountId: v.string(), documentId: v.string(), templateId: v.string() }),
    ),
    sValidator('json', TemplateTabsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId/tabs',
    sValidator(
      'param',
      v.object({ accountId: v.string(), documentId: v.string(), templateId: v.string() }),
    ),
    sValidator('json', TemplateTabsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId/tabs',
    sValidator(
      'param',
      v.object({ accountId: v.string(), documentId: v.string(), templateId: v.string() }),
    ),
    sValidator('json', TemplateTabsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/html_definitions',
    sValidator('param', v.object({ accountId: v.string(), templateId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/lock',
    sValidator('param', v.object({ accountId: v.string(), templateId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId/lock',
    sValidator('param', v.object({ accountId: v.string(), templateId: v.string() })),
    sValidator('json', LockRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/templates/:templateId/lock',
    sValidator('param', v.object({ accountId: v.string(), templateId: v.string() })),
    sValidator('json', LockRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/templates/:templateId/lock',
    sValidator('param', v.object({ accountId: v.string(), templateId: v.string() })),
    sValidator('json', LockRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/notification',
    sValidator('param', v.object({ accountId: v.string(), templateId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId/notification',
    sValidator('param', v.object({ accountId: v.string(), templateId: v.string() })),
    sValidator('json', TemplateNotificationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/recipients',
    sValidator('param', v.object({ accountId: v.string(), templateId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          include_anchor_tab_locations: v.string(),
          include_extended: v.string(),
          include_tabs: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId/recipients',
    sValidator('param', v.object({ accountId: v.string(), templateId: v.string() })),
    sValidator('query', v.partial(v.object({ resend_envelope: v.string() }))),
    sValidator('json', TemplateRecipientsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/templates/:templateId/recipients',
    sValidator('param', v.object({ accountId: v.string(), templateId: v.string() })),
    sValidator('query', v.partial(v.object({ resend_envelope: v.string() }))),
    sValidator('json', TemplateRecipientsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/templates/:templateId/recipients',
    sValidator('param', v.object({ accountId: v.string(), templateId: v.string() })),
    sValidator('json', TemplateRecipientsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId/recipients/document_visibility',
    sValidator('param', v.object({ accountId: v.string(), templateId: v.string() })),
    sValidator('json', TemplateDocumentVisibilityListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/templates/:templateId/recipients/:recipientId',
    sValidator(
      'param',
      v.object({ accountId: v.string(), recipientId: v.string(), templateId: v.string() }),
    ),
    sValidator('json', TemplateRecipientsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/templates/:templateId/recipients/:recipientId/bulk_recipients',
    sValidator(
      'param',
      v.object({ accountId: v.string(), recipientId: v.string(), templateId: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/recipients/:recipientId/document_visibility',
    sValidator(
      'param',
      v.object({ accountId: v.string(), recipientId: v.string(), templateId: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId/recipients/:recipientId/document_visibility',
    sValidator(
      'param',
      v.object({ accountId: v.string(), recipientId: v.string(), templateId: v.string() }),
    ),
    sValidator('json', TemplateDocumentVisibilityListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/recipients/:recipientId/tabs',
    sValidator(
      'param',
      v.object({ accountId: v.string(), recipientId: v.string(), templateId: v.string() }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({ include_anchor_tab_locations: v.string(), include_metadata: v.string() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId/recipients/:recipientId/tabs',
    sValidator(
      'param',
      v.object({ accountId: v.string(), recipientId: v.string(), templateId: v.string() }),
    ),
    sValidator('json', TemplateTabsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/templates/:templateId/recipients/:recipientId/tabs',
    sValidator(
      'param',
      v.object({ accountId: v.string(), recipientId: v.string(), templateId: v.string() }),
    ),
    sValidator('json', TemplateTabsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/templates/:templateId/recipients/:recipientId/tabs',
    sValidator(
      'param',
      v.object({ accountId: v.string(), recipientId: v.string(), templateId: v.string() }),
    ),
    sValidator('json', TemplateTabsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/templates/:templateId/responsive_html_preview',
    sValidator('param', v.object({ accountId: v.string(), templateId: v.string() })),
    sValidator('json', DocumentHtmlDefinitionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/templates/:templateId/views/edit',
    sValidator('param', v.object({ accountId: v.string(), templateId: v.string() })),
    sValidator('json', ReturnUrlRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/templates/:templateId/views/recipient_preview',
    sValidator('param', v.object({ accountId: v.string(), templateId: v.string() })),
    sValidator('json', RecipientPreviewRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/workflow',
    sValidator('param', v.object({ accountId: v.string(), templateId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId/workflow',
    sValidator('param', v.object({ accountId: v.string(), templateId: v.string() })),
    sValidator('json', WorkflowSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/templates/:templateId/workflow',
    sValidator('param', v.object({ accountId: v.string(), templateId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/workflow/scheduledSending',
    sValidator('param', v.object({ accountId: v.string(), templateId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId/workflow/scheduledSending',
    sValidator('param', v.object({ accountId: v.string(), templateId: v.string() })),
    sValidator('json', ScheduledSendingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/templates/:templateId/workflow/scheduledSending',
    sValidator('param', v.object({ accountId: v.string(), templateId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/templates/:templateId/workflow/steps',
    sValidator('param', v.object({ accountId: v.string(), templateId: v.string() })),
    sValidator('json', WorkflowStepSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/workflow/steps/:workflowStepId',
    sValidator(
      'param',
      v.object({ accountId: v.string(), templateId: v.string(), workflowStepId: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId/workflow/steps/:workflowStepId',
    sValidator(
      'param',
      v.object({ accountId: v.string(), templateId: v.string(), workflowStepId: v.string() }),
    ),
    sValidator('json', WorkflowStepSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/templates/:templateId/workflow/steps/:workflowStepId',
    sValidator(
      'param',
      v.object({ accountId: v.string(), templateId: v.string(), workflowStepId: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/workflow/steps/:workflowStepId/delayedRouting',
    sValidator(
      'param',
      v.object({ accountId: v.string(), templateId: v.string(), workflowStepId: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId/workflow/steps/:workflowStepId/delayedRouting',
    sValidator(
      'param',
      v.object({ accountId: v.string(), templateId: v.string(), workflowStepId: v.string() }),
    ),
    sValidator('json', DelayedRoutingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/templates/:templateId/workflow/steps/:workflowStepId/delayedRouting',
    sValidator(
      'param',
      v.object({ accountId: v.string(), templateId: v.string(), workflowStepId: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId/:templatePart',
    sValidator(
      'param',
      v.object({ accountId: v.string(), templateId: v.string(), templatePart: v.string() }),
    ),
    sValidator('json', GroupInformationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/templates/:templateId/:templatePart',
    sValidator(
      'param',
      v.object({ accountId: v.string(), templateId: v.string(), templatePart: v.string() }),
    ),
    sValidator('json', GroupInformationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/unsupported_file_types',
    sValidator('param', v.object({ accountId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/users',
    sValidator('param', v.object({ accountId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          additional_info: v.string(),
          alternate_admins_only: v.string(),
          count: v.string(),
          domain_users_only: v.string(),
          email: v.string(),
          email_substring: v.string(),
          group_id: v.string(),
          include_usersettings_for_csv: v.string(),
          login_status: v.string(),
          not_group_id: v.string(),
          start_position: v.string(),
          status: v.string(),
          user_name_substring: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/users',
    sValidator('param', v.object({ accountId: v.string() })),
    sValidator('query', v.partial(v.object({ allow_all_languages: v.string() }))),
    sValidator('json', UserInformationListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/users',
    sValidator('param', v.object({ accountId: v.string() })),
    sValidator('json', NewUsersDefinitionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/users',
    sValidator('param', v.object({ accountId: v.string() })),
    sValidator('query', v.partial(v.object({ delete: v.string() }))),
    sValidator('json', UserInfoListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/users/:userId',
    sValidator('param', v.object({ accountId: v.string(), userId: v.string() })),
    sValidator('query', v.partial(v.object({ additional_info: v.string(), email: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/users/:userId',
    sValidator('param', v.object({ accountId: v.string(), userId: v.string() })),
    sValidator('query', v.partial(v.object({ allow_all_languages: v.string() }))),
    sValidator('json', UserInformationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/users/:userId/cloud_storage',
    sValidator('param', v.object({ accountId: v.string(), userId: v.string() })),
    sValidator('query', v.partial(v.object({ redirectUrl: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/users/:userId/cloud_storage',
    sValidator('param', v.object({ accountId: v.string(), userId: v.string() })),
    sValidator('json', CloudStorageProvidersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/users/:userId/cloud_storage',
    sValidator('param', v.object({ accountId: v.string(), userId: v.string() })),
    sValidator('json', CloudStorageProvidersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/users/:userId/cloud_storage/:serviceId',
    sValidator(
      'param',
      v.object({ accountId: v.string(), serviceId: v.string(), userId: v.string() }),
    ),
    sValidator('query', v.partial(v.object({ redirectUrl: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/users/:userId/cloud_storage/:serviceId',
    sValidator(
      'param',
      v.object({ accountId: v.string(), serviceId: v.string(), userId: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/users/:userId/cloud_storage/:serviceId/folders',
    sValidator(
      'param',
      v.object({ accountId: v.string(), serviceId: v.string(), userId: v.string() }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          cloud_storage_folder_path: v.string(),
          count: v.string(),
          order: v.string(),
          order_by: v.string(),
          search_text: v.string(),
          start_position: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/users/:userId/cloud_storage/:serviceId/folders/:folderId',
    sValidator(
      'param',
      v.object({
        accountId: v.string(),
        folderId: v.string(),
        serviceId: v.string(),
        userId: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          cloud_storage_folder_path: v.string(),
          cloud_storage_folderid_plain: v.string(),
          count: v.string(),
          order: v.string(),
          order_by: v.string(),
          search_text: v.string(),
          start_position: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/users/:userId/custom_settings',
    sValidator('param', v.object({ accountId: v.string(), userId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/users/:userId/custom_settings',
    sValidator('param', v.object({ accountId: v.string(), userId: v.string() })),
    sValidator('json', CustomSettingsInformationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/users/:userId/custom_settings',
    sValidator('param', v.object({ accountId: v.string(), userId: v.string() })),
    sValidator('json', CustomSettingsInformationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/users/:userId/profile',
    sValidator('param', v.object({ accountId: v.string(), userId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/users/:userId/profile',
    sValidator('param', v.object({ accountId: v.string(), userId: v.string() })),
    sValidator('json', UserProfileSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/users/:userId/profile/image',
    sValidator('param', v.object({ accountId: v.string(), userId: v.string() })),
    sValidator('query', v.partial(v.object({ encoding: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/users/:userId/profile/image',
    sValidator('param', v.object({ accountId: v.string(), userId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/users/:userId/profile/image',
    sValidator('param', v.object({ accountId: v.string(), userId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/users/:userId/settings',
    sValidator('param', v.object({ accountId: v.string(), userId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/users/:userId/settings',
    sValidator('param', v.object({ accountId: v.string(), userId: v.string() })),
    sValidator('query', v.partial(v.object({ allow_all_languages: v.string() }))),
    sValidator('json', UserSettingsInformationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/users/:userId/signatures',
    sValidator('param', v.object({ accountId: v.string(), userId: v.string() })),
    sValidator('query', v.partial(v.object({ stamp_type: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/users/:userId/signatures',
    sValidator('param', v.object({ accountId: v.string(), userId: v.string() })),
    sValidator('json', UserSignaturesInformationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/users/:userId/signatures',
    sValidator('param', v.object({ accountId: v.string(), userId: v.string() })),
    sValidator('json', UserSignaturesInformationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/users/:userId/signatures/:signatureId',
    sValidator(
      'param',
      v.object({ accountId: v.string(), signatureId: v.string(), userId: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/users/:userId/signatures/:signatureId',
    sValidator(
      'param',
      v.object({ accountId: v.string(), signatureId: v.string(), userId: v.string() }),
    ),
    sValidator('query', v.partial(v.object({ close_existing_signature: v.string() }))),
    sValidator('json', UserSignatureDefinitionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/users/:userId/signatures/:signatureId',
    sValidator(
      'param',
      v.object({ accountId: v.string(), signatureId: v.string(), userId: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/users/:userId/signatures/:signatureId/:imageType',
    sValidator(
      'param',
      v.object({
        accountId: v.string(),
        imageType: v.string(),
        signatureId: v.string(),
        userId: v.string(),
      }),
    ),
    sValidator('query', v.partial(v.object({ include_chrome: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/users/:userId/signatures/:signatureId/:imageType',
    sValidator(
      'param',
      v.object({
        accountId: v.string(),
        imageType: v.string(),
        signatureId: v.string(),
        userId: v.string(),
      }),
    ),
    sValidator('query', v.partial(v.object({ transparent_png: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/users/:userId/signatures/:signatureId/:imageType',
    sValidator(
      'param',
      v.object({
        accountId: v.string(),
        imageType: v.string(),
        signatureId: v.string(),
        userId: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/views/console',
    sValidator('param', v.object({ accountId: v.string() })),
    sValidator('json', ConsoleViewRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/watermark',
    sValidator('param', v.object({ accountId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/watermark',
    sValidator('param', v.object({ accountId: v.string() })),
    sValidator('json', WatermarkSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/watermark/preview',
    sValidator('param', v.object({ accountId: v.string() })),
    sValidator('json', WatermarkSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/workspaces',
    sValidator('param', v.object({ accountId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/workspaces',
    sValidator('param', v.object({ accountId: v.string() })),
    sValidator('json', WorkspaceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/workspaces/:workspaceId',
    sValidator('param', v.object({ accountId: v.string(), workspaceId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/workspaces/:workspaceId',
    sValidator('param', v.object({ accountId: v.string(), workspaceId: v.string() })),
    sValidator('json', WorkspaceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/workspaces/:workspaceId',
    sValidator('param', v.object({ accountId: v.string(), workspaceId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/workspaces/:workspaceId/folders/:folderId',
    sValidator(
      'param',
      v.object({ accountId: v.string(), folderId: v.string(), workspaceId: v.string() }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          count: v.string(),
          include_files: v.string(),
          include_sub_folders: v.string(),
          include_thumbnails: v.string(),
          include_user_detail: v.string(),
          start_position: v.string(),
          workspace_user_id: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/workspaces/:workspaceId/folders/:folderId',
    sValidator(
      'param',
      v.object({ accountId: v.string(), folderId: v.string(), workspaceId: v.string() }),
    ),
    sValidator('json', WorkspaceItemListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/workspaces/:workspaceId/folders/:folderId/files',
    sValidator(
      'param',
      v.object({ accountId: v.string(), folderId: v.string(), workspaceId: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/workspaces/:workspaceId/folders/:folderId/files/:fileId',
    sValidator(
      'param',
      v.object({
        accountId: v.string(),
        fileId: v.string(),
        folderId: v.string(),
        workspaceId: v.string(),
      }),
    ),
    sValidator('query', v.partial(v.object({ is_download: v.string(), pdf_version: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/workspaces/:workspaceId/folders/:folderId/files/:fileId',
    sValidator(
      'param',
      v.object({
        accountId: v.string(),
        fileId: v.string(),
        folderId: v.string(),
        workspaceId: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/workspaces/:workspaceId/folders/:folderId/files/:fileId/pages',
    sValidator(
      'param',
      v.object({
        accountId: v.string(),
        fileId: v.string(),
        folderId: v.string(),
        workspaceId: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          count: v.string(),
          dpi: v.string(),
          max_height: v.string(),
          max_width: v.string(),
          start_position: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2.1/billing_plans', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2.1/billing_plans/:billingPlanId',
    sValidator('param', v.object({ billingPlanId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/current_user/notary',
    sValidator('query', v.partial(v.object({ include_jurisdictions: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/v2.1/current_user/notary', sValidator('json', NotarySchema), (c) => { throw new Error('Not implemented') })
  .post('/v2.1/current_user/notary', sValidator('json', NotarySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2.1/current_user/notary/journals',
    sValidator(
      'query',
      v.partial(
        v.object({ count: v.string(), search_text: v.string(), start_position: v.string() }),
      ),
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
    sValidator('param', v.object({ jurisdictionId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/current_user/notary/jurisdictions/:jurisdictionId',
    sValidator('param', v.object({ jurisdictionId: v.string() })),
    sValidator('json', NotaryJurisdictionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/current_user/notary/jurisdictions/:jurisdictionId',
    sValidator('param', v.object({ jurisdictionId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2.1/current_user/password_rules', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2.1/diagnostics/request_logs',
    sValidator('query', v.partial(v.object({ encoding: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v2.1/diagnostics/request_logs', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2.1/diagnostics/request_logs/:requestLogId',
    sValidator('param', v.object({ requestLogId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2.1/diagnostics/settings', (c) => { throw new Error('Not implemented') })
  .put(
    '/v2.1/diagnostics/settings',
    sValidator('json', DiagnosticsSettingsInformationSchema),
    (c) => { throw new Error('Not implemented') },
  )
