import { Hono } from 'hono'
import {
  getManagementAccountSummariesHandler,
  getManagementAccountsHandler,
  getManagementAccountsAccountIdEntityUserLinksHandler,
  postManagementAccountsAccountIdEntityUserLinksHandler,
  putManagementAccountsAccountIdEntityUserLinksLinkIdHandler,
  deleteManagementAccountsAccountIdEntityUserLinksLinkIdHandler,
  getManagementAccountsAccountIdFiltersHandler,
  postManagementAccountsAccountIdFiltersHandler,
  getManagementAccountsAccountIdFiltersFilterIdHandler,
  putManagementAccountsAccountIdFiltersFilterIdHandler,
  deleteManagementAccountsAccountIdFiltersFilterIdHandler,
  patchManagementAccountsAccountIdFiltersFilterIdHandler,
  getManagementAccountsAccountIdWebpropertiesHandler,
  postManagementAccountsAccountIdWebpropertiesHandler,
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdHandler,
  putManagementAccountsAccountIdWebpropertiesWebPropertyIdHandler,
  patchManagementAccountsAccountIdWebpropertiesWebPropertyIdHandler,
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesHandler,
  postManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesCustomDataSourceIdDeleteUploadDataHandler,
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesCustomDataSourceIdUploadsHandler,
  postManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesCustomDataSourceIdUploadsHandler,
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesCustomDataSourceIdUploadsUploadIdHandler,
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensionsHandler,
  postManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensionsHandler,
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensionsCustomDimensionIdHandler,
  putManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensionsCustomDimensionIdHandler,
  patchManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensionsCustomDimensionIdHandler,
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetricsHandler,
  postManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetricsHandler,
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetricsCustomMetricIdHandler,
  putManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetricsCustomMetricIdHandler,
  patchManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetricsCustomMetricIdHandler,
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksHandler,
  postManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksHandler,
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksWebPropertyAdWordsLinkIdHandler,
  putManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksWebPropertyAdWordsLinkIdHandler,
  deleteManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksWebPropertyAdWordsLinkIdHandler,
  patchManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksWebPropertyAdWordsLinkIdHandler,
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityUserLinksHandler,
  postManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityUserLinksHandler,
  putManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityUserLinksLinkIdHandler,
  deleteManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityUserLinksLinkIdHandler,
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesHandler,
  postManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesHandler,
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdHandler,
  putManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdHandler,
  deleteManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdHandler,
  patchManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdHandler,
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdEntityUserLinksHandler,
  postManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdEntityUserLinksHandler,
  putManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdEntityUserLinksLinkIdHandler,
  deleteManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdEntityUserLinksLinkIdHandler,
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsHandler,
  postManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsHandler,
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsExperimentIdHandler,
  putManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsExperimentIdHandler,
  deleteManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsExperimentIdHandler,
  patchManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsExperimentIdHandler,
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoalsHandler,
  postManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoalsHandler,
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoalsGoalIdHandler,
  putManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoalsGoalIdHandler,
  patchManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoalsGoalIdHandler,
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksHandler,
  postManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksHandler,
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksLinkIdHandler,
  putManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksLinkIdHandler,
  deleteManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksLinkIdHandler,
  patchManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksLinkIdHandler,
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdUnsampledReportsHandler,
  postManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdUnsampledReportsHandler,
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdUnsampledReportsUnsampledReportIdHandler,
  deleteManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdUnsampledReportsUnsampledReportIdHandler,
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesHandler,
  postManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesHandler,
  getManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesRemarketingAudienceIdHandler,
  putManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesRemarketingAudienceIdHandler,
  deleteManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesRemarketingAudienceIdHandler,
  patchManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesRemarketingAudienceIdHandler,
  postManagementClientIdHashClientIdHandler,
  getManagementSegmentsHandler,
} from '../routes'

