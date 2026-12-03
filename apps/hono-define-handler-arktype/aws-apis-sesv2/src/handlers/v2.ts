import { Hono } from 'hono'
import {
  postV2EmailMetricsBatchHandler,
  getV2EmailConfigurationSetsHandler,
  postV2EmailConfigurationSetsHandler,
  getV2EmailConfigurationSetsConfigurationSetNameEventDestinationsHandler,
  postV2EmailConfigurationSetsConfigurationSetNameEventDestinationsHandler,
  getV2EmailContactListsContactListNameContactsHandler,
  postV2EmailContactListsContactListNameContactsHandler,
  getV2EmailContactListsHandler,
  postV2EmailContactListsHandler,
  getV2EmailCustomVerificationEmailTemplatesHandler,
  postV2EmailCustomVerificationEmailTemplatesHandler,
  getV2EmailDedicatedIpPoolsHandler,
  postV2EmailDedicatedIpPoolsHandler,
  postV2EmailDeliverabilityDashboardTestHandler,
  getV2EmailIdentitiesHandler,
  postV2EmailIdentitiesHandler,
  putV2EmailIdentitiesEmailIdentityPoliciesPolicyNameHandler,
  postV2EmailIdentitiesEmailIdentityPoliciesPolicyNameHandler,
  deleteV2EmailIdentitiesEmailIdentityPoliciesPolicyNameHandler,
  getV2EmailTemplatesHandler,
  postV2EmailTemplatesHandler,
  getV2EmailImportJobsHandler,
  postV2EmailImportJobsHandler,
  getV2EmailConfigurationSetsConfigurationSetNameHandler,
  deleteV2EmailConfigurationSetsConfigurationSetNameHandler,
  putV2EmailConfigurationSetsConfigurationSetNameEventDestinationsEventDestinationNameHandler,
  deleteV2EmailConfigurationSetsConfigurationSetNameEventDestinationsEventDestinationNameHandler,
  getV2EmailContactListsContactListNameContactsEmailAddressHandler,
  putV2EmailContactListsContactListNameContactsEmailAddressHandler,
  deleteV2EmailContactListsContactListNameContactsEmailAddressHandler,
  getV2EmailContactListsContactListNameHandler,
  putV2EmailContactListsContactListNameHandler,
  deleteV2EmailContactListsContactListNameHandler,
  getV2EmailCustomVerificationEmailTemplatesTemplateNameHandler,
  putV2EmailCustomVerificationEmailTemplatesTemplateNameHandler,
  deleteV2EmailCustomVerificationEmailTemplatesTemplateNameHandler,
  getV2EmailDedicatedIpPoolsPoolNameHandler,
  deleteV2EmailDedicatedIpPoolsPoolNameHandler,
  getV2EmailIdentitiesEmailIdentityHandler,
  deleteV2EmailIdentitiesEmailIdentityHandler,
  getV2EmailTemplatesTemplateNameHandler,
  putV2EmailTemplatesTemplateNameHandler,
  deleteV2EmailTemplatesTemplateNameHandler,
  getV2EmailSuppressionAddressesEmailAddressHandler,
  deleteV2EmailSuppressionAddressesEmailAddressHandler,
  getV2EmailAccountHandler,
  getV2EmailDeliverabilityDashboardBlacklistReportBlacklistItemNamesHandler,
  getV2EmailDedicatedIpsIPHandler,
  getV2EmailDedicatedIpsHandler,
  getV2EmailDeliverabilityDashboardHandler,
  putV2EmailDeliverabilityDashboardHandler,
  getV2EmailDeliverabilityDashboardTestReportsReportIdHandler,
  getV2EmailDeliverabilityDashboardCampaignsCampaignIdHandler,
  getV2EmailDeliverabilityDashboardStatisticsReportDomainStartDateEndDateHandler,
  getV2EmailIdentitiesEmailIdentityPoliciesHandler,
  getV2EmailImportJobsJobIdHandler,
  getV2EmailDeliverabilityDashboardTestReportsHandler,
  getV2EmailDeliverabilityDashboardDomainsSubscribedDomainCampaignsStartDateEndDateHandler,
  postV2EmailVdmRecommendationsHandler,
  getV2EmailSuppressionAddressesHandler,
  putV2EmailSuppressionAddressesHandler,
  getV2EmailTagsResourceArnHandler,
  putV2EmailAccountDedicatedIpsWarmupHandler,
  postV2EmailAccountDetailsHandler,
  putV2EmailAccountSendingHandler,
  putV2EmailAccountSuppressionHandler,
  putV2EmailAccountVdmHandler,
  putV2EmailConfigurationSetsConfigurationSetNameDeliveryOptionsHandler,
  putV2EmailConfigurationSetsConfigurationSetNameReputationOptionsHandler,
  putV2EmailConfigurationSetsConfigurationSetNameSendingHandler,
  putV2EmailConfigurationSetsConfigurationSetNameSuppressionOptionsHandler,
  putV2EmailConfigurationSetsConfigurationSetNameTrackingOptionsHandler,
  putV2EmailConfigurationSetsConfigurationSetNameVdmOptionsHandler,
  putV2EmailDedicatedIpsIPPoolHandler,
  putV2EmailDedicatedIpPoolsPoolNameScalingHandler,
  putV2EmailDedicatedIpsIPWarmupHandler,
  putV2EmailIdentitiesEmailIdentityConfigurationSetHandler,
  putV2EmailIdentitiesEmailIdentityDkimHandler,
  putV2EmailIdentitiesEmailIdentityFeedbackHandler,
  putV2EmailIdentitiesEmailIdentityMailFromHandler,
  postV2EmailOutboundBulkEmailsHandler,
  postV2EmailOutboundCustomVerificationEmailsHandler,
  postV2EmailOutboundEmailsHandler,
  postV2EmailTagsHandler,
  postV2EmailTemplatesTemplateNameRenderHandler,
  deleteV2EmailTagsResourceArnTagKeysHandler,
} from '../routes'

