import { Hono } from 'hono'
import {
  getTargetsIndexHandler,
  postTargetsIndexHandler,
  postTargetsActivateIndexHandler,
  getTargetsAllAverageFixTimeIndexHandler,
  getTargetsAllNeedsAttentionPieIndexHandler,
  getTargetsAllNeedsAttentionTopIndexHandler,
  getTargetsAllRiskTrendIndexHandler,
  getTargetsAllScansIndexHandler,
  getTargetsAllScheduledscansExpandedIndexHandler,
  getTargetsAllSeverityTrendIndexHandler,
  getTargetsAllTopVulnsIndexHandler,
  postTargetsArchiveIndexHandler,
  postTargetsArchivedIndexHandler,
  getTargetsIdIndexHandler,
  putTargetsIdIndexHandler,
  deleteTargetsIdIndexHandler,
  patchTargetsIdIndexHandler,
  getTargetsTargetIdAssetsIndexHandler,
  postTargetsTargetIdAssetsIndexHandler,
  getTargetsTargetIdAssetsIdIndexHandler,
  putTargetsTargetIdAssetsIdIndexHandler,
  deleteTargetsTargetIdAssetsIdIndexHandler,
  patchTargetsTargetIdAssetsIdIndexHandler,
  postTargetsTargetIdAssetsIdVerifyIndexHandler,
  getTargetsTargetIdAverageFixTimeIndexHandler,
  getTargetsTargetIdEventsIndexHandler,
  getTargetsTargetIdEventsIdIndexHandler,
  getTargetsTargetIdFindingsIndexHandler,
  postTargetsTargetIdFindingsBulkReportIndexHandler,
  postTargetsTargetIdFindingsBulkRetestIndexHandler,
  patchTargetsTargetIdFindingsBulkUpdateIndexHandler,
  getTargetsTargetIdFindingsReportIndexHandler,
  getTargetsTargetIdFindingsIdIndexHandler,
  putTargetsTargetIdFindingsIdIndexHandler,
  patchTargetsTargetIdFindingsIdIndexHandler,
  getTargetsTargetIdFindingsIdIntegrationsJiraCloudIndexHandler,
  putTargetsTargetIdFindingsIdIntegrationsJiraCloudIndexHandler,
  patchTargetsTargetIdFindingsIdIntegrationsJiraCloudIndexHandler,
  getTargetsTargetIdFindingsIdIntegrationsJiraServerIndexHandler,
  putTargetsTargetIdFindingsIdIntegrationsJiraServerIndexHandler,
  patchTargetsTargetIdFindingsIdIntegrationsJiraServerIndexHandler,
  getTargetsTargetIdFindingsIdLogIndexHandler,
  postTargetsTargetIdFindingsIdRetestIndexHandler,
  getTargetsTargetIdIntegrationsIndexHandler,
  getTargetsTargetIdIntegrationsJiraCloudIndexHandler,
  putTargetsTargetIdIntegrationsJiraCloudIndexHandler,
  patchTargetsTargetIdIntegrationsJiraCloudIndexHandler,
  getTargetsTargetIdIntegrationsJiraServerIndexHandler,
  putTargetsTargetIdIntegrationsJiraServerIndexHandler,
  patchTargetsTargetIdIntegrationsJiraServerIndexHandler,
  getTargetsTargetIdIntegrationsSlackIndexHandler,
  putTargetsTargetIdIntegrationsSlackIndexHandler,
  patchTargetsTargetIdIntegrationsSlackIndexHandler,
  getTargetsTargetIdKeysIndexHandler,
  postTargetsTargetIdKeysIndexHandler,
  getTargetsTargetIdKeysIdIndexHandler,
  deleteTargetsTargetIdKeysIdIndexHandler,
  getTargetsTargetIdRiskTrendIndexHandler,
  postTargetsTargetIdScanNowIndexHandler,
  getTargetsTargetIdScansIndexHandler,
  getTargetsTargetIdScansDatesIndexHandler,
  getTargetsTargetIdScansRetrievePageIndexHandler,
  getTargetsTargetIdScansIdIndexHandler,
  postTargetsTargetIdScansIdCancelIndexHandler,
  getTargetsTargetIdScansIdEndpointsIndexHandler,
  getTargetsTargetIdScansIdReportIndexHandler,
  getTargetsTargetIdScansIdReportDefaultIndexHandler,
  getTargetsTargetIdScansIdReportOwaspIndexHandler,
  getTargetsTargetIdScansIdReportPciIndexHandler,
  getTargetsTargetIdScheduledscansIndexHandler,
  postTargetsTargetIdScheduledscansIndexHandler,
  getTargetsTargetIdScheduledscansExpandedIndexHandler,
  getTargetsTargetIdScheduledscansIdIndexHandler,
  putTargetsTargetIdScheduledscansIdIndexHandler,
  deleteTargetsTargetIdScheduledscansIdIndexHandler,
  patchTargetsTargetIdScheduledscansIdIndexHandler,
  getTargetsTargetIdSeverityTrendIndexHandler,
  getTargetsTargetIdSiteIndexHandler,
  putTargetsTargetIdSiteIndexHandler,
  patchTargetsTargetIdSiteIndexHandler,
  postTargetsTargetIdSiteVerifyIndexHandler,
  getTargetsTargetIdTopVulnsIndexHandler,
  getTargetsTargetIdWebhooksIndexHandler,
  postTargetsTargetIdWebhooksIndexHandler,
  getTargetsTargetIdWebhooksIdIndexHandler,
  putTargetsTargetIdWebhooksIdIndexHandler,
  deleteTargetsTargetIdWebhooksIdIndexHandler,
  patchTargetsTargetIdWebhooksIdIndexHandler,
} from '../routes'