export const managementHandler = new Hono()
  .get(
    '/management/accountSummaries',
    getManagementAccountSummariesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/management/accounts',
    getManagementAccountsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/management/accounts/:accountId/entityUserLinks',
    getManagementAccountsAccountIdEntityUserLinksHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/management/accounts/:accountId/entityUserLinks',
    postManagementAccountsAccountIdEntityUserLinksHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/management/accounts/:accountId/entityUserLinks/:linkId',
    putManagementAccountsAccountIdEntityUserLinksLinkIdHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/management/accounts/:accountId/entityUserLinks/:linkId',
    deleteManagementAccountsAccountIdEntityUserLinksLinkIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/management/accounts/:accountId/filters',
    getManagementAccountsAccountIdFiltersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/management/accounts/:accountId/filters',
    postManagementAccountsAccountIdFiltersHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/management/accounts/:accountId/filters/:filterId',
    getManagementAccountsAccountIdFiltersFilterIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/management/accounts/:accountId/filters/:filterId',
    putManagementAccountsAccountIdFiltersFilterIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/management/accounts/:accountId/filters/:filterId',
    deleteManagementAccountsAccountIdFiltersFilterIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/management/accounts/:accountId/filters/:filterId',
    patchManagementAccountsAccountIdFiltersFilterIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/management/accounts/:accountId/webproperties',
    getManagementAccountsAccountIdWebpropertiesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/management/accounts/:accountId/webproperties',
    postManagementAccountsAccountIdWebpropertiesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/management/accounts/:accountId/webproperties/:webPropertyId',
    getManagementAccountsAccountIdWebpropertiesWebPropertyIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/management/accounts/:accountId/webproperties/:webPropertyId',
    putManagementAccountsAccountIdWebpropertiesWebPropertyIdHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/management/accounts/:accountId/webproperties/:webPropertyId',
    patchManagementAccountsAccountIdWebpropertiesWebPropertyIdHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/management/accounts/:accountId/webproperties/:webPropertyId/customDataSources',
    getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/management/accounts/:accountId/webproperties/:webPropertyId/customDataSources/:customDataSourceId/deleteUploadData',
    postManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesCustomDataSourceIdDeleteUploadDataHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/management/accounts/:accountId/webproperties/:webPropertyId/customDataSources/:customDataSourceId/uploads',
    getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesCustomDataSourceIdUploadsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/management/accounts/:accountId/webproperties/:webPropertyId/customDataSources/:customDataSourceId/uploads',
    postManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesCustomDataSourceIdUploadsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/management/accounts/:accountId/webproperties/:webPropertyId/customDataSources/:customDataSourceId/uploads/:uploadId',
    getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesCustomDataSourceIdUploadsUploadIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/management/accounts/:accountId/webproperties/:webPropertyId/customDimensions',
    getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensionsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/management/accounts/:accountId/webproperties/:webPropertyId/customDimensions',
    postManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensionsHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/management/accounts/:accountId/webproperties/:webPropertyId/customDimensions/:customDimensionId',
    getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensionsCustomDimensionIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/management/accounts/:accountId/webproperties/:webPropertyId/customDimensions/:customDimensionId',
    putManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensionsCustomDimensionIdHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/management/accounts/:accountId/webproperties/:webPropertyId/customDimensions/:customDimensionId',
    patchManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensionsCustomDimensionIdHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/management/accounts/:accountId/webproperties/:webPropertyId/customMetrics',
    getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetricsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/management/accounts/:accountId/webproperties/:webPropertyId/customMetrics',
    postManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetricsHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/management/accounts/:accountId/webproperties/:webPropertyId/customMetrics/:customMetricId',
    getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetricsCustomMetricIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/management/accounts/:accountId/webproperties/:webPropertyId/customMetrics/:customMetricId',
    putManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetricsCustomMetricIdHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/management/accounts/:accountId/webproperties/:webPropertyId/customMetrics/:customMetricId',
    patchManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetricsCustomMetricIdHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/management/accounts/:accountId/webproperties/:webPropertyId/entityAdWordsLinks',
    getManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/management/accounts/:accountId/webproperties/:webPropertyId/entityAdWordsLinks',
    postManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/management/accounts/:accountId/webproperties/:webPropertyId/entityAdWordsLinks/:webPropertyAdWordsLinkId',
    getManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksWebPropertyAdWordsLinkIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/management/accounts/:accountId/webproperties/:webPropertyId/entityAdWordsLinks/:webPropertyAdWordsLinkId',
    putManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksWebPropertyAdWordsLinkIdHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/management/accounts/:accountId/webproperties/:webPropertyId/entityAdWordsLinks/:webPropertyAdWordsLinkId',
    deleteManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksWebPropertyAdWordsLinkIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/management/accounts/:accountId/webproperties/:webPropertyId/entityAdWordsLinks/:webPropertyAdWordsLinkId',
    patchManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksWebPropertyAdWordsLinkIdHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/management/accounts/:accountId/webproperties/:webPropertyId/entityUserLinks',
    getManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityUserLinksHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/management/accounts/:accountId/webproperties/:webPropertyId/entityUserLinks',
    postManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityUserLinksHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/management/accounts/:accountId/webproperties/:webPropertyId/entityUserLinks/:linkId',
    putManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityUserLinksLinkIdHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/management/accounts/:accountId/webproperties/:webPropertyId/entityUserLinks/:linkId',
    deleteManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityUserLinksLinkIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/management/accounts/:accountId/webproperties/:webPropertyId/profiles',
    getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/management/accounts/:accountId/webproperties/:webPropertyId/profiles',
    postManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/management/accounts/:accountId/webproperties/:webPropertyId/profiles/:profileId',
    getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/management/accounts/:accountId/webproperties/:webPropertyId/profiles/:profileId',
    putManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/management/accounts/:accountId/webproperties/:webPropertyId/profiles/:profileId',
    deleteManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/management/accounts/:accountId/webproperties/:webPropertyId/profiles/:profileId',
    patchManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/management/accounts/:accountId/webproperties/:webPropertyId/profiles/:profileId/entityUserLinks',
    getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdEntityUserLinksHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/management/accounts/:accountId/webproperties/:webPropertyId/profiles/:profileId/entityUserLinks',
    postManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdEntityUserLinksHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/management/accounts/:accountId/webproperties/:webPropertyId/profiles/:profileId/entityUserLinks/:linkId',
    putManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdEntityUserLinksLinkIdHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/management/accounts/:accountId/webproperties/:webPropertyId/profiles/:profileId/entityUserLinks/:linkId',
    deleteManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdEntityUserLinksLinkIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/management/accounts/:accountId/webproperties/:webPropertyId/profiles/:profileId/experiments',
    getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/management/accounts/:accountId/webproperties/:webPropertyId/profiles/:profileId/experiments',
    postManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/management/accounts/:accountId/webproperties/:webPropertyId/profiles/:profileId/experiments/:experimentId',
    getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsExperimentIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/management/accounts/:accountId/webproperties/:webPropertyId/profiles/:profileId/experiments/:experimentId',
    putManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsExperimentIdHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/management/accounts/:accountId/webproperties/:webPropertyId/profiles/:profileId/experiments/:experimentId',
    deleteManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsExperimentIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/management/accounts/:accountId/webproperties/:webPropertyId/profiles/:profileId/experiments/:experimentId',
    patchManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsExperimentIdHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/management/accounts/:accountId/webproperties/:webPropertyId/profiles/:profileId/goals',
    getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoalsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/management/accounts/:accountId/webproperties/:webPropertyId/profiles/:profileId/goals',
    postManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoalsHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/management/accounts/:accountId/webproperties/:webPropertyId/profiles/:profileId/goals/:goalId',
    getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoalsGoalIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/management/accounts/:accountId/webproperties/:webPropertyId/profiles/:profileId/goals/:goalId',
    putManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoalsGoalIdHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/management/accounts/:accountId/webproperties/:webPropertyId/profiles/:profileId/goals/:goalId',
    patchManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoalsGoalIdHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/management/accounts/:accountId/webproperties/:webPropertyId/profiles/:profileId/profileFilterLinks',
    getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/management/accounts/:accountId/webproperties/:webPropertyId/profiles/:profileId/profileFilterLinks',
    postManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/management/accounts/:accountId/webproperties/:webPropertyId/profiles/:profileId/profileFilterLinks/:linkId',
    getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksLinkIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/management/accounts/:accountId/webproperties/:webPropertyId/profiles/:profileId/profileFilterLinks/:linkId',
    putManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksLinkIdHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/management/accounts/:accountId/webproperties/:webPropertyId/profiles/:profileId/profileFilterLinks/:linkId',
    deleteManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksLinkIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/management/accounts/:accountId/webproperties/:webPropertyId/profiles/:profileId/profileFilterLinks/:linkId',
    patchManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksLinkIdHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/management/accounts/:accountId/webproperties/:webPropertyId/profiles/:profileId/unsampledReports',
    getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdUnsampledReportsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/management/accounts/:accountId/webproperties/:webPropertyId/profiles/:profileId/unsampledReports',
    postManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdUnsampledReportsHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/management/accounts/:accountId/webproperties/:webPropertyId/profiles/:profileId/unsampledReports/:unsampledReportId',
    getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdUnsampledReportsUnsampledReportIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/management/accounts/:accountId/webproperties/:webPropertyId/profiles/:profileId/unsampledReports/:unsampledReportId',
    deleteManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdUnsampledReportsUnsampledReportIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/management/accounts/:accountId/webproperties/:webPropertyId/remarketingAudiences',
    getManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/management/accounts/:accountId/webproperties/:webPropertyId/remarketingAudiences',
    postManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/management/accounts/:accountId/webproperties/:webPropertyId/remarketingAudiences/:remarketingAudienceId',
    getManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesRemarketingAudienceIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/management/accounts/:accountId/webproperties/:webPropertyId/remarketingAudiences/:remarketingAudienceId',
    putManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesRemarketingAudienceIdHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/management/accounts/:accountId/webproperties/:webPropertyId/remarketingAudiences/:remarketingAudienceId',
    deleteManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesRemarketingAudienceIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/management/accounts/:accountId/webproperties/:webPropertyId/remarketingAudiences/:remarketingAudienceId',
    patchManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesRemarketingAudienceIdHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/management/clientId:hashClientId',
    postManagementClientIdHashClientIdHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/management/segments',
    getManagementSegmentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
