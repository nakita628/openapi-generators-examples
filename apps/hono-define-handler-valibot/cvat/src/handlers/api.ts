import { Hono } from 'hono'
import {
  postApiAssetsHandler,
  getApiAssetsUuidHandler,
  deleteApiAssetsUuidHandler,
  getApiAuthAccessTokensHandler,
  postApiAuthAccessTokensHandler,
  getApiAuthAccessTokensIdHandler,
  deleteApiAuthAccessTokensIdHandler,
  patchApiAuthAccessTokensIdHandler,
  getApiAuthAccessTokensSelfHandler,
  postApiAuthLoginHandler,
  postApiAuthLogoutHandler,
  postApiAuthPasswordChangeHandler,
  postApiAuthPasswordResetHandler,
  postApiAuthPasswordResetConfirmHandler,
  postApiAuthRegisterHandler,
  getApiAuthRulesHandler,
  getApiCloudstoragesHandler,
  postApiCloudstoragesHandler,
  getApiCloudstoragesIdHandler,
  deleteApiCloudstoragesIdHandler,
  patchApiCloudstoragesIdHandler,
  getApiCloudstoragesIdActionsHandler,
  getApiCloudstoragesIdContentV2Handler,
  getApiCloudstoragesIdPreviewHandler,
  getApiCloudstoragesIdStatusHandler,
  getApiCommentsHandler,
  postApiCommentsHandler,
  getApiCommentsIdHandler,
  deleteApiCommentsIdHandler,
  patchApiCommentsIdHandler,
  postApiConsensusMergesHandler,
  getApiConsensusSettingsHandler,
  getApiConsensusSettingsIdHandler,
  patchApiConsensusSettingsIdHandler,
  getApiEventsHandler,
  postApiEventsHandler,
  postApiEventsExportHandler,
  getApiGrowthHandler,
  getApiGrowthIdHandler,
  patchApiGrowthIdHandler,
  postApiGuidesHandler,
  getApiGuidesIdHandler,
  deleteApiGuidesIdHandler,
  patchApiGuidesIdHandler,
  getApiInvitationsHandler,
  postApiInvitationsHandler,
  getApiInvitationsKeyHandler,
  deleteApiInvitationsKeyHandler,
  postApiInvitationsKeyAcceptHandler,
  postApiInvitationsKeyDeclineHandler,
  postApiInvitationsKeyResendHandler,
  getApiIssuesHandler,
  postApiIssuesHandler,
  getApiIssuesIdHandler,
  deleteApiIssuesIdHandler,
  patchApiIssuesIdHandler,
  getApiJobsHandler,
  postApiJobsHandler,
  getApiJobsIdHandler,
  deleteApiJobsIdHandler,
  patchApiJobsIdHandler,
  getApiJobsIdAnnotationsIndexHandler,
  putApiJobsIdAnnotationsIndexHandler,
  postApiJobsIdAnnotationsIndexHandler,
  deleteApiJobsIdAnnotationsIndexHandler,
  patchApiJobsIdAnnotationsIndexHandler,
  getApiJobsIdDataHandler,
  getApiJobsIdDataMetaHandler,
  patchApiJobsIdDataMetaHandler,
  postApiJobsIdDatasetExportHandler,
  getApiJobsIdPreviewHandler,
  getApiJobsIdValidationLayoutHandler,
  patchApiJobsIdValidationLayoutHandler,
  getApiLabelsHandler,
  getApiLabelsIdHandler,
  deleteApiLabelsIdHandler,
  patchApiLabelsIdHandler,
  getApiLambdaFunctionsHandler,
  getApiLambdaFunctionsFuncIdHandler,
  postApiLambdaFunctionsFuncIdHandler,
  getApiLambdaRequestsHandler,
  postApiLambdaRequestsHandler,
  getApiLambdaRequestsIdHandler,
  deleteApiLambdaRequestsIdHandler,
  getApiMembershipsHandler,
  getApiMembershipsIdHandler,
  deleteApiMembershipsIdHandler,
  patchApiMembershipsIdHandler,
  getApiOrganizationsHandler,
  postApiOrganizationsHandler,
  getApiOrganizationsIdHandler,
  deleteApiOrganizationsIdHandler,
  patchApiOrganizationsIdHandler,
  getApiProjectsHandler,
  postApiProjectsHandler,
  getApiProjectsIdHandler,
  deleteApiProjectsIdHandler,
  patchApiProjectsIdHandler,
  postApiProjectsIdBackupExportHandler,
  postApiProjectsIdDatasetIndexHandler,
  postApiProjectsIdDatasetExportHandler,
  getApiProjectsIdPreviewHandler,
  postApiProjectsBackupIndexHandler,
  getApiQualityConflictsHandler,
  getApiQualityReportsHandler,
  postApiQualityReportsHandler,
  getApiQualityReportsIdHandler,
  getApiQualityReportsIdConfusionHandler,
  getApiQualityReportsIdConfusionMatrixHandler,
  getApiQualityReportsIdDataHandler,
  getApiQualitySettingsHandler,
  getApiQualitySettingsIdHandler,
  putApiQualitySettingsIdHandler,
  patchApiQualitySettingsIdHandler,
  getApiQualitySettingsRequirementsHandler,
  postApiQualitySettingsRequirementsHandler,
  getApiQualitySettingsRequirementsIdHandler,
  putApiQualitySettingsRequirementsIdHandler,
  deleteApiQualitySettingsRequirementsIdHandler,
  patchApiQualitySettingsRequirementsIdHandler,
  postApiQualitySettingsRequirementsBulkHandler,
  getApiRequestsHandler,
  getApiRequestsIdHandler,
  postApiRequestsIdCancelHandler,
  getApiSchemaIndexHandler,
  getApiServerAboutHandler,
  getApiServerAnnotationFormatsHandler,
  getApiServerPluginsHandler,
  getApiServerShareHandler,
  getApiTasksHandler,
  postApiTasksHandler,
  getApiTasksIdHandler,
  deleteApiTasksIdHandler,
  patchApiTasksIdHandler,
  getApiTasksIdAnnotationsIndexHandler,
  putApiTasksIdAnnotationsIndexHandler,
  postApiTasksIdAnnotationsIndexHandler,
  deleteApiTasksIdAnnotationsIndexHandler,
  patchApiTasksIdAnnotationsIndexHandler,
  postApiTasksIdBackupExportHandler,
  getApiTasksIdDataIndexHandler,
  postApiTasksIdDataIndexHandler,
  getApiTasksIdDataMetaHandler,
  patchApiTasksIdDataMetaHandler,
  postApiTasksIdDatasetExportHandler,
  getApiTasksIdPreviewHandler,
  getApiTasksIdStatusHandler,
  getApiTasksIdValidationLayoutHandler,
  patchApiTasksIdValidationLayoutHandler,
  postApiTasksBackupIndexHandler,
  getApiUsersHandler,
  getApiUsersIdHandler,
  deleteApiUsersIdHandler,
  patchApiUsersIdHandler,
  getApiUsersSelfHandler,
  getApiWebhooksHandler,
  postApiWebhooksHandler,
  getApiWebhooksIdHandler,
  putApiWebhooksIdHandler,
  deleteApiWebhooksIdHandler,
  patchApiWebhooksIdHandler,
  getApiWebhooksIdDeliveriesHandler,
  getApiWebhooksIdDeliveriesDeliveryIdHandler,
  postApiWebhooksIdDeliveriesDeliveryIdRedeliveryHandler,
  postApiWebhooksIdPingHandler,
  getApiWebhooksEventsHandler,
} from '../routes'