export const v2Handler = new Hono()
  .post(
    '/v2/email/metrics/batch',
    postV2EmailMetricsBatchHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/email/configuration-sets',
    getV2EmailConfigurationSetsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/email/configuration-sets',
    postV2EmailConfigurationSetsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/email/configuration-sets/:ConfigurationSetName/event-destinations',
    getV2EmailConfigurationSetsConfigurationSetNameEventDestinationsHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2/email/configuration-sets/:ConfigurationSetName/event-destinations',
    postV2EmailConfigurationSetsConfigurationSetNameEventDestinationsHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2/email/contact-lists/:ContactListName/contacts',
    getV2EmailContactListsContactListNameContactsHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2/email/contact-lists/:ContactListName/contacts',
    postV2EmailContactListsContactListNameContactsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/email/contact-lists',
    getV2EmailContactListsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/email/contact-lists',
    postV2EmailContactListsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/email/custom-verification-email-templates',
    getV2EmailCustomVerificationEmailTemplatesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/email/custom-verification-email-templates',
    postV2EmailCustomVerificationEmailTemplatesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/email/dedicated-ip-pools',
    getV2EmailDedicatedIpPoolsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/email/dedicated-ip-pools',
    postV2EmailDedicatedIpPoolsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/email/deliverability-dashboard/test',
    postV2EmailDeliverabilityDashboardTestHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/email/identities',
    getV2EmailIdentitiesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/email/identities',
    postV2EmailIdentitiesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/email/identities/:EmailIdentity/policies/:PolicyName',
    putV2EmailIdentitiesEmailIdentityPoliciesPolicyNameHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2/email/identities/:EmailIdentity/policies/:PolicyName',
    postV2EmailIdentitiesEmailIdentityPoliciesPolicyNameHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v2/email/identities/:EmailIdentity/policies/:PolicyName',
    deleteV2EmailIdentitiesEmailIdentityPoliciesPolicyNameHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2/email/templates',
    getV2EmailTemplatesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/email/templates',
    postV2EmailTemplatesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/email/import-jobs',
    getV2EmailImportJobsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/email/import-jobs',
    postV2EmailImportJobsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/email/configuration-sets/:ConfigurationSetName',
    getV2EmailConfigurationSetsConfigurationSetNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/email/configuration-sets/:ConfigurationSetName',
    deleteV2EmailConfigurationSetsConfigurationSetNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/email/configuration-sets/:ConfigurationSetName/event-destinations/:EventDestinationName',
    putV2EmailConfigurationSetsConfigurationSetNameEventDestinationsEventDestinationNameHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v2/email/configuration-sets/:ConfigurationSetName/event-destinations/:EventDestinationName',
    deleteV2EmailConfigurationSetsConfigurationSetNameEventDestinationsEventDestinationNameHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2/email/contact-lists/:ContactListName/contacts/:EmailAddress',
    getV2EmailContactListsContactListNameContactsEmailAddressHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/v2/email/contact-lists/:ContactListName/contacts/:EmailAddress',
    putV2EmailContactListsContactListNameContactsEmailAddressHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v2/email/contact-lists/:ContactListName/contacts/:EmailAddress',
    deleteV2EmailContactListsContactListNameContactsEmailAddressHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2/email/contact-lists/:ContactListName',
    getV2EmailContactListsContactListNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/email/contact-lists/:ContactListName',
    putV2EmailContactListsContactListNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/email/contact-lists/:ContactListName',
    deleteV2EmailContactListsContactListNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/email/custom-verification-email-templates/:TemplateName',
    getV2EmailCustomVerificationEmailTemplatesTemplateNameHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/v2/email/custom-verification-email-templates/:TemplateName',
    putV2EmailCustomVerificationEmailTemplatesTemplateNameHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v2/email/custom-verification-email-templates/:TemplateName',
    deleteV2EmailCustomVerificationEmailTemplatesTemplateNameHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2/email/dedicated-ip-pools/:PoolName',
    getV2EmailDedicatedIpPoolsPoolNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/email/dedicated-ip-pools/:PoolName',
    deleteV2EmailDedicatedIpPoolsPoolNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/email/identities/:EmailIdentity',
    getV2EmailIdentitiesEmailIdentityHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/email/identities/:EmailIdentity',
    deleteV2EmailIdentitiesEmailIdentityHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/email/templates/:TemplateName',
    getV2EmailTemplatesTemplateNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/email/templates/:TemplateName',
    putV2EmailTemplatesTemplateNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/email/templates/:TemplateName',
    deleteV2EmailTemplatesTemplateNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/email/suppression/addresses/:EmailAddress',
    getV2EmailSuppressionAddressesEmailAddressHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/email/suppression/addresses/:EmailAddress',
    deleteV2EmailSuppressionAddressesEmailAddressHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/email/account',
    getV2EmailAccountHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/email/deliverability-dashboard/blacklist-report#BlacklistItemNames',
    getV2EmailDeliverabilityDashboardBlacklistReportBlacklistItemNamesHandler(
      async (c, { query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2/email/dedicated-ips/:IP',
    getV2EmailDedicatedIpsIPHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/email/dedicated-ips',
    getV2EmailDedicatedIpsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/email/deliverability-dashboard',
    getV2EmailDeliverabilityDashboardHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/email/deliverability-dashboard',
    putV2EmailDeliverabilityDashboardHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/email/deliverability-dashboard/test-reports/:ReportId',
    getV2EmailDeliverabilityDashboardTestReportsReportIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/email/deliverability-dashboard/campaigns/:CampaignId',
    getV2EmailDeliverabilityDashboardCampaignsCampaignIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/email/deliverability-dashboard/statistics-report/:Domain#StartDate&EndDate',
    getV2EmailDeliverabilityDashboardStatisticsReportDomainStartDateEndDateHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2/email/identities/:EmailIdentity/policies',
    getV2EmailIdentitiesEmailIdentityPoliciesHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/email/import-jobs/:JobId',
    getV2EmailImportJobsJobIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/email/deliverability-dashboard/test-reports',
    getV2EmailDeliverabilityDashboardTestReportsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/email/deliverability-dashboard/domains/:SubscribedDomain/campaigns#StartDate&EndDate',
    getV2EmailDeliverabilityDashboardDomainsSubscribedDomainCampaignsStartDateEndDateHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2/email/vdm/recommendations',
    postV2EmailVdmRecommendationsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/email/suppression/addresses',
    getV2EmailSuppressionAddressesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/email/suppression/addresses',
    putV2EmailSuppressionAddressesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/email/tags#ResourceArn',
    getV2EmailTagsResourceArnHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/email/account/dedicated-ips/warmup',
    putV2EmailAccountDedicatedIpsWarmupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/email/account/details',
    postV2EmailAccountDetailsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/email/account/sending',
    putV2EmailAccountSendingHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/email/account/suppression',
    putV2EmailAccountSuppressionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/email/account/vdm',
    putV2EmailAccountVdmHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/email/configuration-sets/:ConfigurationSetName/delivery-options',
    putV2EmailConfigurationSetsConfigurationSetNameDeliveryOptionsHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/v2/email/configuration-sets/:ConfigurationSetName/reputation-options',
    putV2EmailConfigurationSetsConfigurationSetNameReputationOptionsHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/v2/email/configuration-sets/:ConfigurationSetName/sending',
    putV2EmailConfigurationSetsConfigurationSetNameSendingHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/v2/email/configuration-sets/:ConfigurationSetName/suppression-options',
    putV2EmailConfigurationSetsConfigurationSetNameSuppressionOptionsHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/v2/email/configuration-sets/:ConfigurationSetName/tracking-options',
    putV2EmailConfigurationSetsConfigurationSetNameTrackingOptionsHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/v2/email/configuration-sets/:ConfigurationSetName/vdm-options',
    putV2EmailConfigurationSetsConfigurationSetNameVdmOptionsHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/v2/email/dedicated-ips/:IP/pool',
    putV2EmailDedicatedIpsIPPoolHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/email/dedicated-ip-pools/:PoolName/scaling',
    putV2EmailDedicatedIpPoolsPoolNameScalingHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/email/dedicated-ips/:IP/warmup',
    putV2EmailDedicatedIpsIPWarmupHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/email/identities/:EmailIdentity/configuration-set',
    putV2EmailIdentitiesEmailIdentityConfigurationSetHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/v2/email/identities/:EmailIdentity/dkim',
    putV2EmailIdentitiesEmailIdentityDkimHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/email/identities/:EmailIdentity/feedback',
    putV2EmailIdentitiesEmailIdentityFeedbackHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/email/identities/:EmailIdentity/mail-from',
    putV2EmailIdentitiesEmailIdentityMailFromHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/email/outbound-bulk-emails',
    postV2EmailOutboundBulkEmailsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/email/outbound-custom-verification-emails',
    postV2EmailOutboundCustomVerificationEmailsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/email/outbound-emails',
    postV2EmailOutboundEmailsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/email/tags',
    postV2EmailTagsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/email/templates/:TemplateName/render',
    postV2EmailTemplatesTemplateNameRenderHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/email/tags#ResourceArn&TagKeys',
    deleteV2EmailTagsResourceArnTagKeysHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
