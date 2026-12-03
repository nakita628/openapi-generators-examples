import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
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
  .post('/v2.1/accounts', tbValidator('json', NewAccountDefinitionSchema), (c) => { throw new Error('Not implemented') })
  .get('/v2.1/accounts/provisioning', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2.1/accounts/:accountId',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    tbValidator('query', Type.Object({ include_account_settings: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/billing_charges',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    tbValidator('query', Type.Object({ include_charges: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/billing_invoices',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        from_date: Type.Optional(Type.String()),
        to_date: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/billing_invoices/:invoiceId',
    tbValidator('param', Type.Object({ accountId: Type.String(), invoiceId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/billing_invoices_past_due',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/billing_payments',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        from_date: Type.Optional(Type.String()),
        to_date: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/billing_payments',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    tbValidator('json', BillingPaymentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/billing_payments/:paymentId',
    tbValidator('param', Type.Object({ accountId: Type.String(), paymentId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/billing_plan',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        include_credit_card_information: Type.Optional(Type.String()),
        include_downgrade_information: Type.Optional(Type.String()),
        include_metadata: Type.Optional(Type.String()),
        include_successor_plans: Type.Optional(Type.String()),
        include_tax_exempt_id: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/billing_plan',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    tbValidator('query', Type.Object({ preview_billing_plan: Type.Optional(Type.String()) })),
    tbValidator('json', BillingPlanInformationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/billing_plan/credit_card',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/billing_plan/downgrade',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/billing_plan/downgrade',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    tbValidator('json', DowngradeBillingPlanInformationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/billing_plan/purchased_envelopes',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    tbValidator('json', PurchasedEnvelopesInformationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/brands',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        exclude_distributor_brand: Type.Optional(Type.String()),
        include_logos: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/brands',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    tbValidator('json', BrandSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/brands',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    tbValidator('json', BrandsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/brands/:brandId',
    tbValidator('param', Type.Object({ accountId: Type.String(), brandId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        include_external_references: Type.Optional(Type.String()),
        include_logos: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/brands/:brandId',
    tbValidator('param', Type.Object({ accountId: Type.String(), brandId: Type.String() })),
    tbValidator('query', Type.Object({ replace_brand: Type.Optional(Type.String()) })),
    tbValidator('json', BrandSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/brands/:brandId',
    tbValidator('param', Type.Object({ accountId: Type.String(), brandId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/brands/:brandId/file',
    tbValidator('param', Type.Object({ accountId: Type.String(), brandId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/brands/:brandId/logos/:logoType',
    tbValidator(
      'param',
      Type.Object({ accountId: Type.String(), brandId: Type.String(), logoType: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/brands/:brandId/logos/:logoType',
    tbValidator(
      'param',
      Type.Object({ accountId: Type.String(), brandId: Type.String(), logoType: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/brands/:brandId/logos/:logoType',
    tbValidator(
      'param',
      Type.Object({ accountId: Type.String(), brandId: Type.String(), logoType: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/brands/:brandId/resources',
    tbValidator('param', Type.Object({ accountId: Type.String(), brandId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/brands/:brandId/resources/:resourceContentType',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String(),
        brandId: Type.String(),
        resourceContentType: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        langcode: Type.Optional(Type.String()),
        return_master: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/brands/:brandId/resources/:resourceContentType',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String(),
        brandId: Type.String(),
        resourceContentType: Type.String(),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({ 'file.xml': Type.String({ description: 'Brand resource XML file.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/bulk_send_batch',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        batch_ids: Type.Optional(Type.String()),
        count: Type.Optional(Type.String()),
        from_date: Type.Optional(Type.String()),
        search_text: Type.Optional(Type.String()),
        start_position: Type.Optional(Type.String()),
        status: Type.Optional(Type.String()),
        to_date: Type.Optional(Type.String()),
        user_id: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/bulk_send_batch/:bulkSendBatchId',
    tbValidator('param', Type.Object({ accountId: Type.String(), bulkSendBatchId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/bulk_send_batch/:bulkSendBatchId',
    tbValidator('param', Type.Object({ accountId: Type.String(), bulkSendBatchId: Type.String() })),
    tbValidator('json', BulkSendBatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/bulk_send_batch/:bulkSendBatchId/envelopes',
    tbValidator('param', Type.Object({ accountId: Type.String(), bulkSendBatchId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        count: Type.Optional(Type.String()),
        include: Type.Optional(Type.String()),
        order: Type.Optional(Type.String()),
        order_by: Type.Optional(Type.String()),
        search_text: Type.Optional(Type.String()),
        start_position: Type.Optional(Type.String()),
        status: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/bulk_send_batch/:bulkSendBatchId/:bulkAction',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String(),
        bulkAction: Type.String(),
        bulkSendBatchId: Type.String(),
      }),
    ),
    tbValidator('json', BulkSendBatchActionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/bulk_send_lists',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/bulk_send_lists',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    tbValidator('json', BulkSendingListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/bulk_send_lists/:bulkSendListId',
    tbValidator('param', Type.Object({ accountId: Type.String(), bulkSendListId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/bulk_send_lists/:bulkSendListId',
    tbValidator('param', Type.Object({ accountId: Type.String(), bulkSendListId: Type.String() })),
    tbValidator('json', BulkSendingListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/bulk_send_lists/:bulkSendListId',
    tbValidator('param', Type.Object({ accountId: Type.String(), bulkSendListId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/bulk_send_lists/:bulkSendListId/send',
    tbValidator('param', Type.Object({ accountId: Type.String(), bulkSendListId: Type.String() })),
    tbValidator('json', BulkSendRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/bulk_send_lists/:bulkSendListId/test',
    tbValidator('param', Type.Object({ accountId: Type.String(), bulkSendListId: Type.String() })),
    tbValidator('json', BulkSendRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/captive_recipients/:recipientPart',
    tbValidator('param', Type.Object({ accountId: Type.String(), recipientPart: Type.String() })),
    tbValidator('json', CaptiveRecipientInformationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/chunked_uploads',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    tbValidator('json', ChunkedUploadRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/chunked_uploads/:chunkedUploadId',
    tbValidator('param', Type.Object({ accountId: Type.String(), chunkedUploadId: Type.String() })),
    tbValidator('query', Type.Object({ include: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/chunked_uploads/:chunkedUploadId',
    tbValidator('param', Type.Object({ accountId: Type.String(), chunkedUploadId: Type.String() })),
    tbValidator('query', Type.Object({ action: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/chunked_uploads/:chunkedUploadId',
    tbValidator('param', Type.Object({ accountId: Type.String(), chunkedUploadId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/chunked_uploads/:chunkedUploadId/:chunkedUploadPartSeq',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String(),
        chunkedUploadId: Type.String(),
        chunkedUploadPartSeq: Type.String(),
      }),
    ),
    tbValidator('json', ChunkedUploadRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/connect',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/connect',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    tbValidator('json', ConnectCustomConfigurationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/connect',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    tbValidator('json', ConnectCustomConfigurationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/connect/envelopes/publish/historical',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    tbValidator('json', ConnectHistoricalEnvelopeRepublishSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/connect/envelopes/retry_queue',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    tbValidator('json', ConnectFailureFilterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/connect/envelopes/:envelopeId/retry_queue',
    tbValidator('param', Type.Object({ accountId: Type.String(), envelopeId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/connect/failures',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        from_date: Type.Optional(Type.String()),
        to_date: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/connect/failures/:failureId',
    tbValidator('param', Type.Object({ accountId: Type.String(), failureId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/connect/logs',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        from_date: Type.Optional(Type.String()),
        to_date: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/connect/logs',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/connect/logs/:logId',
    tbValidator('param', Type.Object({ accountId: Type.String(), logId: Type.String() })),
    tbValidator('query', Type.Object({ additional_info: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/connect/logs/:logId',
    tbValidator('param', Type.Object({ accountId: Type.String(), logId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/connect/oauth',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/connect/oauth',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    tbValidator('json', ConnectOAuthConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/connect/oauth',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    tbValidator('json', ConnectOAuthConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/connect/oauth',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/connect/:connectId',
    tbValidator('param', Type.Object({ accountId: Type.String(), connectId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/connect/:connectId',
    tbValidator('param', Type.Object({ accountId: Type.String(), connectId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/connect/:connectId/all/users',
    tbValidator('param', Type.Object({ accountId: Type.String(), connectId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        count: Type.Optional(Type.String()),
        domain_users_only: Type.Optional(Type.String()),
        email_substring: Type.Optional(Type.String()),
        start_position: Type.Optional(Type.String()),
        status: Type.Optional(Type.String()),
        user_name_substring: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/connect/:connectId/users',
    tbValidator('param', Type.Object({ accountId: Type.String(), connectId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        count: Type.Optional(Type.String()),
        email_substring: Type.Optional(Type.String()),
        list_included_users: Type.Optional(Type.String()),
        start_position: Type.Optional(Type.String()),
        status: Type.Optional(Type.String()),
        user_name_substring: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/consumer_disclosure',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    tbValidator('query', Type.Object({ langCode: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/consumer_disclosure/:langCode',
    tbValidator('param', Type.Object({ accountId: Type.String(), langCode: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/consumer_disclosure/:langCode',
    tbValidator('param', Type.Object({ accountId: Type.String(), langCode: Type.String() })),
    tbValidator('query', Type.Object({ include_metadata: Type.Optional(Type.String()) })),
    tbValidator('json', ConsumerDisclosureSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/contacts',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    tbValidator('json', ContactModRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/contacts',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    tbValidator('json', ContactModRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/contacts',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    tbValidator('json', ContactModRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/contacts/:contactId',
    tbValidator('param', Type.Object({ accountId: Type.String(), contactId: Type.String() })),
    tbValidator('query', Type.Object({ cloud_provider: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/contacts/:contactId',
    tbValidator('param', Type.Object({ accountId: Type.String(), contactId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/custom_fields',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/custom_fields',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    tbValidator('query', Type.Object({ apply_to_templates: Type.Optional(Type.String()) })),
    tbValidator('json', CustomFieldSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/custom_fields/:customFieldId',
    tbValidator('param', Type.Object({ accountId: Type.String(), customFieldId: Type.String() })),
    tbValidator('query', Type.Object({ apply_to_templates: Type.Optional(Type.String()) })),
    tbValidator('json', CustomFieldSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/custom_fields/:customFieldId',
    tbValidator('param', Type.Object({ accountId: Type.String(), customFieldId: Type.String() })),
    tbValidator('query', Type.Object({ apply_to_templates: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        ac_status: Type.Optional(Type.String()),
        block: Type.Optional(Type.String()),
        cdse_mode: Type.Optional(Type.String()),
        continuation_token: Type.Optional(Type.String()),
        count: Type.Optional(Type.String()),
        custom_field: Type.Optional(Type.String()),
        email: Type.Optional(Type.String()),
        envelope_ids: Type.Optional(Type.String()),
        exclude: Type.Optional(Type.String()),
        folder_ids: Type.Optional(Type.String()),
        folder_types: Type.Optional(Type.String()),
        from_date: Type.Optional(Type.String()),
        from_to_status: Type.Optional(Type.String()),
        include: Type.Optional(Type.String()),
        include_purge_information: Type.Optional(Type.String()),
        intersecting_folder_ids: Type.Optional(Type.String()),
        last_queried_date: Type.Optional(Type.String()),
        order: Type.Optional(Type.String()),
        order_by: Type.Optional(Type.String()),
        powerformids: Type.Optional(Type.String()),
        query_budget: Type.Optional(Type.String()),
        requester_date_format: Type.Optional(Type.String()),
        search_text: Type.Optional(Type.String()),
        start_position: Type.Optional(Type.String()),
        status: Type.Optional(Type.String()),
        to_date: Type.Optional(Type.String()),
        transaction_ids: Type.Optional(Type.String()),
        user_filter: Type.Optional(Type.String()),
        user_id: Type.Optional(Type.String()),
        user_name: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        cdse_mode: Type.Optional(Type.String()),
        change_routing_order: Type.Optional(Type.String()),
        completed_documents_only: Type.Optional(Type.String()),
        merge_roles_on_draft: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', EnvelopeDefinitionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/status',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        ac_status: Type.Optional(Type.String()),
        block: Type.Optional(Type.String()),
        count: Type.Optional(Type.String()),
        email: Type.Optional(Type.String()),
        envelope_ids: Type.Optional(Type.String()),
        from_date: Type.Optional(Type.String()),
        from_to_status: Type.Optional(Type.String()),
        start_position: Type.Optional(Type.String()),
        status: Type.Optional(Type.String()),
        to_date: Type.Optional(Type.String()),
        transaction_ids: Type.Optional(Type.String()),
        user_name: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', EnvelopeIdsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/transfer_rules',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        count: Type.Optional(Type.String()),
        start_position: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/transfer_rules',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    tbValidator('json', EnvelopeTransferRuleInformationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/transfer_rules',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    tbValidator('json', EnvelopeTransferRuleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/transfer_rules/:envelopeTransferRuleId',
    tbValidator(
      'param',
      Type.Object({ accountId: Type.String(), envelopeTransferRuleId: Type.String() }),
    ),
    tbValidator('json', EnvelopeTransferRuleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/transfer_rules/:envelopeTransferRuleId',
    tbValidator(
      'param',
      Type.Object({ accountId: Type.String(), envelopeTransferRuleId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId',
    tbValidator('param', Type.Object({ accountId: Type.String(), envelopeId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        advanced_update: Type.Optional(Type.String()),
        include: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId',
    tbValidator('param', Type.Object({ accountId: Type.String(), envelopeId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        advanced_update: Type.Optional(Type.String()),
        resend_envelope: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', EnvelopeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/attachments',
    tbValidator('param', Type.Object({ accountId: Type.String(), envelopeId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/attachments',
    tbValidator('param', Type.Object({ accountId: Type.String(), envelopeId: Type.String() })),
    tbValidator('json', EnvelopeAttachmentsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/attachments',
    tbValidator('param', Type.Object({ accountId: Type.String(), envelopeId: Type.String() })),
    tbValidator('json', EnvelopeAttachmentsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/attachments/:attachmentId',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String(),
        attachmentId: Type.String(),
        envelopeId: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/attachments/:attachmentId',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String(),
        attachmentId: Type.String(),
        envelopeId: Type.String(),
      }),
    ),
    tbValidator('json', AttachmentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/audit_events',
    tbValidator('param', Type.Object({ accountId: Type.String(), envelopeId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/comments/transcript',
    tbValidator('param', Type.Object({ accountId: Type.String(), envelopeId: Type.String() })),
    tbValidator('query', Type.Object({ encoding: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/custom_fields',
    tbValidator('param', Type.Object({ accountId: Type.String(), envelopeId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/custom_fields',
    tbValidator('param', Type.Object({ accountId: Type.String(), envelopeId: Type.String() })),
    tbValidator('json', EnvelopeCustomFieldsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/custom_fields',
    tbValidator('param', Type.Object({ accountId: Type.String(), envelopeId: Type.String() })),
    tbValidator('json', EnvelopeCustomFieldsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/custom_fields',
    tbValidator('param', Type.Object({ accountId: Type.String(), envelopeId: Type.String() })),
    tbValidator('json', EnvelopeCustomFieldsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents',
    tbValidator('param', Type.Object({ accountId: Type.String(), envelopeId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        documents_by_userid: Type.Optional(Type.String()),
        include_docgen_formfields: Type.Optional(Type.String()),
        include_metadata: Type.Optional(Type.String()),
        include_tabs: Type.Optional(Type.String()),
        recipient_id: Type.Optional(Type.String()),
        shared_user_id: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents',
    tbValidator('param', Type.Object({ accountId: Type.String(), envelopeId: Type.String() })),
    tbValidator('json', EnvelopeDefinitionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents',
    tbValidator('param', Type.Object({ accountId: Type.String(), envelopeId: Type.String() })),
    tbValidator('json', EnvelopeDefinitionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String(),
        documentId: Type.String(),
        envelopeId: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        certificate: Type.Optional(Type.String()),
        documents_by_userid: Type.Optional(Type.String()),
        encoding: Type.Optional(Type.String()),
        encrypt: Type.Optional(Type.String()),
        language: Type.Optional(Type.String()),
        recipient_id: Type.Optional(Type.String()),
        shared_user_id: Type.Optional(Type.String()),
        show_changes: Type.Optional(Type.String()),
        watermark: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String(),
        documentId: Type.String(),
        envelopeId: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/fields',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String(),
        documentId: Type.String(),
        envelopeId: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/fields',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String(),
        documentId: Type.String(),
        envelopeId: Type.String(),
      }),
    ),
    tbValidator('json', EnvelopeDocumentFieldsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/fields',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String(),
        documentId: Type.String(),
        envelopeId: Type.String(),
      }),
    ),
    tbValidator('json', EnvelopeDocumentFieldsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/fields',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String(),
        documentId: Type.String(),
        envelopeId: Type.String(),
      }),
    ),
    tbValidator('json', EnvelopeDocumentFieldsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/html_definitions',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String(),
        documentId: Type.String(),
        envelopeId: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/pages',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String(),
        documentId: Type.String(),
        envelopeId: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        count: Type.Optional(Type.String()),
        dpi: Type.Optional(Type.String()),
        max_height: Type.Optional(Type.String()),
        max_width: Type.Optional(Type.String()),
        nocache: Type.Optional(Type.String()),
        show_changes: Type.Optional(Type.String()),
        start_position: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/pages/:pageNumber',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String(),
        documentId: Type.String(),
        envelopeId: Type.String(),
        pageNumber: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/pages/:pageNumber/page_image',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String(),
        documentId: Type.String(),
        envelopeId: Type.String(),
        pageNumber: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        dpi: Type.Optional(Type.String()),
        max_height: Type.Optional(Type.String()),
        max_width: Type.Optional(Type.String()),
        show_changes: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/pages/:pageNumber/page_image',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String(),
        documentId: Type.String(),
        envelopeId: Type.String(),
        pageNumber: Type.String(),
      }),
    ),
    tbValidator('json', PageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/pages/:pageNumber/tabs',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String(),
        documentId: Type.String(),
        envelopeId: Type.String(),
        pageNumber: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/responsive_html_preview',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String(),
        documentId: Type.String(),
        envelopeId: Type.String(),
      }),
    ),
    tbValidator('json', DocumentHtmlDefinitionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/tabs',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String(),
        documentId: Type.String(),
        envelopeId: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        include_metadata: Type.Optional(Type.String()),
        page_numbers: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/tabs',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String(),
        documentId: Type.String(),
        envelopeId: Type.String(),
      }),
    ),
    tbValidator('json', TabsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/tabs',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String(),
        documentId: Type.String(),
        envelopeId: Type.String(),
      }),
    ),
    tbValidator('json', TabsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/tabs',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String(),
        documentId: Type.String(),
        envelopeId: Type.String(),
      }),
    ),
    tbValidator('json', TabsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/templates',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String(),
        documentId: Type.String(),
        envelopeId: Type.String(),
      }),
    ),
    tbValidator('query', Type.Object({ include: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/templates',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String(),
        documentId: Type.String(),
        envelopeId: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ preserve_template_recipient: Type.Optional(Type.String()) }),
    ),
    tbValidator('json', DocumentTemplateListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/documents/:documentId/templates/:templateId',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String(),
        documentId: Type.String(),
        envelopeId: Type.String(),
        templateId: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/email_settings',
    tbValidator('param', Type.Object({ accountId: Type.String(), envelopeId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/email_settings',
    tbValidator('param', Type.Object({ accountId: Type.String(), envelopeId: Type.String() })),
    tbValidator('json', EmailSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/email_settings',
    tbValidator('param', Type.Object({ accountId: Type.String(), envelopeId: Type.String() })),
    tbValidator('json', EmailSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/email_settings',
    tbValidator('param', Type.Object({ accountId: Type.String(), envelopeId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/form_data',
    tbValidator('param', Type.Object({ accountId: Type.String(), envelopeId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/html_definitions',
    tbValidator('param', Type.Object({ accountId: Type.String(), envelopeId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/lock',
    tbValidator('param', Type.Object({ accountId: Type.String(), envelopeId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/lock',
    tbValidator('param', Type.Object({ accountId: Type.String(), envelopeId: Type.String() })),
    tbValidator('json', LockRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/lock',
    tbValidator('param', Type.Object({ accountId: Type.String(), envelopeId: Type.String() })),
    tbValidator('json', LockRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/lock',
    tbValidator('param', Type.Object({ accountId: Type.String(), envelopeId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/notification',
    tbValidator('param', Type.Object({ accountId: Type.String(), envelopeId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/notification',
    tbValidator('param', Type.Object({ accountId: Type.String(), envelopeId: Type.String() })),
    tbValidator('json', EnvelopeNotificationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients',
    tbValidator('param', Type.Object({ accountId: Type.String(), envelopeId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        include_anchor_tab_locations: Type.Optional(Type.String()),
        include_extended: Type.Optional(Type.String()),
        include_metadata: Type.Optional(Type.String()),
        include_tabs: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients',
    tbValidator('param', Type.Object({ accountId: Type.String(), envelopeId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        combine_same_order_recipients: Type.Optional(Type.String()),
        offline_signing: Type.Optional(Type.String()),
        resend_envelope: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', EnvelopeRecipientsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients',
    tbValidator('param', Type.Object({ accountId: Type.String(), envelopeId: Type.String() })),
    tbValidator('query', Type.Object({ resend_envelope: Type.Optional(Type.String()) })),
    tbValidator('json', EnvelopeRecipientsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients',
    tbValidator('param', Type.Object({ accountId: Type.String(), envelopeId: Type.String() })),
    tbValidator('json', EnvelopeRecipientsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/document_visibility',
    tbValidator('param', Type.Object({ accountId: Type.String(), envelopeId: Type.String() })),
    tbValidator('json', DocumentVisibilityListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/:recipientId',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String(),
        envelopeId: Type.String(),
        recipientId: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/:recipientId/consumer_disclosure',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String(),
        envelopeId: Type.String(),
        recipientId: Type.String(),
      }),
    ),
    tbValidator('query', Type.Object({ langCode: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/:recipientId/consumer_disclosure/:langCode',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String(),
        envelopeId: Type.String(),
        langCode: Type.String(),
        recipientId: Type.String(),
      }),
    ),
    tbValidator('query', Type.Object({ langCode: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/:recipientId/document_visibility',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String(),
        envelopeId: Type.String(),
        recipientId: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/:recipientId/document_visibility',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String(),
        envelopeId: Type.String(),
        recipientId: Type.String(),
      }),
    ),
    tbValidator('json', DocumentVisibilityListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/:recipientId/identity_proof_token',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String(),
        envelopeId: Type.String(),
        recipientId: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/:recipientId/initials_image',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String(),
        envelopeId: Type.String(),
        recipientId: Type.String(),
      }),
    ),
    tbValidator('query', Type.Object({ include_chrome: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/:recipientId/initials_image',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String(),
        envelopeId: Type.String(),
        recipientId: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/:recipientId/signature',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String(),
        envelopeId: Type.String(),
        recipientId: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/:recipientId/signature_image',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String(),
        envelopeId: Type.String(),
        recipientId: Type.String(),
      }),
    ),
    tbValidator('query', Type.Object({ include_chrome: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/:recipientId/signature_image',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String(),
        envelopeId: Type.String(),
        recipientId: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/:recipientId/tabs',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String(),
        envelopeId: Type.String(),
        recipientId: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        include_anchor_tab_locations: Type.Optional(Type.String()),
        include_metadata: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/:recipientId/tabs',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String(),
        envelopeId: Type.String(),
        recipientId: Type.String(),
      }),
    ),
    tbValidator('json', EnvelopeRecipientTabsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/:recipientId/tabs',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String(),
        envelopeId: Type.String(),
        recipientId: Type.String(),
      }),
    ),
    tbValidator('json', EnvelopeRecipientTabsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/:recipientId/tabs',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String(),
        envelopeId: Type.String(),
        recipientId: Type.String(),
      }),
    ),
    tbValidator('json', EnvelopeRecipientTabsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/recipients/:recipientId/views/identity_manual_review',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String(),
        envelopeId: Type.String(),
        recipientId: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/responsive_html_preview',
    tbValidator('param', Type.Object({ accountId: Type.String(), envelopeId: Type.String() })),
    tbValidator('json', DocumentHtmlDefinitionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/tabs_blob',
    tbValidator('param', Type.Object({ accountId: Type.String(), envelopeId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/tabs_blob',
    tbValidator('param', Type.Object({ accountId: Type.String(), envelopeId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/templates',
    tbValidator('param', Type.Object({ accountId: Type.String(), envelopeId: Type.String() })),
    tbValidator('query', Type.Object({ include: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/templates',
    tbValidator('param', Type.Object({ accountId: Type.String(), envelopeId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ preserve_template_recipient: Type.Optional(Type.String()) }),
    ),
    tbValidator('json', DocumentTemplateListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/views/correct',
    tbValidator('param', Type.Object({ accountId: Type.String(), envelopeId: Type.String() })),
    tbValidator('json', CorrectViewRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/views/correct',
    tbValidator('param', Type.Object({ accountId: Type.String(), envelopeId: Type.String() })),
    tbValidator('json', CorrectViewRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/views/edit',
    tbValidator('param', Type.Object({ accountId: Type.String(), envelopeId: Type.String() })),
    tbValidator('json', ReturnUrlRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/views/recipient',
    tbValidator('param', Type.Object({ accountId: Type.String(), envelopeId: Type.String() })),
    tbValidator('json', RecipientViewRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/views/recipient_preview',
    tbValidator('param', Type.Object({ accountId: Type.String(), envelopeId: Type.String() })),
    tbValidator('json', RecipientPreviewRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/views/sender',
    tbValidator('param', Type.Object({ accountId: Type.String(), envelopeId: Type.String() })),
    tbValidator('json', ReturnUrlRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/views/shared',
    tbValidator('param', Type.Object({ accountId: Type.String(), envelopeId: Type.String() })),
    tbValidator('json', RecipientViewRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/workflow',
    tbValidator('param', Type.Object({ accountId: Type.String(), envelopeId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/workflow',
    tbValidator('param', Type.Object({ accountId: Type.String(), envelopeId: Type.String() })),
    tbValidator('json', WorkflowSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/workflow',
    tbValidator('param', Type.Object({ accountId: Type.String(), envelopeId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/workflow/scheduledSending',
    tbValidator('param', Type.Object({ accountId: Type.String(), envelopeId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/workflow/scheduledSending',
    tbValidator('param', Type.Object({ accountId: Type.String(), envelopeId: Type.String() })),
    tbValidator('json', ScheduledSendingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/workflow/scheduledSending',
    tbValidator('param', Type.Object({ accountId: Type.String(), envelopeId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/workflow/steps',
    tbValidator('param', Type.Object({ accountId: Type.String(), envelopeId: Type.String() })),
    tbValidator('json', WorkflowStepSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/workflow/steps/:workflowStepId',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String(),
        envelopeId: Type.String(),
        workflowStepId: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/workflow/steps/:workflowStepId',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String(),
        envelopeId: Type.String(),
        workflowStepId: Type.String(),
      }),
    ),
    tbValidator('json', WorkflowStepSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/workflow/steps/:workflowStepId',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String(),
        envelopeId: Type.String(),
        workflowStepId: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/workflow/steps/:workflowStepId/delayedRouting',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String(),
        envelopeId: Type.String(),
        workflowStepId: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/workflow/steps/:workflowStepId/delayedRouting',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String(),
        envelopeId: Type.String(),
        workflowStepId: Type.String(),
      }),
    ),
    tbValidator('json', DelayedRoutingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/envelopes/:envelopeId/workflow/steps/:workflowStepId/delayedRouting',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String(),
        envelopeId: Type.String(),
        workflowStepId: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/favorite_templates',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/favorite_templates',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    tbValidator('json', FavoriteTemplatesInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/favorite_templates',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    tbValidator('json', FavoriteTemplatesInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/folders',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        count: Type.Optional(Type.String()),
        include: Type.Optional(Type.String()),
        include_items: Type.Optional(Type.String()),
        start_position: Type.Optional(Type.String()),
        sub_folder_depth: Type.Optional(Type.String()),
        template: Type.Optional(Type.String()),
        user_filter: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/folders/:folderId',
    tbValidator('param', Type.Object({ accountId: Type.String(), folderId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        from_date: Type.Optional(Type.String()),
        include_items: Type.Optional(Type.String()),
        owner_email: Type.Optional(Type.String()),
        owner_name: Type.Optional(Type.String()),
        search_text: Type.Optional(Type.String()),
        start_position: Type.Optional(Type.String()),
        status: Type.Optional(Type.String()),
        to_date: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/folders/:folderId',
    tbValidator('param', Type.Object({ accountId: Type.String(), folderId: Type.String() })),
    tbValidator('json', FoldersRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/groups',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        count: Type.Optional(Type.String()),
        group_type: Type.Optional(Type.String()),
        include_usercount: Type.Optional(Type.String()),
        search_text: Type.Optional(Type.String()),
        start_position: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/groups',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    tbValidator('json', GroupInformationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/groups',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    tbValidator('json', GroupInformationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/groups',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    tbValidator('json', GroupInformationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/groups/:groupId/brands',
    tbValidator('param', Type.Object({ accountId: Type.String(), groupId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/groups/:groupId/brands',
    tbValidator('param', Type.Object({ accountId: Type.String(), groupId: Type.String() })),
    tbValidator('json', BrandsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/groups/:groupId/brands',
    tbValidator('param', Type.Object({ accountId: Type.String(), groupId: Type.String() })),
    tbValidator('json', BrandsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/groups/:groupId/users',
    tbValidator('param', Type.Object({ accountId: Type.String(), groupId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        count: Type.Optional(Type.String()),
        start_position: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/groups/:groupId/users',
    tbValidator('param', Type.Object({ accountId: Type.String(), groupId: Type.String() })),
    tbValidator('json', UserInfoListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/groups/:groupId/users',
    tbValidator('param', Type.Object({ accountId: Type.String(), groupId: Type.String() })),
    tbValidator('json', UserInfoListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/identity_verification',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/payment_gateway_accounts',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/permission_profiles',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    tbValidator('query', Type.Object({ include: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/permission_profiles',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    tbValidator('query', Type.Object({ include: Type.Optional(Type.String()) })),
    tbValidator('json', PermissionProfileSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/permission_profiles/:permissionProfileId',
    tbValidator(
      'param',
      Type.Object({ accountId: Type.String(), permissionProfileId: Type.String() }),
    ),
    tbValidator('query', Type.Object({ include: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/permission_profiles/:permissionProfileId',
    tbValidator(
      'param',
      Type.Object({ accountId: Type.String(), permissionProfileId: Type.String() }),
    ),
    tbValidator('query', Type.Object({ include: Type.Optional(Type.String()) })),
    tbValidator('json', PermissionProfileSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/permission_profiles/:permissionProfileId',
    tbValidator(
      'param',
      Type.Object({ accountId: Type.String(), permissionProfileId: Type.String() }),
    ),
    tbValidator('query', Type.Object({ move_users_to: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/powerforms',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        from_date: Type.Optional(Type.String()),
        order: Type.Optional(Type.String()),
        order_by: Type.Optional(Type.String()),
        search_fields: Type.Optional(Type.String()),
        search_text: Type.Optional(Type.String()),
        to_date: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/powerforms',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    tbValidator('json', PowerFormSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/powerforms',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    tbValidator('json', PowerFormsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/powerforms/senders',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    tbValidator('query', Type.Object({ start_position: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/powerforms/:powerFormId',
    tbValidator('param', Type.Object({ accountId: Type.String(), powerFormId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/powerforms/:powerFormId',
    tbValidator('param', Type.Object({ accountId: Type.String(), powerFormId: Type.String() })),
    tbValidator('json', PowerFormSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/powerforms/:powerFormId',
    tbValidator('param', Type.Object({ accountId: Type.String(), powerFormId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/powerforms/:powerFormId/form_data',
    tbValidator('param', Type.Object({ accountId: Type.String(), powerFormId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        data_layout: Type.Optional(Type.String()),
        from_date: Type.Optional(Type.String()),
        to_date: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/recipient_names',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    tbValidator('query', Type.Object({ email: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/seals',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/search_folders/:searchFolderId',
    tbValidator('param', Type.Object({ accountId: Type.String(), searchFolderId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        all: Type.Optional(Type.String()),
        count: Type.Optional(Type.String()),
        from_date: Type.Optional(Type.String()),
        include_recipients: Type.Optional(Type.String()),
        order: Type.Optional(Type.String()),
        order_by: Type.Optional(Type.String()),
        start_position: Type.Optional(Type.String()),
        to_date: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/settings',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/settings',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    tbValidator('json', AccountSettingsInformationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/settings/bcc_email_archives',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        count: Type.Optional(Type.String()),
        start_position: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/settings/bcc_email_archives',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    tbValidator('json', BccEmailArchiveSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/settings/bcc_email_archives/:bccEmailArchiveId',
    tbValidator(
      'param',
      Type.Object({ accountId: Type.String(), bccEmailArchiveId: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        count: Type.Optional(Type.String()),
        start_position: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/settings/bcc_email_archives/:bccEmailArchiveId',
    tbValidator(
      'param',
      Type.Object({ accountId: Type.String(), bccEmailArchiveId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/settings/enote_configuration',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/settings/enote_configuration',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    tbValidator('json', ENoteConfigurationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/settings/enote_configuration',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/settings/envelope_purge_configuration',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/settings/envelope_purge_configuration',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    tbValidator('json', EnvelopePurgeConfigurationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/settings/notification_defaults',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/settings/notification_defaults',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    tbValidator('json', NotificationDefaultsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/settings/password_rules',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/settings/password_rules',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    tbValidator('json', AccountPasswordRulesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/settings/tabs',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/settings/tabs',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    tbValidator('json', TabAccountSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/shared_access',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        count: Type.Optional(Type.String()),
        envelopes_not_shared_user_status: Type.Optional(Type.String()),
        folder_ids: Type.Optional(Type.String()),
        item_type: Type.Optional(Type.String()),
        search_text: Type.Optional(Type.String()),
        shared: Type.Optional(Type.String()),
        start_position: Type.Optional(Type.String()),
        user_ids: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/shared_access',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        item_type: Type.Optional(Type.String()),
        preserve_existing_shared_access: Type.Optional(Type.String()),
        user_ids: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', AccountSharedAccessSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/signatureProviders',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/signatures',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        stamp_format: Type.Optional(Type.String()),
        stamp_name: Type.Optional(Type.String()),
        stamp_type: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/signatures',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    tbValidator('json', AccountSignaturesInformationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/signatures',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    tbValidator('query', Type.Object({ decode_only: Type.Optional(Type.String()) })),
    tbValidator('json', AccountSignaturesInformationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/signatures/:signatureId',
    tbValidator('param', Type.Object({ accountId: Type.String(), signatureId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/signatures/:signatureId',
    tbValidator('param', Type.Object({ accountId: Type.String(), signatureId: Type.String() })),
    tbValidator('query', Type.Object({ close_existing_signature: Type.Optional(Type.String()) })),
    tbValidator('json', AccountSignatureDefinitionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/signatures/:signatureId',
    tbValidator('param', Type.Object({ accountId: Type.String(), signatureId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/signatures/:signatureId/:imageType',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String(),
        imageType: Type.String(),
        signatureId: Type.String(),
      }),
    ),
    tbValidator('query', Type.Object({ include_chrome: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/signatures/:signatureId/:imageType',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String(),
        imageType: Type.String(),
        signatureId: Type.String(),
      }),
    ),
    tbValidator('query', Type.Object({ transparent_png: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/signatures/:signatureId/:imageType',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String(),
        imageType: Type.String(),
        signatureId: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/signing_groups',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        group_type: Type.Optional(Type.String()),
        include_users: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/signing_groups',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    tbValidator('json', SigningGroupInformationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/signing_groups',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    tbValidator('json', SigningGroupInformationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/signing_groups',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    tbValidator('json', SigningGroupInformationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/signing_groups/:signingGroupId',
    tbValidator('param', Type.Object({ accountId: Type.String(), signingGroupId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/signing_groups/:signingGroupId',
    tbValidator('param', Type.Object({ accountId: Type.String(), signingGroupId: Type.String() })),
    tbValidator('json', SigningGroupSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/signing_groups/:signingGroupId/users',
    tbValidator('param', Type.Object({ accountId: Type.String(), signingGroupId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/signing_groups/:signingGroupId/users',
    tbValidator('param', Type.Object({ accountId: Type.String(), signingGroupId: Type.String() })),
    tbValidator('json', SigningGroupUsersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/signing_groups/:signingGroupId/users',
    tbValidator('param', Type.Object({ accountId: Type.String(), signingGroupId: Type.String() })),
    tbValidator('json', SigningGroupUsersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/supported_languages',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/tab_definitions',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    tbValidator('query', Type.Object({ custom_tab_only: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/tab_definitions',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    tbValidator('json', TabMetadataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/tab_definitions/:customTabId',
    tbValidator('param', Type.Object({ accountId: Type.String(), customTabId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/tab_definitions/:customTabId',
    tbValidator('param', Type.Object({ accountId: Type.String(), customTabId: Type.String() })),
    tbValidator('json', TabMetadataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/tab_definitions/:customTabId',
    tbValidator('param', Type.Object({ accountId: Type.String(), customTabId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/templates',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        count: Type.Optional(Type.String()),
        created_from_date: Type.Optional(Type.String()),
        created_to_date: Type.Optional(Type.String()),
        folder_ids: Type.Optional(Type.String()),
        folder_types: Type.Optional(Type.String()),
        from_date: Type.Optional(Type.String()),
        include: Type.Optional(Type.String()),
        is_deleted_template_only: Type.Optional(Type.String()),
        is_download: Type.Optional(Type.String()),
        modified_from_date: Type.Optional(Type.String()),
        modified_to_date: Type.Optional(Type.String()),
        order: Type.Optional(Type.String()),
        order_by: Type.Optional(Type.String()),
        search_fields: Type.Optional(Type.String()),
        search_text: Type.Optional(Type.String()),
        shared_by_me: Type.Optional(Type.String()),
        start_position: Type.Optional(Type.String()),
        template_ids: Type.Optional(Type.String()),
        to_date: Type.Optional(Type.String()),
        used_from_date: Type.Optional(Type.String()),
        used_to_date: Type.Optional(Type.String()),
        user_filter: Type.Optional(Type.String()),
        user_id: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/templates',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    tbValidator('json', EnvelopeTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId',
    tbValidator('param', Type.Object({ accountId: Type.String(), templateId: Type.String() })),
    tbValidator('query', Type.Object({ include: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId',
    tbValidator('param', Type.Object({ accountId: Type.String(), templateId: Type.String() })),
    tbValidator('json', EnvelopeTemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/custom_fields',
    tbValidator('param', Type.Object({ accountId: Type.String(), templateId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId/custom_fields',
    tbValidator('param', Type.Object({ accountId: Type.String(), templateId: Type.String() })),
    tbValidator('json', TemplateCustomFieldsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/templates/:templateId/custom_fields',
    tbValidator('param', Type.Object({ accountId: Type.String(), templateId: Type.String() })),
    tbValidator('json', TemplateCustomFieldsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/templates/:templateId/custom_fields',
    tbValidator('param', Type.Object({ accountId: Type.String(), templateId: Type.String() })),
    tbValidator('json', TemplateCustomFieldsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/documents',
    tbValidator('param', Type.Object({ accountId: Type.String(), templateId: Type.String() })),
    tbValidator('query', Type.Object({ include_tabs: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId/documents',
    tbValidator('param', Type.Object({ accountId: Type.String(), templateId: Type.String() })),
    tbValidator('json', EnvelopeDefinitionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/templates/:templateId/documents',
    tbValidator('param', Type.Object({ accountId: Type.String(), templateId: Type.String() })),
    tbValidator('json', EnvelopeDefinitionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String(),
        documentId: Type.String(),
        templateId: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        encrypt: Type.Optional(Type.String()),
        show_changes: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String(),
        documentId: Type.String(),
        templateId: Type.String(),
      }),
    ),
    tbValidator('query', Type.Object({ is_envelope_definition: Type.Optional(Type.String()) })),
    tbValidator('json', EnvelopeDefinitionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId/fields',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String(),
        documentId: Type.String(),
        templateId: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId/fields',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String(),
        documentId: Type.String(),
        templateId: Type.String(),
      }),
    ),
    tbValidator('json', DocumentFieldsInformationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId/fields',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String(),
        documentId: Type.String(),
        templateId: Type.String(),
      }),
    ),
    tbValidator('json', DocumentFieldsInformationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId/fields',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String(),
        documentId: Type.String(),
        templateId: Type.String(),
      }),
    ),
    tbValidator('json', DocumentFieldsInformationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId/html_definitions',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String(),
        documentId: Type.String(),
        templateId: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId/pages',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String(),
        documentId: Type.String(),
        templateId: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        count: Type.Optional(Type.String()),
        dpi: Type.Optional(Type.String()),
        max_height: Type.Optional(Type.String()),
        max_width: Type.Optional(Type.String()),
        nocache: Type.Optional(Type.String()),
        show_changes: Type.Optional(Type.String()),
        start_position: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId/pages/:pageNumber',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String(),
        documentId: Type.String(),
        pageNumber: Type.String(),
        templateId: Type.String(),
      }),
    ),
    tbValidator('json', PageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId/pages/:pageNumber/page_image',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String(),
        documentId: Type.String(),
        pageNumber: Type.String(),
        templateId: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        dpi: Type.Optional(Type.String()),
        max_height: Type.Optional(Type.String()),
        max_width: Type.Optional(Type.String()),
        show_changes: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId/pages/:pageNumber/page_image',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String(),
        documentId: Type.String(),
        pageNumber: Type.String(),
        templateId: Type.String(),
      }),
    ),
    tbValidator('json', PageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId/pages/:pageNumber/tabs',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String(),
        documentId: Type.String(),
        pageNumber: Type.String(),
        templateId: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId/responsive_html_preview',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String(),
        documentId: Type.String(),
        templateId: Type.String(),
      }),
    ),
    tbValidator('json', DocumentHtmlDefinitionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId/tabs',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String(),
        documentId: Type.String(),
        templateId: Type.String(),
      }),
    ),
    tbValidator('query', Type.Object({ page_numbers: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId/tabs',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String(),
        documentId: Type.String(),
        templateId: Type.String(),
      }),
    ),
    tbValidator('json', TemplateTabsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId/tabs',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String(),
        documentId: Type.String(),
        templateId: Type.String(),
      }),
    ),
    tbValidator('json', TemplateTabsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/templates/:templateId/documents/:documentId/tabs',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String(),
        documentId: Type.String(),
        templateId: Type.String(),
      }),
    ),
    tbValidator('json', TemplateTabsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/html_definitions',
    tbValidator('param', Type.Object({ accountId: Type.String(), templateId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/lock',
    tbValidator('param', Type.Object({ accountId: Type.String(), templateId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId/lock',
    tbValidator('param', Type.Object({ accountId: Type.String(), templateId: Type.String() })),
    tbValidator('json', LockRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/templates/:templateId/lock',
    tbValidator('param', Type.Object({ accountId: Type.String(), templateId: Type.String() })),
    tbValidator('json', LockRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/templates/:templateId/lock',
    tbValidator('param', Type.Object({ accountId: Type.String(), templateId: Type.String() })),
    tbValidator('json', LockRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/notification',
    tbValidator('param', Type.Object({ accountId: Type.String(), templateId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId/notification',
    tbValidator('param', Type.Object({ accountId: Type.String(), templateId: Type.String() })),
    tbValidator('json', TemplateNotificationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/recipients',
    tbValidator('param', Type.Object({ accountId: Type.String(), templateId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        include_anchor_tab_locations: Type.Optional(Type.String()),
        include_extended: Type.Optional(Type.String()),
        include_tabs: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId/recipients',
    tbValidator('param', Type.Object({ accountId: Type.String(), templateId: Type.String() })),
    tbValidator('query', Type.Object({ resend_envelope: Type.Optional(Type.String()) })),
    tbValidator('json', TemplateRecipientsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/templates/:templateId/recipients',
    tbValidator('param', Type.Object({ accountId: Type.String(), templateId: Type.String() })),
    tbValidator('query', Type.Object({ resend_envelope: Type.Optional(Type.String()) })),
    tbValidator('json', TemplateRecipientsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/templates/:templateId/recipients',
    tbValidator('param', Type.Object({ accountId: Type.String(), templateId: Type.String() })),
    tbValidator('json', TemplateRecipientsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId/recipients/document_visibility',
    tbValidator('param', Type.Object({ accountId: Type.String(), templateId: Type.String() })),
    tbValidator('json', TemplateDocumentVisibilityListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/templates/:templateId/recipients/:recipientId',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String(),
        recipientId: Type.String(),
        templateId: Type.String(),
      }),
    ),
    tbValidator('json', TemplateRecipientsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/templates/:templateId/recipients/:recipientId/bulk_recipients',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String(),
        recipientId: Type.String(),
        templateId: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/recipients/:recipientId/document_visibility',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String(),
        recipientId: Type.String(),
        templateId: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId/recipients/:recipientId/document_visibility',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String(),
        recipientId: Type.String(),
        templateId: Type.String(),
      }),
    ),
    tbValidator('json', TemplateDocumentVisibilityListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/recipients/:recipientId/tabs',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String(),
        recipientId: Type.String(),
        templateId: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        include_anchor_tab_locations: Type.Optional(Type.String()),
        include_metadata: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId/recipients/:recipientId/tabs',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String(),
        recipientId: Type.String(),
        templateId: Type.String(),
      }),
    ),
    tbValidator('json', TemplateTabsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/templates/:templateId/recipients/:recipientId/tabs',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String(),
        recipientId: Type.String(),
        templateId: Type.String(),
      }),
    ),
    tbValidator('json', TemplateTabsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/templates/:templateId/recipients/:recipientId/tabs',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String(),
        recipientId: Type.String(),
        templateId: Type.String(),
      }),
    ),
    tbValidator('json', TemplateTabsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/templates/:templateId/responsive_html_preview',
    tbValidator('param', Type.Object({ accountId: Type.String(), templateId: Type.String() })),
    tbValidator('json', DocumentHtmlDefinitionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/templates/:templateId/views/edit',
    tbValidator('param', Type.Object({ accountId: Type.String(), templateId: Type.String() })),
    tbValidator('json', ReturnUrlRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/templates/:templateId/views/recipient_preview',
    tbValidator('param', Type.Object({ accountId: Type.String(), templateId: Type.String() })),
    tbValidator('json', RecipientPreviewRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/workflow',
    tbValidator('param', Type.Object({ accountId: Type.String(), templateId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId/workflow',
    tbValidator('param', Type.Object({ accountId: Type.String(), templateId: Type.String() })),
    tbValidator('json', WorkflowSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/templates/:templateId/workflow',
    tbValidator('param', Type.Object({ accountId: Type.String(), templateId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/workflow/scheduledSending',
    tbValidator('param', Type.Object({ accountId: Type.String(), templateId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId/workflow/scheduledSending',
    tbValidator('param', Type.Object({ accountId: Type.String(), templateId: Type.String() })),
    tbValidator('json', ScheduledSendingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/templates/:templateId/workflow/scheduledSending',
    tbValidator('param', Type.Object({ accountId: Type.String(), templateId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/templates/:templateId/workflow/steps',
    tbValidator('param', Type.Object({ accountId: Type.String(), templateId: Type.String() })),
    tbValidator('json', WorkflowStepSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/workflow/steps/:workflowStepId',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String(),
        templateId: Type.String(),
        workflowStepId: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId/workflow/steps/:workflowStepId',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String(),
        templateId: Type.String(),
        workflowStepId: Type.String(),
      }),
    ),
    tbValidator('json', WorkflowStepSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/templates/:templateId/workflow/steps/:workflowStepId',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String(),
        templateId: Type.String(),
        workflowStepId: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/templates/:templateId/workflow/steps/:workflowStepId/delayedRouting',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String(),
        templateId: Type.String(),
        workflowStepId: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId/workflow/steps/:workflowStepId/delayedRouting',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String(),
        templateId: Type.String(),
        workflowStepId: Type.String(),
      }),
    ),
    tbValidator('json', DelayedRoutingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/templates/:templateId/workflow/steps/:workflowStepId/delayedRouting',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String(),
        templateId: Type.String(),
        workflowStepId: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/templates/:templateId/:templatePart',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String(),
        templateId: Type.String(),
        templatePart: Type.String(),
      }),
    ),
    tbValidator('json', GroupInformationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/templates/:templateId/:templatePart',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String(),
        templateId: Type.String(),
        templatePart: Type.String(),
      }),
    ),
    tbValidator('json', GroupInformationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/unsupported_file_types',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/users',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        additional_info: Type.Optional(Type.String()),
        alternate_admins_only: Type.Optional(Type.String()),
        count: Type.Optional(Type.String()),
        domain_users_only: Type.Optional(Type.String()),
        email: Type.Optional(Type.String()),
        email_substring: Type.Optional(Type.String()),
        group_id: Type.Optional(Type.String()),
        include_usersettings_for_csv: Type.Optional(Type.String()),
        login_status: Type.Optional(Type.String()),
        not_group_id: Type.Optional(Type.String()),
        start_position: Type.Optional(Type.String()),
        status: Type.Optional(Type.String()),
        user_name_substring: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/users',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    tbValidator('query', Type.Object({ allow_all_languages: Type.Optional(Type.String()) })),
    tbValidator('json', UserInformationListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/users',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    tbValidator('json', NewUsersDefinitionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/users',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    tbValidator('query', Type.Object({ delete: Type.Optional(Type.String()) })),
    tbValidator('json', UserInfoListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/users/:userId',
    tbValidator('param', Type.Object({ accountId: Type.String(), userId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        additional_info: Type.Optional(Type.String()),
        email: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/users/:userId',
    tbValidator('param', Type.Object({ accountId: Type.String(), userId: Type.String() })),
    tbValidator('query', Type.Object({ allow_all_languages: Type.Optional(Type.String()) })),
    tbValidator('json', UserInformationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/users/:userId/cloud_storage',
    tbValidator('param', Type.Object({ accountId: Type.String(), userId: Type.String() })),
    tbValidator('query', Type.Object({ redirectUrl: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/users/:userId/cloud_storage',
    tbValidator('param', Type.Object({ accountId: Type.String(), userId: Type.String() })),
    tbValidator('json', CloudStorageProvidersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/users/:userId/cloud_storage',
    tbValidator('param', Type.Object({ accountId: Type.String(), userId: Type.String() })),
    tbValidator('json', CloudStorageProvidersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/users/:userId/cloud_storage/:serviceId',
    tbValidator(
      'param',
      Type.Object({ accountId: Type.String(), serviceId: Type.String(), userId: Type.String() }),
    ),
    tbValidator('query', Type.Object({ redirectUrl: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/users/:userId/cloud_storage/:serviceId',
    tbValidator(
      'param',
      Type.Object({ accountId: Type.String(), serviceId: Type.String(), userId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/users/:userId/cloud_storage/:serviceId/folders',
    tbValidator(
      'param',
      Type.Object({ accountId: Type.String(), serviceId: Type.String(), userId: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        cloud_storage_folder_path: Type.Optional(Type.String()),
        count: Type.Optional(Type.String()),
        order: Type.Optional(Type.String()),
        order_by: Type.Optional(Type.String()),
        search_text: Type.Optional(Type.String()),
        start_position: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/users/:userId/cloud_storage/:serviceId/folders/:folderId',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String(),
        folderId: Type.String(),
        serviceId: Type.String(),
        userId: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        cloud_storage_folder_path: Type.Optional(Type.String()),
        cloud_storage_folderid_plain: Type.Optional(Type.String()),
        count: Type.Optional(Type.String()),
        order: Type.Optional(Type.String()),
        order_by: Type.Optional(Type.String()),
        search_text: Type.Optional(Type.String()),
        start_position: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/users/:userId/custom_settings',
    tbValidator('param', Type.Object({ accountId: Type.String(), userId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/users/:userId/custom_settings',
    tbValidator('param', Type.Object({ accountId: Type.String(), userId: Type.String() })),
    tbValidator('json', CustomSettingsInformationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/users/:userId/custom_settings',
    tbValidator('param', Type.Object({ accountId: Type.String(), userId: Type.String() })),
    tbValidator('json', CustomSettingsInformationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/users/:userId/profile',
    tbValidator('param', Type.Object({ accountId: Type.String(), userId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/users/:userId/profile',
    tbValidator('param', Type.Object({ accountId: Type.String(), userId: Type.String() })),
    tbValidator('json', UserProfileSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/users/:userId/profile/image',
    tbValidator('param', Type.Object({ accountId: Type.String(), userId: Type.String() })),
    tbValidator('query', Type.Object({ encoding: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/users/:userId/profile/image',
    tbValidator('param', Type.Object({ accountId: Type.String(), userId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/users/:userId/profile/image',
    tbValidator('param', Type.Object({ accountId: Type.String(), userId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/users/:userId/settings',
    tbValidator('param', Type.Object({ accountId: Type.String(), userId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/users/:userId/settings',
    tbValidator('param', Type.Object({ accountId: Type.String(), userId: Type.String() })),
    tbValidator('query', Type.Object({ allow_all_languages: Type.Optional(Type.String()) })),
    tbValidator('json', UserSettingsInformationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/users/:userId/signatures',
    tbValidator('param', Type.Object({ accountId: Type.String(), userId: Type.String() })),
    tbValidator('query', Type.Object({ stamp_type: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/users/:userId/signatures',
    tbValidator('param', Type.Object({ accountId: Type.String(), userId: Type.String() })),
    tbValidator('json', UserSignaturesInformationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/users/:userId/signatures',
    tbValidator('param', Type.Object({ accountId: Type.String(), userId: Type.String() })),
    tbValidator('json', UserSignaturesInformationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/users/:userId/signatures/:signatureId',
    tbValidator(
      'param',
      Type.Object({ accountId: Type.String(), signatureId: Type.String(), userId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/users/:userId/signatures/:signatureId',
    tbValidator(
      'param',
      Type.Object({ accountId: Type.String(), signatureId: Type.String(), userId: Type.String() }),
    ),
    tbValidator('query', Type.Object({ close_existing_signature: Type.Optional(Type.String()) })),
    tbValidator('json', UserSignatureDefinitionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/users/:userId/signatures/:signatureId',
    tbValidator(
      'param',
      Type.Object({ accountId: Type.String(), signatureId: Type.String(), userId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/users/:userId/signatures/:signatureId/:imageType',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String(),
        imageType: Type.String(),
        signatureId: Type.String(),
        userId: Type.String(),
      }),
    ),
    tbValidator('query', Type.Object({ include_chrome: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/users/:userId/signatures/:signatureId/:imageType',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String(),
        imageType: Type.String(),
        signatureId: Type.String(),
        userId: Type.String(),
      }),
    ),
    tbValidator('query', Type.Object({ transparent_png: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/users/:userId/signatures/:signatureId/:imageType',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String(),
        imageType: Type.String(),
        signatureId: Type.String(),
        userId: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/views/console',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    tbValidator('json', ConsoleViewRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/watermark',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/watermark',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    tbValidator('json', WatermarkSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/watermark/preview',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    tbValidator('json', WatermarkSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/workspaces',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/workspaces',
    tbValidator('param', Type.Object({ accountId: Type.String() })),
    tbValidator('json', WorkspaceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/workspaces/:workspaceId',
    tbValidator('param', Type.Object({ accountId: Type.String(), workspaceId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/workspaces/:workspaceId',
    tbValidator('param', Type.Object({ accountId: Type.String(), workspaceId: Type.String() })),
    tbValidator('json', WorkspaceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/workspaces/:workspaceId',
    tbValidator('param', Type.Object({ accountId: Type.String(), workspaceId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/workspaces/:workspaceId/folders/:folderId',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String(),
        folderId: Type.String(),
        workspaceId: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        count: Type.Optional(Type.String()),
        include_files: Type.Optional(Type.String()),
        include_sub_folders: Type.Optional(Type.String()),
        include_thumbnails: Type.Optional(Type.String()),
        include_user_detail: Type.Optional(Type.String()),
        start_position: Type.Optional(Type.String()),
        workspace_user_id: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/accounts/:accountId/workspaces/:workspaceId/folders/:folderId',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String(),
        folderId: Type.String(),
        workspaceId: Type.String(),
      }),
    ),
    tbValidator('json', WorkspaceItemListSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2.1/accounts/:accountId/workspaces/:workspaceId/folders/:folderId/files',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String(),
        folderId: Type.String(),
        workspaceId: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/workspaces/:workspaceId/folders/:folderId/files/:fileId',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String(),
        fileId: Type.String(),
        folderId: Type.String(),
        workspaceId: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        is_download: Type.Optional(Type.String()),
        pdf_version: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/accounts/:accountId/workspaces/:workspaceId/folders/:folderId/files/:fileId',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String(),
        fileId: Type.String(),
        folderId: Type.String(),
        workspaceId: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/accounts/:accountId/workspaces/:workspaceId/folders/:folderId/files/:fileId/pages',
    tbValidator(
      'param',
      Type.Object({
        accountId: Type.String(),
        fileId: Type.String(),
        folderId: Type.String(),
        workspaceId: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        count: Type.Optional(Type.String()),
        dpi: Type.Optional(Type.String()),
        max_height: Type.Optional(Type.String()),
        max_width: Type.Optional(Type.String()),
        start_position: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2.1/billing_plans', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2.1/billing_plans/:billingPlanId',
    tbValidator('param', Type.Object({ billingPlanId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/current_user/notary',
    tbValidator('query', Type.Object({ include_jurisdictions: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/v2.1/current_user/notary', tbValidator('json', NotarySchema), (c) => { throw new Error('Not implemented') })
  .post('/v2.1/current_user/notary', tbValidator('json', NotarySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v2.1/current_user/notary/journals',
    tbValidator(
      'query',
      Type.Object({
        count: Type.Optional(Type.String()),
        search_text: Type.Optional(Type.String()),
        start_position: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2.1/current_user/notary/jurisdictions', (c) => { throw new Error('Not implemented') })
  .post(
    '/v2.1/current_user/notary/jurisdictions',
    tbValidator('json', NotaryJurisdictionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2.1/current_user/notary/jurisdictions/:jurisdictionId',
    tbValidator('param', Type.Object({ jurisdictionId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2.1/current_user/notary/jurisdictions/:jurisdictionId',
    tbValidator('param', Type.Object({ jurisdictionId: Type.String() })),
    tbValidator('json', NotaryJurisdictionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2.1/current_user/notary/jurisdictions/:jurisdictionId',
    tbValidator('param', Type.Object({ jurisdictionId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2.1/current_user/password_rules', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2.1/diagnostics/request_logs',
    tbValidator('query', Type.Object({ encoding: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v2.1/diagnostics/request_logs', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2.1/diagnostics/request_logs/:requestLogId',
    tbValidator('param', Type.Object({ requestLogId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2.1/diagnostics/settings', (c) => { throw new Error('Not implemented') })
  .put(
    '/v2.1/diagnostics/settings',
    tbValidator('json', DiagnosticsSettingsInformationSchema),
    (c) => { throw new Error('Not implemented') },
  )