export const apiHandler = new Hono()
  .post(
    '/api/assets',
    postApiAssetsHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/assets/:uuid',
    getApiAssetsUuidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/assets/:uuid',
    deleteApiAssetsUuidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/auth/access_tokens',
    getApiAuthAccessTokensHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/auth/access_tokens',
    postApiAuthAccessTokensHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/auth/access_tokens/:id',
    getApiAuthAccessTokensIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/auth/access_tokens/:id',
    deleteApiAuthAccessTokensIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/auth/access_tokens/:id',
    patchApiAuthAccessTokensIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/auth/access_tokens/self',
    getApiAuthAccessTokensSelfHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/auth/login',
    postApiAuthLoginHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/auth/logout',
    postApiAuthLogoutHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/auth/password/change',
    postApiAuthPasswordChangeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/auth/password/reset',
    postApiAuthPasswordResetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/auth/password/reset/confirm',
    postApiAuthPasswordResetConfirmHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/auth/register',
    postApiAuthRegisterHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/auth/rules',
    getApiAuthRulesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/cloudstorages',
    getApiCloudstoragesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/cloudstorages',
    postApiCloudstoragesHandler(async (c, { query, header, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/cloudstorages/:id',
    getApiCloudstoragesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/cloudstorages/:id',
    deleteApiCloudstoragesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/cloudstorages/:id',
    patchApiCloudstoragesIdHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/cloudstorages/:id/actions',
    getApiCloudstoragesIdActionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/cloudstorages/:id/content-v2',
    getApiCloudstoragesIdContentV2Handler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/cloudstorages/:id/preview',
    getApiCloudstoragesIdPreviewHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/cloudstorages/:id/status',
    getApiCloudstoragesIdStatusHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/comments',
    getApiCommentsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/comments',
    postApiCommentsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/comments/:id',
    getApiCommentsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/comments/:id',
    deleteApiCommentsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/comments/:id',
    patchApiCommentsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/consensus/merges',
    postApiConsensusMergesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/consensus/settings',
    getApiConsensusSettingsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/consensus/settings/:id',
    getApiConsensusSettingsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/consensus/settings/:id',
    patchApiConsensusSettingsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/events',
    getApiEventsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/events',
    postApiEventsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/events/export',
    postApiEventsExportHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/growth',
    getApiGrowthHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/growth/:id',
    getApiGrowthIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/growth/:id',
    patchApiGrowthIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/guides',
    postApiGuidesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/guides/:id',
    getApiGuidesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/guides/:id',
    deleteApiGuidesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/guides/:id',
    patchApiGuidesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/invitations',
    getApiInvitationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/invitations',
    postApiInvitationsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/invitations/:key',
    getApiInvitationsKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/invitations/:key',
    deleteApiInvitationsKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/invitations/:key/accept',
    postApiInvitationsKeyAcceptHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/invitations/:key/decline',
    postApiInvitationsKeyDeclineHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/invitations/:key/resend',
    postApiInvitationsKeyResendHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/issues',
    getApiIssuesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/issues',
    postApiIssuesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/issues/:id',
    getApiIssuesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/issues/:id',
    deleteApiIssuesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/issues/:id',
    patchApiIssuesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/jobs',
    getApiJobsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/jobs',
    postApiJobsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/jobs/:id',
    getApiJobsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/jobs/:id',
    deleteApiJobsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/jobs/:id',
    patchApiJobsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/jobs/:id/annotations/',
    getApiJobsIdAnnotationsIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/jobs/:id/annotations/',
    putApiJobsIdAnnotationsIndexHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/jobs/:id/annotations/',
    postApiJobsIdAnnotationsIndexHandler(async (c, { param, query, form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/jobs/:id/annotations/',
    deleteApiJobsIdAnnotationsIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/jobs/:id/annotations/',
    patchApiJobsIdAnnotationsIndexHandler(async (c, { param, query, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/jobs/:id/data',
    getApiJobsIdDataHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/jobs/:id/data/meta',
    getApiJobsIdDataMetaHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/jobs/:id/data/meta',
    patchApiJobsIdDataMetaHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/jobs/:id/dataset/export',
    postApiJobsIdDatasetExportHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/jobs/:id/preview',
    getApiJobsIdPreviewHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/jobs/:id/validation_layout',
    getApiJobsIdValidationLayoutHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/jobs/:id/validation_layout',
    patchApiJobsIdValidationLayoutHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/labels',
    getApiLabelsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/labels/:id',
    getApiLabelsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/labels/:id',
    deleteApiLabelsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/labels/:id',
    patchApiLabelsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/lambda/functions',
    getApiLambdaFunctionsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/lambda/functions/:func_id',
    getApiLambdaFunctionsFuncIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/lambda/functions/:func_id',
    postApiLambdaFunctionsFuncIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/lambda/requests',
    getApiLambdaRequestsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/lambda/requests',
    postApiLambdaRequestsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/lambda/requests/:id',
    getApiLambdaRequestsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/lambda/requests/:id',
    deleteApiLambdaRequestsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/memberships',
    getApiMembershipsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/memberships/:id',
    getApiMembershipsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/memberships/:id',
    deleteApiMembershipsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/memberships/:id',
    patchApiMembershipsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/organizations',
    getApiOrganizationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/organizations',
    postApiOrganizationsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/organizations/:id',
    getApiOrganizationsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/organizations/:id',
    deleteApiOrganizationsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/organizations/:id',
    patchApiOrganizationsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/projects',
    getApiProjectsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/projects',
    postApiProjectsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/projects/:id',
    getApiProjectsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/projects/:id',
    deleteApiProjectsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/projects/:id',
    patchApiProjectsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/projects/:id/backup/export',
    postApiProjectsIdBackupExportHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/projects/:id/dataset/',
    postApiProjectsIdDatasetIndexHandler(async (c, { param, query, form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/projects/:id/dataset/export',
    postApiProjectsIdDatasetExportHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/projects/:id/preview',
    getApiProjectsIdPreviewHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/projects/backup/',
    postApiProjectsBackupIndexHandler(async (c, { query, header, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/quality/conflicts',
    getApiQualityConflictsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/quality/reports',
    getApiQualityReportsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/quality/reports',
    postApiQualityReportsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/quality/reports/:id',
    getApiQualityReportsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/quality/reports/:id/confusion',
    getApiQualityReportsIdConfusionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/quality/reports/:id/confusion/matrix',
    getApiQualityReportsIdConfusionMatrixHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/quality/reports/:id/data',
    getApiQualityReportsIdDataHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/quality/settings',
    getApiQualitySettingsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/quality/settings/:id',
    getApiQualitySettingsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/quality/settings/:id',
    putApiQualitySettingsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/quality/settings/:id',
    patchApiQualitySettingsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/quality/settings/requirements',
    getApiQualitySettingsRequirementsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/quality/settings/requirements',
    postApiQualitySettingsRequirementsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/quality/settings/requirements/:id',
    getApiQualitySettingsRequirementsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/quality/settings/requirements/:id',
    putApiQualitySettingsRequirementsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/quality/settings/requirements/:id',
    deleteApiQualitySettingsRequirementsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/quality/settings/requirements/:id',
    patchApiQualitySettingsRequirementsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/quality/settings/requirements/bulk',
    postApiQualitySettingsRequirementsBulkHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/requests',
    getApiRequestsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/requests/:id',
    getApiRequestsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/requests/:id/cancel',
    postApiRequestsIdCancelHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/schema/',
    getApiSchemaIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/server/about',
    getApiServerAboutHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/server/annotation/formats',
    getApiServerAnnotationFormatsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/server/plugins',
    getApiServerPluginsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/server/share',
    getApiServerShareHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/tasks',
    getApiTasksHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/tasks',
    postApiTasksHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/tasks/:id',
    getApiTasksIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/tasks/:id',
    deleteApiTasksIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/tasks/:id',
    patchApiTasksIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/tasks/:id/annotations/',
    getApiTasksIdAnnotationsIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/tasks/:id/annotations/',
    putApiTasksIdAnnotationsIndexHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/tasks/:id/annotations/',
    postApiTasksIdAnnotationsIndexHandler(async (c, { param, query, form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/tasks/:id/annotations/',
    deleteApiTasksIdAnnotationsIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/tasks/:id/annotations/',
    patchApiTasksIdAnnotationsIndexHandler(async (c, { param, query, form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/tasks/:id/backup/export',
    postApiTasksIdBackupExportHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/tasks/:id/data/',
    getApiTasksIdDataIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/tasks/:id/data/',
    postApiTasksIdDataIndexHandler(async (c, { param, header, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/tasks/:id/data/meta',
    getApiTasksIdDataMetaHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/tasks/:id/data/meta',
    patchApiTasksIdDataMetaHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/tasks/:id/dataset/export',
    postApiTasksIdDatasetExportHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/tasks/:id/preview',
    getApiTasksIdPreviewHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/tasks/:id/status',
    getApiTasksIdStatusHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/tasks/:id/validation_layout',
    getApiTasksIdValidationLayoutHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/tasks/:id/validation_layout',
    patchApiTasksIdValidationLayoutHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/tasks/backup/',
    postApiTasksBackupIndexHandler(async (c, { query, header, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/users',
    getApiUsersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/users/:id',
    getApiUsersIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/users/:id',
    deleteApiUsersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/users/:id',
    patchApiUsersIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/users/self',
    getApiUsersSelfHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/webhooks',
    getApiWebhooksHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/webhooks',
    postApiWebhooksHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/webhooks/:id',
    getApiWebhooksIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/webhooks/:id',
    putApiWebhooksIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/webhooks/:id',
    deleteApiWebhooksIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/webhooks/:id',
    patchApiWebhooksIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/webhooks/:id/deliveries',
    getApiWebhooksIdDeliveriesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/webhooks/:id/deliveries/:delivery_id',
    getApiWebhooksIdDeliveriesDeliveryIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/webhooks/:id/deliveries/:delivery_id/redelivery',
    postApiWebhooksIdDeliveriesDeliveryIdRedeliveryHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/webhooks/:id/ping',
    postApiWebhooksIdPingHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/webhooks/events',
    getApiWebhooksEventsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
