import { Hono } from 'hono'
import {
  getV1EmailConfigurationSetsHandler,
  postV1EmailConfigurationSetsHandler,
  getV1EmailConfigurationSetsConfigurationSetNameEventDestinationsHandler,
  postV1EmailConfigurationSetsConfigurationSetNameEventDestinationsHandler,
  getV1EmailDedicatedIpPoolsHandler,
  postV1EmailDedicatedIpPoolsHandler,
  postV1EmailDeliverabilityDashboardTestHandler,
  getV1EmailIdentitiesHandler,
  postV1EmailIdentitiesHandler,
  getV1EmailConfigurationSetsConfigurationSetNameHandler,
  deleteV1EmailConfigurationSetsConfigurationSetNameHandler,
  putV1EmailConfigurationSetsConfigurationSetNameEventDestinationsEventDestinationNameHandler,
  deleteV1EmailConfigurationSetsConfigurationSetNameEventDestinationsEventDestinationNameHandler,
  deleteV1EmailDedicatedIpPoolsPoolNameHandler,
  getV1EmailIdentitiesEmailIdentityHandler,
  deleteV1EmailIdentitiesEmailIdentityHandler,
  getV1EmailAccountHandler,
  getV1EmailDeliverabilityDashboardBlacklistReportBlacklistItemNamesHandler,
  getV1EmailDedicatedIpsIPHandler,
  getV1EmailDedicatedIpsHandler,
  getV1EmailDeliverabilityDashboardHandler,
  putV1EmailDeliverabilityDashboardHandler,
  getV1EmailDeliverabilityDashboardTestReportsReportIdHandler,
  getV1EmailDeliverabilityDashboardCampaignsCampaignIdHandler,
  getV1EmailDeliverabilityDashboardStatisticsReportDomainStartDateEndDateHandler,
  getV1EmailDeliverabilityDashboardTestReportsHandler,
  getV1EmailDeliverabilityDashboardDomainsSubscribedDomainCampaignsStartDateEndDateHandler,
  getV1EmailTagsResourceArnHandler,
  putV1EmailAccountDedicatedIpsWarmupHandler,
  putV1EmailAccountSendingHandler,
  putV1EmailConfigurationSetsConfigurationSetNameDeliveryOptionsHandler,
  putV1EmailConfigurationSetsConfigurationSetNameReputationOptionsHandler,
  putV1EmailConfigurationSetsConfigurationSetNameSendingHandler,
  putV1EmailConfigurationSetsConfigurationSetNameTrackingOptionsHandler,
  putV1EmailDedicatedIpsIPPoolHandler,
  putV1EmailDedicatedIpsIPWarmupHandler,
  putV1EmailIdentitiesEmailIdentityDkimHandler,
  putV1EmailIdentitiesEmailIdentityFeedbackHandler,
  putV1EmailIdentitiesEmailIdentityMailFromHandler,
  postV1EmailOutboundEmailsHandler,
  postV1EmailTagsHandler,
  deleteV1EmailTagsResourceArnTagKeysHandler,
} from '../routes'