export const targetsHandler = new Hono()
  .get(
    '/targets/',
    getTargetsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/targets/',
    postTargetsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/targets/activate/',
    postTargetsActivateIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/targets/all/average_fix_time/',
    getTargetsAllAverageFixTimeIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/targets/all/needs_attention_pie/',
    getTargetsAllNeedsAttentionPieIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/targets/all/needs_attention_top/',
    getTargetsAllNeedsAttentionTopIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/targets/all/risk_trend/',
    getTargetsAllRiskTrendIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/targets/all/scans/',
    getTargetsAllScansIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/targets/all/scheduledscans/expanded/',
    getTargetsAllScheduledscansExpandedIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/targets/all/severity_trend/',
    getTargetsAllSeverityTrendIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/targets/all/top_vulns/',
    getTargetsAllTopVulnsIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/targets/archive/',
    postTargetsArchiveIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/targets/archived/',
    postTargetsArchivedIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/targets/:id/',
    getTargetsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/targets/:id/',
    putTargetsIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/targets/:id/',
    deleteTargetsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/targets/:id/',
    patchTargetsIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/targets/:target_id/assets/',
    getTargetsTargetIdAssetsIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/targets/:target_id/assets/',
    postTargetsTargetIdAssetsIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/targets/:target_id/assets/:id/',
    getTargetsTargetIdAssetsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/targets/:target_id/assets/:id/',
    putTargetsTargetIdAssetsIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/targets/:target_id/assets/:id/',
    deleteTargetsTargetIdAssetsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/targets/:target_id/assets/:id/',
    patchTargetsTargetIdAssetsIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/targets/:target_id/assets/:id/verify/',
    postTargetsTargetIdAssetsIdVerifyIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/targets/:target_id/average_fix_time/',
    getTargetsTargetIdAverageFixTimeIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/targets/:target_id/events/',
    getTargetsTargetIdEventsIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/targets/:target_id/events/:id/',
    getTargetsTargetIdEventsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/targets/:target_id/findings/',
    getTargetsTargetIdFindingsIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/targets/:target_id/findings/bulk/report/',
    postTargetsTargetIdFindingsBulkReportIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/targets/:target_id/findings/bulk/retest/',
    postTargetsTargetIdFindingsBulkRetestIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/targets/:target_id/findings/bulk/update/',
    patchTargetsTargetIdFindingsBulkUpdateIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/targets/:target_id/findings/report/',
    getTargetsTargetIdFindingsReportIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/targets/:target_id/findings/:id/',
    getTargetsTargetIdFindingsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/targets/:target_id/findings/:id/',
    putTargetsTargetIdFindingsIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/targets/:target_id/findings/:id/',
    patchTargetsTargetIdFindingsIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/targets/:target_id/findings/:id/integrations/jira-cloud/',
    getTargetsTargetIdFindingsIdIntegrationsJiraCloudIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/targets/:target_id/findings/:id/integrations/jira-cloud/',
    putTargetsTargetIdFindingsIdIntegrationsJiraCloudIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/targets/:target_id/findings/:id/integrations/jira-cloud/',
    patchTargetsTargetIdFindingsIdIntegrationsJiraCloudIndexHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/targets/:target_id/findings/:id/integrations/jira-server/',
    getTargetsTargetIdFindingsIdIntegrationsJiraServerIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/targets/:target_id/findings/:id/integrations/jira-server/',
    putTargetsTargetIdFindingsIdIntegrationsJiraServerIndexHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/targets/:target_id/findings/:id/integrations/jira-server/',
    patchTargetsTargetIdFindingsIdIntegrationsJiraServerIndexHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/targets/:target_id/findings/:id/log/',
    getTargetsTargetIdFindingsIdLogIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/targets/:target_id/findings/:id/retest/',
    postTargetsTargetIdFindingsIdRetestIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/targets/:target_id/integrations/',
    getTargetsTargetIdIntegrationsIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/targets/:target_id/integrations/jira-cloud/',
    getTargetsTargetIdIntegrationsJiraCloudIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/targets/:target_id/integrations/jira-cloud/',
    putTargetsTargetIdIntegrationsJiraCloudIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/targets/:target_id/integrations/jira-cloud/',
    patchTargetsTargetIdIntegrationsJiraCloudIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/targets/:target_id/integrations/jira-server/',
    getTargetsTargetIdIntegrationsJiraServerIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/targets/:target_id/integrations/jira-server/',
    putTargetsTargetIdIntegrationsJiraServerIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/targets/:target_id/integrations/jira-server/',
    patchTargetsTargetIdIntegrationsJiraServerIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/targets/:target_id/integrations/slack/',
    getTargetsTargetIdIntegrationsSlackIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/targets/:target_id/integrations/slack/',
    putTargetsTargetIdIntegrationsSlackIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/targets/:target_id/integrations/slack/',
    patchTargetsTargetIdIntegrationsSlackIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/targets/:target_id/keys/',
    getTargetsTargetIdKeysIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/targets/:target_id/keys/',
    postTargetsTargetIdKeysIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/targets/:target_id/keys/:id/',
    getTargetsTargetIdKeysIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/targets/:target_id/keys/:id/',
    deleteTargetsTargetIdKeysIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/targets/:target_id/risk_trend/',
    getTargetsTargetIdRiskTrendIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/targets/:target_id/scan_now/',
    postTargetsTargetIdScanNowIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/targets/:target_id/scans/',
    getTargetsTargetIdScansIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/targets/:target_id/scans/dates/',
    getTargetsTargetIdScansDatesIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/targets/:target_id/scans/retrieve_page/',
    getTargetsTargetIdScansRetrievePageIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/targets/:target_id/scans/:id/',
    getTargetsTargetIdScansIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/targets/:target_id/scans/:id/cancel/',
    postTargetsTargetIdScansIdCancelIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/targets/:target_id/scans/:id/endpoints/',
    getTargetsTargetIdScansIdEndpointsIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/targets/:target_id/scans/:id/report/',
    getTargetsTargetIdScansIdReportIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/targets/:target_id/scans/:id/report/default/',
    getTargetsTargetIdScansIdReportDefaultIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/targets/:target_id/scans/:id/report/owasp/',
    getTargetsTargetIdScansIdReportOwaspIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/targets/:target_id/scans/:id/report/pci/',
    getTargetsTargetIdScansIdReportPciIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/targets/:target_id/scheduledscans/',
    getTargetsTargetIdScheduledscansIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/targets/:target_id/scheduledscans/',
    postTargetsTargetIdScheduledscansIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/targets/:target_id/scheduledscans/expanded/',
    getTargetsTargetIdScheduledscansExpandedIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/targets/:target_id/scheduledscans/:id/',
    getTargetsTargetIdScheduledscansIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/targets/:target_id/scheduledscans/:id/',
    putTargetsTargetIdScheduledscansIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/targets/:target_id/scheduledscans/:id/',
    deleteTargetsTargetIdScheduledscansIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/targets/:target_id/scheduledscans/:id/',
    patchTargetsTargetIdScheduledscansIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/targets/:target_id/severity_trend/',
    getTargetsTargetIdSeverityTrendIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/targets/:target_id/site/',
    getTargetsTargetIdSiteIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/targets/:target_id/site/',
    putTargetsTargetIdSiteIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/targets/:target_id/site/',
    patchTargetsTargetIdSiteIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/targets/:target_id/site/verify/',
    postTargetsTargetIdSiteVerifyIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/targets/:target_id/top_vulns/',
    getTargetsTargetIdTopVulnsIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/targets/:target_id/webhooks/',
    getTargetsTargetIdWebhooksIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/targets/:target_id/webhooks/',
    postTargetsTargetIdWebhooksIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/targets/:target_id/webhooks/:id/',
    getTargetsTargetIdWebhooksIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/targets/:target_id/webhooks/:id/',
    putTargetsTargetIdWebhooksIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/targets/:target_id/webhooks/:id/',
    deleteTargetsTargetIdWebhooksIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/targets/:target_id/webhooks/:id/',
    patchTargetsTargetIdWebhooksIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
