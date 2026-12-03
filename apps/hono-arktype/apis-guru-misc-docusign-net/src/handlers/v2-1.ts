import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
    sValidator('param', type({ accountId: 'string' })),
    sValidator('query', type({ 'include_account_settings?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId',
    sValidator('param', type({ accountId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/billing_charges',
    sValidator('param', type({ accountId: 'string' })),
    sValidator('query', type({ 'include_charges?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/billing_invoices',
    sValidator('param', type({ accountId: 'string' })),
    sValidator('query', type({ 'from_date?': 'string', 'to_date?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/billing_invoices/:invoiceId',
    sValidator('param', type({ accountId: 'string', invoiceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/billing_invoices_past_due',
    sValidator('param', type({ accountId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/billing_payments',
    sValidator('param', type({ accountId: 'string' })),
    sValidator('query', type({ 'from_date?': 'string', 'to_date?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/billing_payments',
    sValidator('param', type({ accountId: 'string' })),
    sValidator('json', BillingPaymentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/billing_payments/:paymentId',
    sValidator('param', type({ accountId: 'string', paymentId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/billing_plan',
    sValidator('param', type({ accountId: 'string' })),
    sValidator(
      'query',
      type({
        'include_credit_card_information?': 'string',
        'include_downgrade_information?': 'string',
        'include_metadata?': 'string',
        'include_successor_plans?': 'string',
        'include_tax_exempt_id?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/billing_plan',
    sValidator('param', type({ accountId: 'string' })),
    sValidator('query', type({ 'preview_billing_plan?': 'string' })),
    sValidator('json', BillingPlanInformationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/billing_plan/credit_card',
    sValidator('param', type({ accountId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/billing_plan/downgrade',
    sValidator('param', type({ accountId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/billing_plan/downgrade',
    sValidator('param', type({ accountId: 'string' })),
    sValidator('json', DowngradeBillingPlanInformationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/billing_plan/purchased_envelopes',
    sValidator('param', type({ accountId: 'string' })),
    sValidator('json', PurchasedEnvelopesInformationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/brands',
    sValidator('param', type({ accountId: 'string' })),
    sValidator(
      'query',
      type({ 'exclude_distributor_brand?': 'string', 'include_logos?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/brands',
    sValidator('param', type({ accountId: 'string' })),
    sValidator('json', BrandSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/brands',
    sValidator('param', type({ accountId: 'string' })),
    sValidator('json', BrandsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/brands/:brandId',
    sValidator('param', type({ accountId: 'string', brandId: 'string' })),
    sValidator(
      'query',
      type({ 'include_external_references?': 'string', 'include_logos?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/brands/:brandId',
    sValidator('param', type({ accountId: 'string', brandId: 'string' })),
    sValidator('query', type({ 'replace_brand?': 'string' })),
    sValidator('json', BrandSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/brands/:brandId',
    sValidator('param', type({ accountId: 'string', brandId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/brands/:brandId/file',
    sValidator('param', type({ accountId: 'string', brandId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/brands/:brandId/logos/:logoType',
    sValidator('param', type({ accountId: 'string', brandId: 'string', logoType: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/brands/:brandId/logos/:logoType',
    sValidator('param', type({ accountId: 'string', brandId: 'string', logoType: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/brands/:brandId/logos/:logoType',
    sValidator('param', type({ accountId: 'string', brandId: 'string', logoType: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/brands/:brandId/resources',
    sValidator('param', type({ accountId: 'string', brandId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/brands/:brandId/resources/:resourceContentType',
    sValidator(
      'param',
      type({ accountId: 'string', brandId: 'string', resourceContentType: 'string' }),
    ),
    sValidator('query', type({ 'langcode?': 'string', 'return_master?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/brands/:brandId/resources/:resourceContentType',
    sValidator(
      'param',
      type({ accountId: 'string', brandId: 'string', resourceContentType: 'string' }),
    ),
    sValidator('form', type({ 'file.xml': type('File').describe('Brand resource XML file.') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/bulk_send_batch',
    sValidator('param', type({ accountId: 'string' })),
    sValidator(
      'query',
      type({
        'batch_ids?': 'string',
        'count?': 'string',
        'from_date?': 'string',
        'search_text?': 'string',
        'start_position?': 'string',
        'status?': 'string',
        'to_date?': 'string',
        'user_id?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/bulk_send_batch/:bulkSendBatchId',
    sValidator('param', type({ accountId: 'string', bulkSendBatchId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/bulk_send_batch/:bulkSendBatchId',
    sValidator('param', type({ accountId: 'string', bulkSendBatchId: 'string' })),
    sValidator('json', BulkSendBatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/bulk_send_batch/:bulkSendBatchId/envelopes',
    sValidator('param', type({ accountId: 'string', bulkSendBatchId: 'string' })),
    sValidator(
      'query',
      type({
        'count?': 'string',
        'include?': 'string',
        'order?': 'string',
        'order_by?': 'string',
        'search_text?': 'string',
        'start_position?': 'string',
        'status?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/bulk_send_batch/:bulkSendBatchId/:bulkAction',
    sValidator(
      'param',
      type({ accountId: 'string', bulkAction: 'string', bulkSendBatchId: 'string' }),
    ),
    sValidator('json', BulkSendBatchActionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/bulk_send_lists',
    sValidator('param', type({ accountId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/bulk_send_lists',
    sValidator('param', type({ accountId: 'string' })),
    sValidator('json', BulkSendingListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/bulk_send_lists/:bulkSendListId',
    sValidator('param', type({ accountId: 'string', bulkSendListId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/bulk_send_lists/:bulkSendListId',
    sValidator('param', type({ accountId: 'string', bulkSendListId: 'string' })),
    sValidator('json', BulkSendingListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/bulk_send_lists/:bulkSendListId',
    sValidator('param', type({ accountId: 'string', bulkSendListId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/bulk_send_lists/:bulkSendListId/send',
    sValidator('param', type({ accountId: 'string', bulkSendListId: 'string' })),
    sValidator('json', BulkSendRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/bulk_send_lists/:bulkSendListId/test',
    sValidator('param', type({ accountId: 'string', bulkSendListId: 'string' })),
    sValidator('json', BulkSendRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/captive_recipients/:recipientPart',
    sValidator('param', type({ accountId: 'string', recipientPart: 'string' })),
    sValidator('json', CaptiveRecipientInformationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/chunked_uploads',
    sValidator('param', type({ accountId: 'string' })),
    sValidator('json', ChunkedUploadRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/chunked_uploads/:chunkedUploadId',
    sValidator('param', type({ accountId: 'string', chunkedUploadId: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/chunked_uploads/:chunkedUploadId',
    sValidator('param', type({ accountId: 'string', chunkedUploadId: 'string' })),
    sValidator('query', type({ 'action?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/chunked_uploads/:chunkedUploadId',
    sValidator('param', type({ accountId: 'string', chunkedUploadId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/chunked_uploads/:chunkedUploadId/:chunkedUploadPartSeq',
    sValidator(
      'param',
      type({ accountId: 'string', chunkedUploadId: 'string', chunkedUploadPartSeq: 'string' }),
    ),
    sValidator('json', ChunkedUploadRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/connect',
    sValidator('param', type({ accountId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/connect',
    sValidator('param', type({ accountId: 'string' })),
    sValidator('json', ConnectCustomConfigurationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/connect',
    sValidator('param', type({ accountId: 'string' })),
    sValidator('json', ConnectCustomConfigurationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/connect/envelopes/publish/historical',
    sValidator('param', type({ accountId: 'string' })),
    sValidator('json', ConnectHistoricalEnvelopeRepublishSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/connect/envelopes/retry_queue',
    sValidator('param', type({ accountId: 'string' })),
    sValidator('json', ConnectFailureFilterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/connect/envelopes/:envelopeId/retry_queue',
    sValidator('param', type({ accountId: 'string', envelopeId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/connect/failures',
    sValidator('param', type({ accountId: 'string' })),
    sValidator('query', type({ 'from_date?': 'string', 'to_date?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/connect/failures/:failureId',
    sValidator('param', type({ accountId: 'string', failureId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/connect/logs',
    sValidator('param', type({ accountId: 'string' })),
    sValidator('query', type({ 'from_date?': 'string', 'to_date?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/connect/logs',
    sValidator('param', type({ accountId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/connect/logs/:logId',
    sValidator('param', type({ accountId: 'string', logId: 'string' })),
    sValidator('query', type({ 'additional_info?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/connect/logs/:logId',
    sValidator('param', type({ accountId: 'string', logId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/connect/oauth',
    sValidator('param', type({ accountId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/connect/oauth',
    sValidator('param', type({ accountId: 'string' })),
    sValidator('json', ConnectOAuthConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/connect/oauth',
    sValidator('param', type({ accountId: 'string' })),
    sValidator('json', ConnectOAuthConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/connect/oauth',
    sValidator('param', type({ accountId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/connect/:connectId',
    sValidator('param', type({ accountId: 'string', connectId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/connect/:connectId',
    sValidator('param', type({ accountId: 'string', connectId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/connect/:connectId/all/users',
    sValidator('param', type({ accountId: 'string', connectId: 'string' })),
    sValidator(
      'query',
      type({
        'count?': 'string',
        'domain_users_only?': 'string',
        'email_substring?': 'string',
        'start_position?': 'string',
        'status?': 'string',
        'user_name_substring?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/connect/:connectId/users',
    sValidator('param', type({ accountId: 'string', connectId: 'string' })),
    sValidator(
      'query',
      type({
        'count?': 'string',
        'email_substring?': 'string',
        'list_included_users?': 'string',
        'start_position?': 'string',
        'status?': 'string',
        'user_name_substring?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/consumer_disclosure',
    sValidator('param', type({ accountId: 'string' })),
    sValidator('query', type({ 'langCode?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/consumer_disclosure/:langCode',
    sValidator('param', type({ accountId: 'string', langCode: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/consumer_disclosure/:langCode',
    sValidator('param', type({ accountId: 'string', langCode: 'string' })),
    sValidator('query', type({ 'include_metadata?': 'string' })),
    sValidator('json', ConsumerDisclosureSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/contacts',
    sValidator('param', type({ accountId: 'string' })),
    sValidator('json', ContactModRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/contacts',
    sValidator('param', type({ accountId: 'string' })),
    sValidator('json', ContactModRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/contacts',
    sValidator('param', type({ accountId: 'string' })),
    sValidator('json', ContactModRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/contacts/:contactId',
    sValidator('param', type({ accountId: 'string', contactId: 'string' })),
    sValidator('query', type({ 'cloud_provider?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/contacts/:contactId',
    sValidator('param', type({ accountId: 'string', contactId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/custom_fields',
    sValidator('param', type({ accountId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/custom_fields',
    sValidator('param', type({ accountId: 'string' })),
    sValidator('query', type({ 'apply_to_templates?': 'string' })),
    sValidator('json', CustomFieldSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/custom_fields/:customFieldId',
    sValidator('param', type({ accountId: 'string', customFieldId: 'string' })),
    sValidator('query', type({ 'apply_to_templates?': 'string' })),
    sValidator('json', CustomFieldSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/custom_fields/:customFieldId',
    sValidator('param', type({ accountId: 'string', customFieldId: 'string' })),
    sValidator('query', type({ 'apply_to_templates?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes',
    sValidator('param', type({ accountId: 'string' })),
    sValidator(
      'query',
      type({
        'ac_status?': 'string',
        'block?': 'string',
        'cdse_mode?': 'string',
        'continuation_token?': 'string',
        'count?': 'string',
        'custom_field?': 'string',
        'email?': 'string',
        'envelope_ids?': 'string',
        'exclude?': 'string',
        'folder_ids?': 'string',
        'folder_types?': 'string',
        'from_date?': 'string',
        'from_to_status?': 'string',
        'include?': 'string',
        'include_purge_information?': 'string',
        'intersecting_folder_ids?': 'string',
        'last_queried_date?': 'string',
        'order?': 'string',
        'order_by?': 'string',
        'powerformids?': 'string',
        'query_budget?': 'string',
        'requester_date_format?': 'string',
        'search_text?': 'string',
        'start_position?': 'string',
        'status?': 'string',
        'to_date?': 'string',
        'transaction_ids?': 'string',
        'user_filter?': 'string',
        'user_id?': 'string',
        'user_name?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes',
    sValidator('param', type({ accountId: 'string' })),
    sValidator(
      'query',
      type({
        'cdse_mode?': 'string',
        'change_routing_order?': 'string',
        'completed_documents_only?': 'string',
        'merge_roles_on_draft?': 'string',
      }),
    ),
    sValidator('json', EnvelopeDefinitionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/status',
    sValidator('param', type({ accountId: 'string' })),
    sValidator(
      'query',
      type({
        'ac_status?': 'string',
        'block?': 'string',
        'count?': 'string',
        'email?': 'string',
        'envelope_ids?': 'string',
        'from_date?': 'string',
        'from_to_status?': 'string',
        'start_position?': 'string',
        'status?': 'string',
        'to_date?': 'string',
        'transaction_ids?': 'string',
        'user_name?': 'string',
      }),
    ),
    sValidator('json', EnvelopeIdsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/transfer_rules',
    sValidator('param', type({ accountId: 'string' })),
    sValidator('query', type({ 'count?': 'string', 'start_position?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/transfer_rules',
    sValidator('param', type({ accountId: 'string' })),
    sValidator('json', EnvelopeTransferRuleInformationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/transfer_rules',
    sValidator('param', type({ accountId: 'string' })),
    sValidator('json', EnvelopeTransferRuleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/transfer_rules/:envelopeTransferRuleId',
    sValidator('param', type({ accountId: 'string', envelopeTransferRuleId: 'string' })),
    sValidator('json', EnvelopeTransferRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/transfer_rules/:envelopeTransferRuleId',
    sValidator('param', type({ accountId: 'string', envelopeTransferRuleId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId',
    sValidator('param', type({ accountId: 'string', envelopeId: 'string' })),
    sValidator('query', type({ 'advanced_update?': 'string', 'include?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId',
    sValidator('param', type({ accountId: 'string', envelopeId: 'string' })),
    sValidator('query', type({ 'advanced_update?': 'string', 'resend_envelope?': 'string' })),
    sValidator('json', EnvelopeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/attachments',
    sValidator('param', type({ accountId: 'string', envelopeId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/attachments',
    sValidator('param', type({ accountId: 'string', envelopeId: 'string' })),
    sValidator('json', EnvelopeAttachmentsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/attachments',
    sValidator('param', type({ accountId: 'string', envelopeId: 'string' })),
    sValidator('json', EnvelopeAttachmentsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/attachments/:attachmentId',
    sValidator(
      'param',
      type({ accountId: 'string', attachmentId: 'string', envelopeId: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/attachments/:attachmentId',
    sValidator(
      'param',
      type({ accountId: 'string', attachmentId: 'string', envelopeId: 'string' }),
    ),
    sValidator('json', AttachmentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/audit_events',
    sValidator('param', type({ accountId: 'string', envelopeId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/comments/transcript',
    sValidator('param', type({ accountId: 'string', envelopeId: 'string' })),
    sValidator('query', type({ 'encoding?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/custom_fields',
    sValidator('param', type({ accountId: 'string', envelopeId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/custom_fields',
    sValidator('param', type({ accountId: 'string', envelopeId: 'string' })),
    sValidator('json', EnvelopeCustomFieldsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/custom_fields',
    sValidator('param', type({ accountId: 'string', envelopeId: 'string' })),
    sValidator('json', EnvelopeCustomFieldsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/custom_fields',
    sValidator('param', type({ accountId: 'string', envelopeId: 'string' })),
    sValidator('json', EnvelopeCustomFieldsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents',
    sValidator('param', type({ accountId: 'string', envelopeId: 'string' })),
    sValidator(
      'query',
      type({
        'documents_by_userid?': 'string',
        'include_docgen_formfields?': 'string',
        'include_metadata?': 'string',
        'include_tabs?': 'string',
        'recipient_id?': 'string',
        'shared_user_id?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents',
    sValidator('param', type({ accountId: 'string', envelopeId: 'string' })),
    sValidator('json', EnvelopeDefinitionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents',
    sValidator('param', type({ accountId: 'string', envelopeId: 'string' })),
    sValidator('json', EnvelopeDefinitionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId',
    sValidator('param', type({ accountId: 'string', documentId: 'string', envelopeId: 'string' })),
    sValidator(
      'query',
      type({
        'certificate?': 'string',
        'documents_by_userid?': 'string',
        'encoding?': 'string',
        'encrypt?': 'string',
        'language?': 'string',
        'recipient_id?': 'string',
        'shared_user_id?': 'string',
        'show_changes?': 'string',
        'watermark?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId',
    sValidator('param', type({ accountId: 'string', documentId: 'string', envelopeId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/fields',
    sValidator('param', type({ accountId: 'string', documentId: 'string', envelopeId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/fields',
    sValidator('param', type({ accountId: 'string', documentId: 'string', envelopeId: 'string' })),
    sValidator('json', EnvelopeDocumentFieldsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/fields',
    sValidator('param', type({ accountId: 'string', documentId: 'string', envelopeId: 'string' })),
    sValidator('json', EnvelopeDocumentFieldsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/fields',
    sValidator('param', type({ accountId: 'string', documentId: 'string', envelopeId: 'string' })),
    sValidator('json', EnvelopeDocumentFieldsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/html_definitions',
    sValidator('param', type({ accountId: 'string', documentId: 'string', envelopeId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/pages',
    sValidator('param', type({ accountId: 'string', documentId: 'string', envelopeId: 'string' })),
    sValidator(
      'query',
      type({
        'count?': 'string',
        'dpi?': 'string',
        'max_height?': 'string',
        'max_width?': 'string',
        'nocache?': 'string',
        'show_changes?': 'string',
        'start_position?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/pages/:pageNumber',
    sValidator(
      'param',
      type({
        accountId: 'string',
        documentId: 'string',
        envelopeId: 'string',
        pageNumber: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/pages/:pageNumber/page_image',
    sValidator(
      'param',
      type({
        accountId: 'string',
        documentId: 'string',
        envelopeId: 'string',
        pageNumber: 'string',
      }),
    ),
    sValidator(
      'query',
      type({
        'dpi?': 'string',
        'max_height?': 'string',
        'max_width?': 'string',
        'show_changes?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/pages/:pageNumber/page_image',
    sValidator(
      'param',
      type({
        accountId: 'string',
        documentId: 'string',
        envelopeId: 'string',
        pageNumber: 'string',
      }),
    ),
    sValidator('json', PageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/pages/:pageNumber/tabs',
    sValidator(
      'param',
      type({
        accountId: 'string',
        documentId: 'string',
        envelopeId: 'string',
        pageNumber: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/responsive_html_preview',
    sValidator('param', type({ accountId: 'string', documentId: 'string', envelopeId: 'string' })),
    sValidator('json', DocumentHtmlDefinitionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/tabs',
    sValidator('param', type({ accountId: 'string', documentId: 'string', envelopeId: 'string' })),
    sValidator('query', type({ 'include_metadata?': 'string', 'page_numbers?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/tabs',
    sValidator('param', type({ accountId: 'string', documentId: 'string', envelopeId: 'string' })),
    sValidator('json', TabsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/tabs',
    sValidator('param', type({ accountId: 'string', documentId: 'string', envelopeId: 'string' })),
    sValidator('json', TabsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/tabs',
    sValidator('param', type({ accountId: 'string', documentId: 'string', envelopeId: 'string' })),
    sValidator('json', TabsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/templates',
    sValidator('param', type({ accountId: 'string', documentId: 'string', envelopeId: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/templates',
    sValidator('param', type({ accountId: 'string', documentId: 'string', envelopeId: 'string' })),
    sValidator('query', type({ 'preserve_template_recipient?': 'string' })),
    sValidator('json', DocumentTemplateListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/templates/:templateId',
    sValidator(
      'param',
      type({
        accountId: 'string',
        documentId: 'string',
        envelopeId: 'string',
        templateId: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/email_settings',
    sValidator('param', type({ accountId: 'string', envelopeId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/email_settings',
    sValidator('param', type({ accountId: 'string', envelopeId: 'string' })),
    sValidator('json', EmailSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/email_settings',
    sValidator('param', type({ accountId: 'string', envelopeId: 'string' })),
    sValidator('json', EmailSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/email_settings',
    sValidator('param', type({ accountId: 'string', envelopeId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/form_data',
    sValidator('param', type({ accountId: 'string', envelopeId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/html_definitions',
    sValidator('param', type({ accountId: 'string', envelopeId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/lock',
    sValidator('param', type({ accountId: 'string', envelopeId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/lock',
    sValidator('param', type({ accountId: 'string', envelopeId: 'string' })),
    sValidator('json', LockRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/lock',
    sValidator('param', type({ accountId: 'string', envelopeId: 'string' })),
    sValidator('json', LockRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/lock',
    sValidator('param', type({ accountId: 'string', envelopeId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/notification',
    sValidator('param', type({ accountId: 'string', envelopeId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/notification',
    sValidator('param', type({ accountId: 'string', envelopeId: 'string' })),
    sValidator('json', EnvelopeNotificationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients',
    sValidator('param', type({ accountId: 'string', envelopeId: 'string' })),
    sValidator(
      'query',
      type({
        'include_anchor_tab_locations?': 'string',
        'include_extended?': 'string',
        'include_metadata?': 'string',
        'include_tabs?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients',
    sValidator('param', type({ accountId: 'string', envelopeId: 'string' })),
    sValidator(
      'query',
      type({
        'combine_same_order_recipients?': 'string',
        'offline_signing?': 'string',
        'resend_envelope?': 'string',
      }),
    ),
    sValidator('json', EnvelopeRecipientsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients',
    sValidator('param', type({ accountId: 'string', envelopeId: 'string' })),
    sValidator('query', type({ 'resend_envelope?': 'string' })),
    sValidator('json', EnvelopeRecipientsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients',
    sValidator('param', type({ accountId: 'string', envelopeId: 'string' })),
    sValidator('json', EnvelopeRecipientsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/document_visibility',
    sValidator('param', type({ accountId: 'string', envelopeId: 'string' })),
    sValidator('json', DocumentVisibilityListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/:recipientId',
    sValidator('param', type({ accountId: 'string', envelopeId: 'string', recipientId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/:recipientId/consumer_disclosure',
    sValidator('param', type({ accountId: 'string', envelopeId: 'string', recipientId: 'string' })),
    sValidator('query', type({ 'langCode?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/:recipientId/consumer_disclosure/:langCode',
    sValidator(
      'param',
      type({
        accountId: 'string',
        envelopeId: 'string',
        langCode: 'string',
        recipientId: 'string',
      }),
    ),
    sValidator('query', type({ 'langCode?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/:recipientId/document_visibility',
    sValidator('param', type({ accountId: 'string', envelopeId: 'string', recipientId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/:recipientId/document_visibility',
    sValidator('param', type({ accountId: 'string', envelopeId: 'string', recipientId: 'string' })),
    sValidator('json', DocumentVisibilityListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/:recipientId/identity_proof_token',
    sValidator('param', type({ accountId: 'string', envelopeId: 'string', recipientId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/:recipientId/initials_image',
    sValidator('param', type({ accountId: 'string', envelopeId: 'string', recipientId: 'string' })),
    sValidator('query', type({ 'include_chrome?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/:recipientId/initials_image',
    sValidator('param', type({ accountId: 'string', envelopeId: 'string', recipientId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/:recipientId/signature',
    sValidator('param', type({ accountId: 'string', envelopeId: 'string', recipientId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/:recipientId/signature_image',
    sValidator('param', type({ accountId: 'string', envelopeId: 'string', recipientId: 'string' })),
    sValidator('query', type({ 'include_chrome?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/:recipientId/signature_image',
    sValidator('param', type({ accountId: 'string', envelopeId: 'string', recipientId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/:recipientId/tabs',
    sValidator('param', type({ accountId: 'string', envelopeId: 'string', recipientId: 'string' })),
    sValidator(
      'query',
      type({ 'include_anchor_tab_locations?': 'string', 'include_metadata?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/:recipientId/tabs',
    sValidator('param', type({ accountId: 'string', envelopeId: 'string', recipientId: 'string' })),
    sValidator('json', EnvelopeRecipientTabsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/:recipientId/tabs',
    sValidator('param', type({ accountId: 'string', envelopeId: 'string', recipientId: 'string' })),
    sValidator('json', EnvelopeRecipientTabsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/:recipientId/tabs',
    sValidator('param', type({ accountId: 'string', envelopeId: 'string', recipientId: 'string' })),
    sValidator('json', EnvelopeRecipientTabsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/:recipientId/views/identity_manual_review',
    sValidator('param', type({ accountId: 'string', envelopeId: 'string', recipientId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/responsive_html_preview',
    sValidator('param', type({ accountId: 'string', envelopeId: 'string' })),
    sValidator('json', DocumentHtmlDefinitionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/tabs_blob',
    sValidator('param', type({ accountId: 'string', envelopeId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/tabs_blob',
    sValidator('param', type({ accountId: 'string', envelopeId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/templates',
    sValidator('param', type({ accountId: 'string', envelopeId: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/templates',
    sValidator('param', type({ accountId: 'string', envelopeId: 'string' })),
    sValidator('query', type({ 'preserve_template_recipient?': 'string' })),
    sValidator('json', DocumentTemplateListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/views/correct',
    sValidator('param', type({ accountId: 'string', envelopeId: 'string' })),
    sValidator('json', CorrectViewRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/views/correct',
    sValidator('param', type({ accountId: 'string', envelopeId: 'string' })),
    sValidator('json', CorrectViewRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/views/edit',
    sValidator('param', type({ accountId: 'string', envelopeId: 'string' })),
    sValidator('json', ReturnUrlRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/views/recipient',
    sValidator('param', type({ accountId: 'string', envelopeId: 'string' })),
    sValidator('json', RecipientViewRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/views/recipient_preview',
    sValidator('param', type({ accountId: 'string', envelopeId: 'string' })),
    sValidator('json', RecipientPreviewRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/views/sender',
    sValidator('param', type({ accountId: 'string', envelopeId: 'string' })),
    sValidator('json', ReturnUrlRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/views/shared',
    sValidator('param', type({ accountId: 'string', envelopeId: 'string' })),
    sValidator('json', RecipientViewRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/workflow',
    sValidator('param', type({ accountId: 'string', envelopeId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/workflow',
    sValidator('param', type({ accountId: 'string', envelopeId: 'string' })),
    sValidator('json', WorkflowSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/workflow',
    sValidator('param', type({ accountId: 'string', envelopeId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/workflow/scheduledSending',
    sValidator('param', type({ accountId: 'string', envelopeId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/workflow/scheduledSending',
    sValidator('param', type({ accountId: 'string', envelopeId: 'string' })),
    sValidator('json', ScheduledSendingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/workflow/scheduledSending',
    sValidator('param', type({ accountId: 'string', envelopeId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/workflow/steps',
    sValidator('param', type({ accountId: 'string', envelopeId: 'string' })),
    sValidator('json', WorkflowStepSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/workflow/steps/:workflowStepId',
    sValidator(
      'param',
      type({ accountId: 'string', envelopeId: 'string', workflowStepId: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/workflow/steps/:workflowStepId',
    sValidator(
      'param',
      type({ accountId: 'string', envelopeId: 'string', workflowStepId: 'string' }),
    ),
    sValidator('json', WorkflowStepSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/workflow/steps/:workflowStepId',
    sValidator(
      'param',
      type({ accountId: 'string', envelopeId: 'string', workflowStepId: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/workflow/steps/:workflowStepId/delayedRouting',
    sValidator(
      'param',
      type({ accountId: 'string', envelopeId: 'string', workflowStepId: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/workflow/steps/:workflowStepId/delayedRouting',
    sValidator(
      'param',
      type({ accountId: 'string', envelopeId: 'string', workflowStepId: 'string' }),
    ),
    sValidator('json', DelayedRoutingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/workflow/steps/:workflowStepId/delayedRouting',
    sValidator(
      'param',
      type({ accountId: 'string', envelopeId: 'string', workflowStepId: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/favorite_templates',
    sValidator('param', type({ accountId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/favorite_templates',
    sValidator('param', type({ accountId: 'string' })),
    sValidator('json', FavoriteTemplatesInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/favorite_templates',
    sValidator('param', type({ accountId: 'string' })),
    sValidator('json', FavoriteTemplatesInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/folders',
    sValidator('param', type({ accountId: 'string' })),
    sValidator(
      'query',
      type({
        'count?': 'string',
        'include?': 'string',
        'include_items?': 'string',
        'start_position?': 'string',
        'sub_folder_depth?': 'string',
        'template?': 'string',
        'user_filter?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/folders/:folderId',
    sValidator('param', type({ accountId: 'string', folderId: 'string' })),
    sValidator(
      'query',
      type({
        'from_date?': 'string',
        'include_items?': 'string',
        'owner_email?': 'string',
        'owner_name?': 'string',
        'search_text?': 'string',
        'start_position?': 'string',
        'status?': 'string',
        'to_date?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/folders/:folderId',
    sValidator('param', type({ accountId: 'string', folderId: 'string' })),
    sValidator('json', FoldersRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/groups',
    sValidator('param', type({ accountId: 'string' })),
    sValidator(
      'query',
      type({
        'count?': 'string',
        'group_type?': 'string',
        'include_usercount?': 'string',
        'search_text?': 'string',
        'start_position?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/groups',
    sValidator('param', type({ accountId: 'string' })),
    sValidator('json', GroupInformationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/groups',
    sValidator('param', type({ accountId: 'string' })),
    sValidator('json', GroupInformationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/groups',
    sValidator('param', type({ accountId: 'string' })),
    sValidator('json', GroupInformationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/groups/:groupId/brands',
    sValidator('param', type({ accountId: 'string', groupId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/groups/:groupId/brands',
    sValidator('param', type({ accountId: 'string', groupId: 'string' })),
    sValidator('json', BrandsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/groups/:groupId/brands',
    sValidator('param', type({ accountId: 'string', groupId: 'string' })),
    sValidator('json', BrandsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/groups/:groupId/users',
    sValidator('param', type({ accountId: 'string', groupId: 'string' })),
    sValidator('query', type({ 'count?': 'string', 'start_position?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/groups/:groupId/users',
    sValidator('param', type({ accountId: 'string', groupId: 'string' })),
    sValidator('json', UserInfoListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/groups/:groupId/users',
    sValidator('param', type({ accountId: 'string', groupId: 'string' })),
    sValidator('json', UserInfoListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/identity_verification',
    sValidator('param', type({ accountId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/payment_gateway_accounts',
    sValidator('param', type({ accountId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/permission_profiles',
    sValidator('param', type({ accountId: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/permission_profiles',
    sValidator('param', type({ accountId: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('json', PermissionProfileSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/permission_profiles/:permissionProfileId',
    sValidator('param', type({ accountId: 'string', permissionProfileId: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/permission_profiles/:permissionProfileId',
    sValidator('param', type({ accountId: 'string', permissionProfileId: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('json', PermissionProfileSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/permission_profiles/:permissionProfileId',
    sValidator('param', type({ accountId: 'string', permissionProfileId: 'string' })),
    sValidator('query', type({ 'move_users_to?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/powerforms',
    sValidator('param', type({ accountId: 'string' })),
    sValidator(
      'query',
      type({
        'from_date?': 'string',
        'order?': 'string',
        'order_by?': 'string',
        'search_fields?': 'string',
        'search_text?': 'string',
        'to_date?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/powerforms',
    sValidator('param', type({ accountId: 'string' })),
    sValidator('json', PowerFormSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/powerforms',
    sValidator('param', type({ accountId: 'string' })),
    sValidator('json', PowerFormsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/powerforms/senders',
    sValidator('param', type({ accountId: 'string' })),
    sValidator('query', type({ 'start_position?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/powerforms/:powerFormId',
    sValidator('param', type({ accountId: 'string', powerFormId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/powerforms/:powerFormId',
    sValidator('param', type({ accountId: 'string', powerFormId: 'string' })),
    sValidator('json', PowerFormSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/powerforms/:powerFormId',
    sValidator('param', type({ accountId: 'string', powerFormId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/powerforms/:powerFormId/form_data',
    sValidator('param', type({ accountId: 'string', powerFormId: 'string' })),
    sValidator(
      'query',
      type({ 'data_layout?': 'string', 'from_date?': 'string', 'to_date?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/recipient_names',
    sValidator('param', type({ accountId: 'string' })),
    sValidator('query', type({ 'email?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/seals',
    sValidator('param', type({ accountId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/search_folders/:searchFolderId',
    sValidator('param', type({ accountId: 'string', searchFolderId: 'string' })),
    sValidator(
      'query',
      type({
        'all?': 'string',
        'count?': 'string',
        'from_date?': 'string',
        'include_recipients?': 'string',
        'order?': 'string',
        'order_by?': 'string',
        'start_position?': 'string',
        'to_date?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/settings',
    sValidator('param', type({ accountId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/settings',
    sValidator('param', type({ accountId: 'string' })),
    sValidator('json', AccountSettingsInformationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/settings/bcc_email_archives',
    sValidator('param', type({ accountId: 'string' })),
    sValidator('query', type({ 'count?': 'string', 'start_position?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/settings/bcc_email_archives',
    sValidator('param', type({ accountId: 'string' })),
    sValidator('json', BccEmailArchiveSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/settings/bcc_email_archives/:bccEmailArchiveId',
    sValidator('param', type({ accountId: 'string', bccEmailArchiveId: 'string' })),
    sValidator('query', type({ 'count?': 'string', 'start_position?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/settings/bcc_email_archives/:bccEmailArchiveId',
    sValidator('param', type({ accountId: 'string', bccEmailArchiveId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/settings/enote_configuration',
    sValidator('param', type({ accountId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/settings/enote_configuration',
    sValidator('param', type({ accountId: 'string' })),
    sValidator('json', ENoteConfigurationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/settings/enote_configuration',
    sValidator('param', type({ accountId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/settings/envelope_purge_configuration',
    sValidator('param', type({ accountId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/settings/envelope_purge_configuration',
    sValidator('param', type({ accountId: 'string' })),
    sValidator('json', EnvelopePurgeConfigurationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/settings/notification_defaults',
    sValidator('param', type({ accountId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/settings/notification_defaults',
    sValidator('param', type({ accountId: 'string' })),
    sValidator('json', NotificationDefaultsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/settings/password_rules',
    sValidator('param', type({ accountId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/settings/password_rules',
    sValidator('param', type({ accountId: 'string' })),
    sValidator('json', AccountPasswordRulesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/settings/tabs',
    sValidator('param', type({ accountId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/settings/tabs',
    sValidator('param', type({ accountId: 'string' })),
    sValidator('json', TabAccountSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/shared_access',
    sValidator('param', type({ accountId: 'string' })),
    sValidator(
      'query',
      type({
        'count?': 'string',
        'envelopes_not_shared_user_status?': 'string',
        'folder_ids?': 'string',
        'item_type?': 'string',
        'search_text?': 'string',
        'shared?': 'string',
        'start_position?': 'string',
        'user_ids?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/shared_access',
    sValidator('param', type({ accountId: 'string' })),
    sValidator(
      'query',
      type({
        'item_type?': 'string',
        'preserve_existing_shared_access?': 'string',
        'user_ids?': 'string',
      }),
    ),
    sValidator('json', AccountSharedAccessSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/signatureProviders',
    sValidator('param', type({ accountId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/signatures',
    sValidator('param', type({ accountId: 'string' })),
    sValidator(
      'query',
      type({ 'stamp_format?': 'string', 'stamp_name?': 'string', 'stamp_type?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/signatures',
    sValidator('param', type({ accountId: 'string' })),
    sValidator('json', AccountSignaturesInformationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/signatures',
    sValidator('param', type({ accountId: 'string' })),
    sValidator('query', type({ 'decode_only?': 'string' })),
    sValidator('json', AccountSignaturesInformationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/signatures/:signatureId',
    sValidator('param', type({ accountId: 'string', signatureId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/signatures/:signatureId',
    sValidator('param', type({ accountId: 'string', signatureId: 'string' })),
    sValidator('query', type({ 'close_existing_signature?': 'string' })),
    sValidator('json', AccountSignatureDefinitionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/signatures/:signatureId',
    sValidator('param', type({ accountId: 'string', signatureId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/signatures/:signatureId/:imageType',
    sValidator('param', type({ accountId: 'string', imageType: 'string', signatureId: 'string' })),
    sValidator('query', type({ 'include_chrome?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/signatures/:signatureId/:imageType',
    sValidator('param', type({ accountId: 'string', imageType: 'string', signatureId: 'string' })),
    sValidator('query', type({ 'transparent_png?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/signatures/:signatureId/:imageType',
    sValidator('param', type({ accountId: 'string', imageType: 'string', signatureId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/signing_groups',
    sValidator('param', type({ accountId: 'string' })),
    sValidator('query', type({ 'group_type?': 'string', 'include_users?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/signing_groups',
    sValidator('param', type({ accountId: 'string' })),
    sValidator('json', SigningGroupInformationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/signing_groups',
    sValidator('param', type({ accountId: 'string' })),
    sValidator('json', SigningGroupInformationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/signing_groups',
    sValidator('param', type({ accountId: 'string' })),
    sValidator('json', SigningGroupInformationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/signing_groups/:signingGroupId',
    sValidator('param', type({ accountId: 'string', signingGroupId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/signing_groups/:signingGroupId',
    sValidator('param', type({ accountId: 'string', signingGroupId: 'string' })),
    sValidator('json', SigningGroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/signing_groups/:signingGroupId/users',
    sValidator('param', type({ accountId: 'string', signingGroupId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/signing_groups/:signingGroupId/users',
    sValidator('param', type({ accountId: 'string', signingGroupId: 'string' })),
    sValidator('json', SigningGroupUsersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/signing_groups/:signingGroupId/users',
    sValidator('param', type({ accountId: 'string', signingGroupId: 'string' })),
    sValidator('json', SigningGroupUsersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/supported_languages',
    sValidator('param', type({ accountId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/tab_definitions',
    sValidator('param', type({ accountId: 'string' })),
    sValidator('query', type({ 'custom_tab_only?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/tab_definitions',
    sValidator('param', type({ accountId: 'string' })),
    sValidator('json', TabMetadataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/tab_definitions/:customTabId',
    sValidator('param', type({ accountId: 'string', customTabId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/tab_definitions/:customTabId',
    sValidator('param', type({ accountId: 'string', customTabId: 'string' })),
    sValidator('json', TabMetadataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/tab_definitions/:customTabId',
    sValidator('param', type({ accountId: 'string', customTabId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/templates',
    sValidator('param', type({ accountId: 'string' })),
    sValidator(
      'query',
      type({
        'count?': 'string',
        'created_from_date?': 'string',
        'created_to_date?': 'string',
        'folder_ids?': 'string',
        'folder_types?': 'string',
        'from_date?': 'string',
        'include?': 'string',
        'is_deleted_template_only?': 'string',
        'is_download?': 'string',
        'modified_from_date?': 'string',
        'modified_to_date?': 'string',
        'order?': 'string',
        'order_by?': 'string',
        'search_fields?': 'string',
        'search_text?': 'string',
        'shared_by_me?': 'string',
        'start_position?': 'string',
        'template_ids?': 'string',
        'to_date?': 'string',
        'used_from_date?': 'string',
        'used_to_date?': 'string',
        'user_filter?': 'string',
        'user_id?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/templates',
    sValidator('param', type({ accountId: 'string' })),
    sValidator('json', EnvelopeTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId',
    sValidator('param', type({ accountId: 'string', templateId: 'string' })),
    sValidator('query', type({ 'include?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId',
    sValidator('param', type({ accountId: 'string', templateId: 'string' })),
    sValidator('json', EnvelopeTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/custom_fields',
    sValidator('param', type({ accountId: 'string', templateId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId/custom_fields',
    sValidator('param', type({ accountId: 'string', templateId: 'string' })),
    sValidator('json', TemplateCustomFieldsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/templates/:templateId/custom_fields',
    sValidator('param', type({ accountId: 'string', templateId: 'string' })),
    sValidator('json', TemplateCustomFieldsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/templates/:templateId/custom_fields',
    sValidator('param', type({ accountId: 'string', templateId: 'string' })),
    sValidator('json', TemplateCustomFieldsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/documents',
    sValidator('param', type({ accountId: 'string', templateId: 'string' })),
    sValidator('query', type({ 'include_tabs?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId/documents',
    sValidator('param', type({ accountId: 'string', templateId: 'string' })),
    sValidator('json', EnvelopeDefinitionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/templates/:templateId/documents',
    sValidator('param', type({ accountId: 'string', templateId: 'string' })),
    sValidator('json', EnvelopeDefinitionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId',
    sValidator('param', type({ accountId: 'string', documentId: 'string', templateId: 'string' })),
    sValidator('query', type({ 'encrypt?': 'string', 'show_changes?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId',
    sValidator('param', type({ accountId: 'string', documentId: 'string', templateId: 'string' })),
    sValidator('query', type({ 'is_envelope_definition?': 'string' })),
    sValidator('json', EnvelopeDefinitionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId/fields',
    sValidator('param', type({ accountId: 'string', documentId: 'string', templateId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId/fields',
    sValidator('param', type({ accountId: 'string', documentId: 'string', templateId: 'string' })),
    sValidator('json', DocumentFieldsInformationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId/fields',
    sValidator('param', type({ accountId: 'string', documentId: 'string', templateId: 'string' })),
    sValidator('json', DocumentFieldsInformationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId/fields',
    sValidator('param', type({ accountId: 'string', documentId: 'string', templateId: 'string' })),
    sValidator('json', DocumentFieldsInformationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId/html_definitions',
    sValidator('param', type({ accountId: 'string', documentId: 'string', templateId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId/pages',
    sValidator('param', type({ accountId: 'string', documentId: 'string', templateId: 'string' })),
    sValidator(
      'query',
      type({
        'count?': 'string',
        'dpi?': 'string',
        'max_height?': 'string',
        'max_width?': 'string',
        'nocache?': 'string',
        'show_changes?': 'string',
        'start_position?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId/pages/:pageNumber',
    sValidator(
      'param',
      type({
        accountId: 'string',
        documentId: 'string',
        pageNumber: 'string',
        templateId: 'string',
      }),
    ),
    sValidator('json', PageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId/pages/:pageNumber/page_image',
    sValidator(
      'param',
      type({
        accountId: 'string',
        documentId: 'string',
        pageNumber: 'string',
        templateId: 'string',
      }),
    ),
    sValidator(
      'query',
      type({
        'dpi?': 'string',
        'max_height?': 'string',
        'max_width?': 'string',
        'show_changes?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId/pages/:pageNumber/page_image',
    sValidator(
      'param',
      type({
        accountId: 'string',
        documentId: 'string',
        pageNumber: 'string',
        templateId: 'string',
      }),
    ),
    sValidator('json', PageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId/pages/:pageNumber/tabs',
    sValidator(
      'param',
      type({
        accountId: 'string',
        documentId: 'string',
        pageNumber: 'string',
        templateId: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId/responsive_html_preview',
    sValidator('param', type({ accountId: 'string', documentId: 'string', templateId: 'string' })),
    sValidator('json', DocumentHtmlDefinitionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId/tabs',
    sValidator('param', type({ accountId: 'string', documentId: 'string', templateId: 'string' })),
    sValidator('query', type({ 'page_numbers?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId/tabs',
    sValidator('param', type({ accountId: 'string', documentId: 'string', templateId: 'string' })),
    sValidator('json', TemplateTabsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId/tabs',
    sValidator('param', type({ accountId: 'string', documentId: 'string', templateId: 'string' })),
    sValidator('json', TemplateTabsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId/tabs',
    sValidator('param', type({ accountId: 'string', documentId: 'string', templateId: 'string' })),
    sValidator('json', TemplateTabsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/html_definitions',
    sValidator('param', type({ accountId: 'string', templateId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/lock',
    sValidator('param', type({ accountId: 'string', templateId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId/lock',
    sValidator('param', type({ accountId: 'string', templateId: 'string' })),
    sValidator('json', LockRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/templates/:templateId/lock',
    sValidator('param', type({ accountId: 'string', templateId: 'string' })),
    sValidator('json', LockRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/templates/:templateId/lock',
    sValidator('param', type({ accountId: 'string', templateId: 'string' })),
    sValidator('json', LockRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/notification',
    sValidator('param', type({ accountId: 'string', templateId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId/notification',
    sValidator('param', type({ accountId: 'string', templateId: 'string' })),
    sValidator('json', TemplateNotificationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/recipients',
    sValidator('param', type({ accountId: 'string', templateId: 'string' })),
    sValidator(
      'query',
      type({
        'include_anchor_tab_locations?': 'string',
        'include_extended?': 'string',
        'include_tabs?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId/recipients',
    sValidator('param', type({ accountId: 'string', templateId: 'string' })),
    sValidator('query', type({ 'resend_envelope?': 'string' })),
    sValidator('json', TemplateRecipientsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/templates/:templateId/recipients',
    sValidator('param', type({ accountId: 'string', templateId: 'string' })),
    sValidator('query', type({ 'resend_envelope?': 'string' })),
    sValidator('json', TemplateRecipientsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/templates/:templateId/recipients',
    sValidator('param', type({ accountId: 'string', templateId: 'string' })),
    sValidator('json', TemplateRecipientsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId/recipients/document_visibility',
    sValidator('param', type({ accountId: 'string', templateId: 'string' })),
    sValidator('json', TemplateDocumentVisibilityListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/templates/:templateId/recipients/:recipientId',
    sValidator('param', type({ accountId: 'string', recipientId: 'string', templateId: 'string' })),
    sValidator('json', TemplateRecipientsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/templates/:templateId/recipients/:recipientId/bulk_recipients',
    sValidator('param', type({ accountId: 'string', recipientId: 'string', templateId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/recipients/:recipientId/document_visibility',
    sValidator('param', type({ accountId: 'string', recipientId: 'string', templateId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId/recipients/:recipientId/document_visibility',
    sValidator('param', type({ accountId: 'string', recipientId: 'string', templateId: 'string' })),
    sValidator('json', TemplateDocumentVisibilityListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/recipients/:recipientId/tabs',
    sValidator('param', type({ accountId: 'string', recipientId: 'string', templateId: 'string' })),
    sValidator(
      'query',
      type({ 'include_anchor_tab_locations?': 'string', 'include_metadata?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId/recipients/:recipientId/tabs',
    sValidator('param', type({ accountId: 'string', recipientId: 'string', templateId: 'string' })),
    sValidator('json', TemplateTabsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/templates/:templateId/recipients/:recipientId/tabs',
    sValidator('param', type({ accountId: 'string', recipientId: 'string', templateId: 'string' })),
    sValidator('json', TemplateTabsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/templates/:templateId/recipients/:recipientId/tabs',
    sValidator('param', type({ accountId: 'string', recipientId: 'string', templateId: 'string' })),
    sValidator('json', TemplateTabsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/templates/:templateId/responsive_html_preview',
    sValidator('param', type({ accountId: 'string', templateId: 'string' })),
    sValidator('json', DocumentHtmlDefinitionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/templates/:templateId/views/edit',
    sValidator('param', type({ accountId: 'string', templateId: 'string' })),
    sValidator('json', ReturnUrlRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/templates/:templateId/views/recipient_preview',
    sValidator('param', type({ accountId: 'string', templateId: 'string' })),
    sValidator('json', RecipientPreviewRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/workflow',
    sValidator('param', type({ accountId: 'string', templateId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId/workflow',
    sValidator('param', type({ accountId: 'string', templateId: 'string' })),
    sValidator('json', WorkflowSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/templates/:templateId/workflow',
    sValidator('param', type({ accountId: 'string', templateId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/workflow/scheduledSending',
    sValidator('param', type({ accountId: 'string', templateId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId/workflow/scheduledSending',
    sValidator('param', type({ accountId: 'string', templateId: 'string' })),
    sValidator('json', ScheduledSendingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/templates/:templateId/workflow/scheduledSending',
    sValidator('param', type({ accountId: 'string', templateId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/templates/:templateId/workflow/steps',
    sValidator('param', type({ accountId: 'string', templateId: 'string' })),
    sValidator('json', WorkflowStepSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/workflow/steps/:workflowStepId',
    sValidator(
      'param',
      type({ accountId: 'string', templateId: 'string', workflowStepId: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId/workflow/steps/:workflowStepId',
    sValidator(
      'param',
      type({ accountId: 'string', templateId: 'string', workflowStepId: 'string' }),
    ),
    sValidator('json', WorkflowStepSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/templates/:templateId/workflow/steps/:workflowStepId',
    sValidator(
      'param',
      type({ accountId: 'string', templateId: 'string', workflowStepId: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/workflow/steps/:workflowStepId/delayedRouting',
    sValidator(
      'param',
      type({ accountId: 'string', templateId: 'string', workflowStepId: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId/workflow/steps/:workflowStepId/delayedRouting',
    sValidator(
      'param',
      type({ accountId: 'string', templateId: 'string', workflowStepId: 'string' }),
    ),
    sValidator('json', DelayedRoutingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/templates/:templateId/workflow/steps/:workflowStepId/delayedRouting',
    sValidator(
      'param',
      type({ accountId: 'string', templateId: 'string', workflowStepId: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId/:templatePart',
    sValidator(
      'param',
      type({ accountId: 'string', templateId: 'string', templatePart: 'string' }),
    ),
    sValidator('json', GroupInformationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/templates/:templateId/:templatePart',
    sValidator(
      'param',
      type({ accountId: 'string', templateId: 'string', templatePart: 'string' }),
    ),
    sValidator('json', GroupInformationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/unsupported_file_types',
    sValidator('param', type({ accountId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/users',
    sValidator('param', type({ accountId: 'string' })),
    sValidator(
      'query',
      type({
        'additional_info?': 'string',
        'alternate_admins_only?': 'string',
        'count?': 'string',
        'domain_users_only?': 'string',
        'email?': 'string',
        'email_substring?': 'string',
        'group_id?': 'string',
        'include_usersettings_for_csv?': 'string',
        'login_status?': 'string',
        'not_group_id?': 'string',
        'start_position?': 'string',
        'status?': 'string',
        'user_name_substring?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/users',
    sValidator('param', type({ accountId: 'string' })),
    sValidator('query', type({ 'allow_all_languages?': 'string' })),
    sValidator('json', UserInformationListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/users',
    sValidator('param', type({ accountId: 'string' })),
    sValidator('json', NewUsersDefinitionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/users',
    sValidator('param', type({ accountId: 'string' })),
    sValidator('query', type({ 'delete?': 'string' })),
    sValidator('json', UserInfoListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/users/:userId',
    sValidator('param', type({ accountId: 'string', userId: 'string' })),
    sValidator('query', type({ 'additional_info?': 'string', 'email?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/users/:userId',
    sValidator('param', type({ accountId: 'string', userId: 'string' })),
    sValidator('query', type({ 'allow_all_languages?': 'string' })),
    sValidator('json', UserInformationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/users/:userId/cloud_storage',
    sValidator('param', type({ accountId: 'string', userId: 'string' })),
    sValidator('query', type({ 'redirectUrl?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/users/:userId/cloud_storage',
    sValidator('param', type({ accountId: 'string', userId: 'string' })),
    sValidator('json', CloudStorageProvidersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/users/:userId/cloud_storage',
    sValidator('param', type({ accountId: 'string', userId: 'string' })),
    sValidator('json', CloudStorageProvidersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/users/:userId/cloud_storage/:serviceId',
    sValidator('param', type({ accountId: 'string', serviceId: 'string', userId: 'string' })),
    sValidator('query', type({ 'redirectUrl?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/users/:userId/cloud_storage/:serviceId',
    sValidator('param', type({ accountId: 'string', serviceId: 'string', userId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/users/:userId/cloud_storage/:serviceId/folders',
    sValidator('param', type({ accountId: 'string', serviceId: 'string', userId: 'string' })),
    sValidator(
      'query',
      type({
        'cloud_storage_folder_path?': 'string',
        'count?': 'string',
        'order?': 'string',
        'order_by?': 'string',
        'search_text?': 'string',
        'start_position?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/users/:userId/cloud_storage/:serviceId/folders/:folderId',
    sValidator(
      'param',
      type({ accountId: 'string', folderId: 'string', serviceId: 'string', userId: 'string' }),
    ),
    sValidator(
      'query',
      type({
        'cloud_storage_folder_path?': 'string',
        'cloud_storage_folderid_plain?': 'string',
        'count?': 'string',
        'order?': 'string',
        'order_by?': 'string',
        'search_text?': 'string',
        'start_position?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/users/:userId/custom_settings',
    sValidator('param', type({ accountId: 'string', userId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/users/:userId/custom_settings',
    sValidator('param', type({ accountId: 'string', userId: 'string' })),
    sValidator('json', CustomSettingsInformationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/users/:userId/custom_settings',
    sValidator('param', type({ accountId: 'string', userId: 'string' })),
    sValidator('json', CustomSettingsInformationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/users/:userId/profile',
    sValidator('param', type({ accountId: 'string', userId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/users/:userId/profile',
    sValidator('param', type({ accountId: 'string', userId: 'string' })),
    sValidator('json', UserProfileSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/users/:userId/profile/image',
    sValidator('param', type({ accountId: 'string', userId: 'string' })),
    sValidator('query', type({ 'encoding?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/users/:userId/profile/image',
    sValidator('param', type({ accountId: 'string', userId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/users/:userId/profile/image',
    sValidator('param', type({ accountId: 'string', userId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/users/:userId/settings',
    sValidator('param', type({ accountId: 'string', userId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/users/:userId/settings',
    sValidator('param', type({ accountId: 'string', userId: 'string' })),
    sValidator('query', type({ 'allow_all_languages?': 'string' })),
    sValidator('json', UserSettingsInformationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/users/:userId/signatures',
    sValidator('param', type({ accountId: 'string', userId: 'string' })),
    sValidator('query', type({ 'stamp_type?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/users/:userId/signatures',
    sValidator('param', type({ accountId: 'string', userId: 'string' })),
    sValidator('json', UserSignaturesInformationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/users/:userId/signatures',
    sValidator('param', type({ accountId: 'string', userId: 'string' })),
    sValidator('json', UserSignaturesInformationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/users/:userId/signatures/:signatureId',
    sValidator('param', type({ accountId: 'string', signatureId: 'string', userId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/users/:userId/signatures/:signatureId',
    sValidator('param', type({ accountId: 'string', signatureId: 'string', userId: 'string' })),
    sValidator('query', type({ 'close_existing_signature?': 'string' })),
    sValidator('json', UserSignatureDefinitionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/users/:userId/signatures/:signatureId',
    sValidator('param', type({ accountId: 'string', signatureId: 'string', userId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/users/:userId/signatures/:signatureId/:imageType',
    sValidator(
      'param',
      type({ accountId: 'string', imageType: 'string', signatureId: 'string', userId: 'string' }),
    ),
    sValidator('query', type({ 'include_chrome?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/users/:userId/signatures/:signatureId/:imageType',
    sValidator(
      'param',
      type({ accountId: 'string', imageType: 'string', signatureId: 'string', userId: 'string' }),
    ),
    sValidator('query', type({ 'transparent_png?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/users/:userId/signatures/:signatureId/:imageType',
    sValidator(
      'param',
      type({ accountId: 'string', imageType: 'string', signatureId: 'string', userId: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/views/console',
    sValidator('param', type({ accountId: 'string' })),
    sValidator('json', ConsoleViewRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/watermark',
    sValidator('param', type({ accountId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/watermark',
    sValidator('param', type({ accountId: 'string' })),
    sValidator('json', WatermarkSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/watermark/preview',
    sValidator('param', type({ accountId: 'string' })),
    sValidator('json', WatermarkSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/workspaces',
    sValidator('param', type({ accountId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/workspaces',
    sValidator('param', type({ accountId: 'string' })),
    sValidator('json', WorkspaceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/workspaces/:workspaceId',
    sValidator('param', type({ accountId: 'string', workspaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/workspaces/:workspaceId',
    sValidator('param', type({ accountId: 'string', workspaceId: 'string' })),
    sValidator('json', WorkspaceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/workspaces/:workspaceId',
    sValidator('param', type({ accountId: 'string', workspaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/workspaces/:workspaceId/folders/:folderId',
    sValidator('param', type({ accountId: 'string', folderId: 'string', workspaceId: 'string' })),
    sValidator(
      'query',
      type({
        'count?': 'string',
        'include_files?': 'string',
        'include_sub_folders?': 'string',
        'include_thumbnails?': 'string',
        'include_user_detail?': 'string',
        'start_position?': 'string',
        'workspace_user_id?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/workspaces/:workspaceId/folders/:folderId',
    sValidator('param', type({ accountId: 'string', folderId: 'string', workspaceId: 'string' })),
    sValidator('json', WorkspaceItemListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/workspaces/:workspaceId/folders/:folderId/files',
    sValidator('param', type({ accountId: 'string', folderId: 'string', workspaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/workspaces/:workspaceId/folders/:folderId/files/:fileId',
    sValidator(
      'param',
      type({ accountId: 'string', fileId: 'string', folderId: 'string', workspaceId: 'string' }),
    ),
    sValidator('query', type({ 'is_download?': 'string', 'pdf_version?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/workspaces/:workspaceId/folders/:folderId/files/:fileId',
    sValidator(
      'param',
      type({ accountId: 'string', fileId: 'string', folderId: 'string', workspaceId: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/workspaces/:workspaceId/folders/:folderId/files/:fileId/pages',
    sValidator(
      'param',
      type({ accountId: 'string', fileId: 'string', folderId: 'string', workspaceId: 'string' }),
    ),
    sValidator(
      'query',
      type({
        'count?': 'string',
        'dpi?': 'string',
        'max_height?': 'string',
        'max_width?': 'string',
        'start_position?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2.1/billing_plans', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2.1/billing_plans/:billingPlanId',
    sValidator('param', type({ billingPlanId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/current_user/notary',
    sValidator('query', type({ 'include_jurisdictions?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/v2.1/current_user/notary', sValidator('json', NotarySchema), (c) => { throw new Error('Not implemented') })
  .post('/v2.1/current_user/notary', sValidator('json', NotarySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2.1/current_user/notary/journals',
    sValidator(
      'query',
      type({ 'count?': 'string', 'search_text?': 'string', 'start_position?': 'string' }),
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
    sValidator('param', type({ jurisdictionId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/current_user/notary/jurisdictions/:jurisdictionId',
    sValidator('param', type({ jurisdictionId: 'string' })),
    sValidator('json', NotaryJurisdictionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/current_user/notary/jurisdictions/:jurisdictionId',
    sValidator('param', type({ jurisdictionId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2.1/current_user/password_rules', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2.1/diagnostics/request_logs',
    sValidator('query', type({ 'encoding?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v2.1/diagnostics/request_logs', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2.1/diagnostics/request_logs/:requestLogId',
    sValidator('param', type({ requestLogId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2.1/diagnostics/settings', (c) => { throw new Error('Not implemented') })
  .put(
    '/v2.1/diagnostics/settings',
    sValidator('json', DiagnosticsSettingsInformationSchema),
    (c) => { throw new Error('Not implemented') },
  )