export const v1Handler = new Hono()
  .get(
    '/v1/email/configuration-sets',
    getV1EmailConfigurationSetsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/email/configuration-sets',
    postV1EmailConfigurationSetsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/email/configuration-sets/:ConfigurationSetName/event-destinations',
    getV1EmailConfigurationSetsConfigurationSetNameEventDestinationsHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/email/configuration-sets/:ConfigurationSetName/event-destinations',
    postV1EmailConfigurationSetsConfigurationSetNameEventDestinationsHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/email/dedicated-ip-pools',
    getV1EmailDedicatedIpPoolsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/email/dedicated-ip-pools',
    postV1EmailDedicatedIpPoolsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/email/deliverability-dashboard/test',
    postV1EmailDeliverabilityDashboardTestHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/email/identities',
    getV1EmailIdentitiesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/email/identities',
    postV1EmailIdentitiesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/email/configuration-sets/:ConfigurationSetName',
    getV1EmailConfigurationSetsConfigurationSetNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/email/configuration-sets/:ConfigurationSetName',
    deleteV1EmailConfigurationSetsConfigurationSetNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/email/configuration-sets/:ConfigurationSetName/event-destinations/:EventDestinationName',
    putV1EmailConfigurationSetsConfigurationSetNameEventDestinationsEventDestinationNameHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v1/email/configuration-sets/:ConfigurationSetName/event-destinations/:EventDestinationName',
    deleteV1EmailConfigurationSetsConfigurationSetNameEventDestinationsEventDestinationNameHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v1/email/dedicated-ip-pools/:PoolName',
    deleteV1EmailDedicatedIpPoolsPoolNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/email/identities/:EmailIdentity',
    getV1EmailIdentitiesEmailIdentityHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/email/identities/:EmailIdentity',
    deleteV1EmailIdentitiesEmailIdentityHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/email/account',
    getV1EmailAccountHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/email/deliverability-dashboard/blacklist-report#BlacklistItemNames',
    getV1EmailDeliverabilityDashboardBlacklistReportBlacklistItemNamesHandler(
      async (c, { query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/email/dedicated-ips/:IP',
    getV1EmailDedicatedIpsIPHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/email/dedicated-ips',
    getV1EmailDedicatedIpsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/email/deliverability-dashboard',
    getV1EmailDeliverabilityDashboardHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/email/deliverability-dashboard',
    putV1EmailDeliverabilityDashboardHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/email/deliverability-dashboard/test-reports/:ReportId',
    getV1EmailDeliverabilityDashboardTestReportsReportIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/email/deliverability-dashboard/campaigns/:CampaignId',
    getV1EmailDeliverabilityDashboardCampaignsCampaignIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/email/deliverability-dashboard/statistics-report/:Domain#StartDate&EndDate',
    getV1EmailDeliverabilityDashboardStatisticsReportDomainStartDateEndDateHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/email/deliverability-dashboard/test-reports',
    getV1EmailDeliverabilityDashboardTestReportsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/email/deliverability-dashboard/domains/:SubscribedDomain/campaigns#StartDate&EndDate',
    getV1EmailDeliverabilityDashboardDomainsSubscribedDomainCampaignsStartDateEndDateHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/email/tags#ResourceArn',
    getV1EmailTagsResourceArnHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/email/account/dedicated-ips/warmup',
    putV1EmailAccountDedicatedIpsWarmupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/email/account/sending',
    putV1EmailAccountSendingHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/email/configuration-sets/:ConfigurationSetName/delivery-options',
    putV1EmailConfigurationSetsConfigurationSetNameDeliveryOptionsHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/v1/email/configuration-sets/:ConfigurationSetName/reputation-options',
    putV1EmailConfigurationSetsConfigurationSetNameReputationOptionsHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/v1/email/configuration-sets/:ConfigurationSetName/sending',
    putV1EmailConfigurationSetsConfigurationSetNameSendingHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/v1/email/configuration-sets/:ConfigurationSetName/tracking-options',
    putV1EmailConfigurationSetsConfigurationSetNameTrackingOptionsHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/v1/email/dedicated-ips/:IP/pool',
    putV1EmailDedicatedIpsIPPoolHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/email/dedicated-ips/:IP/warmup',
    putV1EmailDedicatedIpsIPWarmupHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/email/identities/:EmailIdentity/dkim',
    putV1EmailIdentitiesEmailIdentityDkimHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/email/identities/:EmailIdentity/feedback',
    putV1EmailIdentitiesEmailIdentityFeedbackHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/email/identities/:EmailIdentity/mail-from',
    putV1EmailIdentitiesEmailIdentityMailFromHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/email/outbound-emails',
    postV1EmailOutboundEmailsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/email/tags',
    postV1EmailTagsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/email/tags#ResourceArn&TagKeys',
    deleteV1EmailTagsResourceArnTagKeysHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
