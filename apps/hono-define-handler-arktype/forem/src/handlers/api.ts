import { Hono } from 'hono'
import {
  getApiAgentSessionsHandler,
  postApiAgentSessionsHandler,
  getApiAgentSessionsIdHandler,
  postApiAgentSessionsPresignHandler,
  getApiAgentSessionsIdRawUrlHandler,
  getApiAnalyticsTotalsHandler,
  getApiAnalyticsHistoricalHandler,
  getApiAnalyticsPastDayHandler,
  getApiAnalyticsReferrersHandler,
  getApiAnalyticsTopContributorsHandler,
  getApiAnalyticsFollowerEngagementHandler,
  getApiAnalyticsDashboardHandler,
  getApiAnalyticsHeatmapHandler,
  getApiArticlesHandler,
  postApiArticlesHandler,
  getApiArticlesSearchHandler,
  getApiArticlesLatestHandler,
  getApiArticlesIdHandler,
  putApiArticlesIdHandler,
  getApiArticlesUsernameSlugHandler,
  getApiArticlesMeHandler,
  getApiArticlesMePublishedHandler,
  getApiArticlesMeUnpublishedHandler,
  getApiArticlesMeAllHandler,
  putApiArticlesIdUnpublishHandler,
  getApiArticlesSemanticSearchHandler,
  postApiArticlesPreviewHandler,
  getApiSegmentsHandler,
  postApiSegmentsHandler,
  getApiSegmentsIdHandler,
  deleteApiSegmentsIdHandler,
  getApiSegmentsIdUsersHandler,
  putApiSegmentsIdAddUsersHandler,
  putApiSegmentsIdRemoveUsersHandler,
  getApiBadgeAchievementsHandler,
  postApiBadgeAchievementsHandler,
  getApiBadgeAchievementsIdHandler,
  deleteApiBadgeAchievementsIdHandler,
  getApiBadgesHandler,
  postApiBadgesHandler,
  getApiBadgesIdHandler,
  deleteApiBadgesIdHandler,
  patchApiBadgesIdHandler,
  getApiBillboardCampaignsHandler,
  postApiBillboardCampaignsHandler,
  getApiBillboardCampaignsIdHandler,
  putApiBillboardCampaignsIdHandler,
  getApiBillboardsHandler,
  postApiBillboardsHandler,
  getApiBillboardsIdHandler,
  putApiBillboardsIdHandler,
  putApiBillboardsIdUnpublishHandler,
  postApiBillboardsPreviewHandler,
  getApiCommentsHandler,
  getApiCommentsIdHandler,
  postApiCommentsPreviewHandler,
  getApiConceptsHandler,
  getApiConceptsIdHandler,
  patchApiConceptsIdHandler,
  getApiConceptsIdArticlesHandler,
  getApiAdminConceptsHandler,
  postApiAdminConceptsHandler,
  getApiAdminConceptsIdHandler,
  deleteApiAdminConceptsIdHandler,
  patchApiAdminConceptsIdHandler,
  postApiAdminConceptsIdTriggerLookbackHandler,
  getApiConceptsSearchHandler,
  getApiEventsHandler,
  postApiEventsHandler,
  getApiEventsIdHandler,
  deleteApiEventsIdHandler,
  patchApiEventsIdHandler,
  getApiEventsEventIdMembershipsHandler,
  postApiEventsEventIdMembershipsHandler,
  deleteApiEventsEventIdMembershipsIdHandler,
  patchApiEventsEventIdMembershipsIdHandler,
  patchApiFeedbackMessagesIdHandler,
  getApiFollowsTagsHandler,
  getApiFollowersUsersHandler,
  postApiFollowsHandler,
  getApiHealthChecksAppHandler,
  getApiHealthChecksDatabaseHandler,
  getApiHealthChecksCacheHandler,
  postApiImagesHandler,
  postApiImagesGenerateHandler,
  getApiInstanceHandler,
  getApiV1OpenapiJsonHandler,
  getApiOrganizationsOrganizationIdArticleAnalyticsHandler,
  getApiOrganizationsOrganizationIdArticleReactionsHandler,
  getApiOrganizationsUsernameHandler,
  getApiOrganizationsOrganizationIdOrUsernameUsersHandler,
  getApiOrganizationsOrganizationIdOrUsernameListingsHandler,
  getApiOrganizationsOrganizationIdOrUsernameArticlesHandler,
  getApiOrganizationsHandler,
  postApiOrganizationsHandler,
  getApiOrganizationsIdHandler,
  putApiOrganizationsIdHandler,
  deleteApiOrganizationsIdHandler,
  getApiPagesHandler,
  postApiPagesHandler,
  getApiPagesIdHandler,
  putApiPagesIdHandler,
  deleteApiPagesIdHandler,
  postApiPagesPreviewHandler,
  getApiPodcastEpisodesHandler,
  getApiProfileImagesUsernameHandler,
  postApiReactionsToggleHandler,
  postApiReactionsHandler,
  getApiReadinglistHandler,
  getApiRecommendedArticlesListsHandler,
  postApiRecommendedArticlesListsHandler,
  getApiRecommendedArticlesListsIdHandler,
  patchApiRecommendedArticlesListsIdHandler,
  getApiRelatedArticlesHandler,
  getApiAdminRequestRedirectsHandler,
  postApiAdminRequestRedirectsHandler,
  getApiAdminRequestRedirectsIdHandler,
  deleteApiAdminRequestRedirectsIdHandler,
  patchApiAdminRequestRedirectsIdHandler,
  getApiSubforemsHandler,
  getApiSurveysHandler,
  postApiSurveysHandler,
  getApiSurveysIdOrSlugHandler,
  deleteApiSurveysIdOrSlugHandler,
  patchApiSurveysIdOrSlugHandler,
  getApiSurveysIdOrSlugPollVotesHandler,
  getApiSurveysIdOrSlugPollTextResponsesHandler,
  getApiTagsHandler,
  postApiTagsHandler,
  getApiTagsSupportedHandler,
  putApiTagsIdHandler,
  postApiTagsIdModeratorsHandler,
  deleteApiTagsIdModeratorsHandler,
  getApiTrendsHandler,
  getApiTrendsIdOrSlugHandler,
  getApiTrendsTrendIdOrSlugArticlesHandler,
  putApiUsersIdSuspendHandler,
  putApiUsersIdLimitedHandler,
  deleteApiUsersIdLimitedHandler,
  putApiUsersIdSpamHandler,
  deleteApiUsersIdSpamHandler,
  putApiUsersIdTrustedHandler,
  deleteApiUsersIdTrustedHandler,
  putApiUsersIdBaseSubscriberHandler,
  deleteApiUsersIdBaseSubscriberHandler,
  getApiUsersMeHandler,
  getApiUsersIdHandler,
  getApiUsersSearchHandler,
  putApiUsersIdUnpublishHandler,
  getApiAdminUsersHandler,
  postApiAdminUsersHandler,
  getApiAdminUsersIdHandler,
  patchApiAdminUsersIdHandler,
  putApiAdminUsersIdEmailHandler,
  putApiAdminUsersIdStatusHandler,
  putApiAdminUsersIdNotificationSettingsHandler,
  postApiAdminUsersIdMergeHandler,
  getApiAdminUsersUserIdNotesHandler,
  postApiAdminUsersUserIdNotesHandler,
  getApiAdminUsersUserIdIdentitiesHandler,
  postApiAdminUsersUserIdIdentitiesHandler,
  deleteApiAdminUsersUserIdIdentitiesIdHandler,
  postApiAdminUsersIdentitiesBulkHandler,
  getApiVideosHandler,
} from '../routes'

export const apiHandler = new Hono()
  .get(
    '/api/agent_sessions',
    getApiAgentSessionsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/agent_sessions',
    postApiAgentSessionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/agent_sessions/:id',
    getApiAgentSessionsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/agent_sessions/presign',
    postApiAgentSessionsPresignHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/agent_sessions/:id/raw_url',
    getApiAgentSessionsIdRawUrlHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/analytics/totals',
    getApiAnalyticsTotalsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/analytics/historical',
    getApiAnalyticsHistoricalHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/analytics/past_day',
    getApiAnalyticsPastDayHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/analytics/referrers',
    getApiAnalyticsReferrersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/analytics/top_contributors',
    getApiAnalyticsTopContributorsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/analytics/follower_engagement',
    getApiAnalyticsFollowerEngagementHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/analytics/dashboard',
    getApiAnalyticsDashboardHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/analytics/heatmap',
    getApiAnalyticsHeatmapHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/articles',
    getApiArticlesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/articles',
    postApiArticlesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/articles/search',
    getApiArticlesSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/articles/latest',
    getApiArticlesLatestHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/articles/:id',
    getApiArticlesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/articles/:id',
    putApiArticlesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/articles/:username/:slug',
    getApiArticlesUsernameSlugHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/articles/me',
    getApiArticlesMeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/articles/me/published',
    getApiArticlesMePublishedHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/articles/me/unpublished',
    getApiArticlesMeUnpublishedHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/articles/me/all',
    getApiArticlesMeAllHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/articles/:id/unpublish',
    putApiArticlesIdUnpublishHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/articles/semantic_search',
    getApiArticlesSemanticSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/articles/preview',
    postApiArticlesPreviewHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/segments',
    getApiSegmentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/segments',
    postApiSegmentsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/segments/:id',
    getApiSegmentsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/segments/:id',
    deleteApiSegmentsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/segments/:id/users',
    getApiSegmentsIdUsersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/segments/:id/add_users',
    putApiSegmentsIdAddUsersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/segments/:id/remove_users',
    putApiSegmentsIdRemoveUsersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/badge_achievements',
    getApiBadgeAchievementsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/badge_achievements',
    postApiBadgeAchievementsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/badge_achievements/:id',
    getApiBadgeAchievementsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/badge_achievements/:id',
    deleteApiBadgeAchievementsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/badges',
    getApiBadgesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/badges',
    postApiBadgesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/badges/:id',
    getApiBadgesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/badges/:id',
    deleteApiBadgesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/badges/:id',
    patchApiBadgesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/billboard_campaigns',
    getApiBillboardCampaignsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/billboard_campaigns',
    postApiBillboardCampaignsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/billboard_campaigns/:id',
    getApiBillboardCampaignsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/billboard_campaigns/:id',
    putApiBillboardCampaignsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/billboards',
    getApiBillboardsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/billboards',
    postApiBillboardsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/billboards/:id',
    getApiBillboardsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/billboards/:id',
    putApiBillboardsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/billboards/:id/unpublish',
    putApiBillboardsIdUnpublishHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/billboards/preview',
    postApiBillboardsPreviewHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/comments',
    getApiCommentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/comments/:id',
    getApiCommentsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/comments/preview',
    postApiCommentsPreviewHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/concepts',
    getApiConceptsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/concepts/:id',
    getApiConceptsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/concepts/:id',
    patchApiConceptsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/concepts/:id/articles',
    getApiConceptsIdArticlesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/admin/concepts',
    getApiAdminConceptsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/admin/concepts',
    postApiAdminConceptsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/admin/concepts/:id',
    getApiAdminConceptsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/admin/concepts/:id',
    deleteApiAdminConceptsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/admin/concepts/:id',
    patchApiAdminConceptsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/admin/concepts/:id/trigger_lookback',
    postApiAdminConceptsIdTriggerLookbackHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/concepts/search',
    getApiConceptsSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/events',
    getApiEventsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/events',
    postApiEventsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/events/:id',
    getApiEventsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/events/:id',
    deleteApiEventsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/events/:id',
    patchApiEventsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/events/:event_id/memberships',
    getApiEventsEventIdMembershipsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/events/:event_id/memberships',
    postApiEventsEventIdMembershipsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/events/:event_id/memberships/:id',
    deleteApiEventsEventIdMembershipsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/events/:event_id/memberships/:id',
    patchApiEventsEventIdMembershipsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/feedback_messages/:id',
    patchApiFeedbackMessagesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/follows/tags',
    getApiFollowsTagsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/followers/users',
    getApiFollowersUsersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/follows',
    postApiFollowsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/health_checks/app',
    getApiHealthChecksAppHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/health_checks/database',
    getApiHealthChecksDatabaseHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/health_checks/cache',
    getApiHealthChecksCacheHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/images',
    postApiImagesHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/images/generate',
    postApiImagesGenerateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/instance',
    getApiInstanceHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/openapi.json',
    getApiV1OpenapiJsonHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/organizations/:organization_id/article_analytics',
    getApiOrganizationsOrganizationIdArticleAnalyticsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/organizations/:organization_id/article_reactions',
    getApiOrganizationsOrganizationIdArticleReactionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/organizations/:username',
    getApiOrganizationsUsernameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/organizations/:organization_id_or_username/users',
    getApiOrganizationsOrganizationIdOrUsernameUsersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/organizations/:organization_id_or_username/listings',
    getApiOrganizationsOrganizationIdOrUsernameListingsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/organizations/:organization_id_or_username/articles',
    getApiOrganizationsOrganizationIdOrUsernameArticlesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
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
  .put(
    '/api/organizations/:id',
    putApiOrganizationsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/organizations/:id',
    deleteApiOrganizationsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/pages',
    getApiPagesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/pages',
    postApiPagesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/pages/:id',
    getApiPagesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/pages/:id',
    putApiPagesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/pages/:id',
    deleteApiPagesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/pages/preview',
    postApiPagesPreviewHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/podcast_episodes',
    getApiPodcastEpisodesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/profile_images/:username',
    getApiProfileImagesUsernameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/reactions/toggle',
    postApiReactionsToggleHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/reactions',
    postApiReactionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/readinglist',
    getApiReadinglistHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/recommended_articles_lists',
    getApiRecommendedArticlesListsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/recommended_articles_lists',
    postApiRecommendedArticlesListsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/recommended_articles_lists/:id',
    getApiRecommendedArticlesListsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/recommended_articles_lists/:id',
    patchApiRecommendedArticlesListsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/related_articles',
    getApiRelatedArticlesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/admin/request_redirects',
    getApiAdminRequestRedirectsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/admin/request_redirects',
    postApiAdminRequestRedirectsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/admin/request_redirects/:id',
    getApiAdminRequestRedirectsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/admin/request_redirects/:id',
    deleteApiAdminRequestRedirectsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/admin/request_redirects/:id',
    patchApiAdminRequestRedirectsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/subforems',
    getApiSubforemsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/surveys',
    getApiSurveysHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/surveys',
    postApiSurveysHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/surveys/:id_or_slug',
    getApiSurveysIdOrSlugHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/surveys/:id_or_slug',
    deleteApiSurveysIdOrSlugHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/surveys/:id_or_slug',
    patchApiSurveysIdOrSlugHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/surveys/:id_or_slug/poll_votes',
    getApiSurveysIdOrSlugPollVotesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/surveys/:id_or_slug/poll_text_responses',
    getApiSurveysIdOrSlugPollTextResponsesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/tags',
    getApiTagsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/tags',
    postApiTagsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/tags/supported',
    getApiTagsSupportedHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/tags/:id',
    putApiTagsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/tags/:id/moderators',
    postApiTagsIdModeratorsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/tags/:id/moderators',
    deleteApiTagsIdModeratorsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/trends',
    getApiTrendsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/trends/:id_or_slug',
    getApiTrendsIdOrSlugHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/trends/:trend_id_or_slug/articles',
    getApiTrendsTrendIdOrSlugArticlesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/users/:id/suspend',
    putApiUsersIdSuspendHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/users/:id/limited',
    putApiUsersIdLimitedHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/users/:id/limited',
    deleteApiUsersIdLimitedHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/users/:id/spam',
    putApiUsersIdSpamHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/users/:id/spam',
    deleteApiUsersIdSpamHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/users/:id/trusted',
    putApiUsersIdTrustedHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/users/:id/trusted',
    deleteApiUsersIdTrustedHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/users/:id/base_subscriber',
    putApiUsersIdBaseSubscriberHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/users/:id/base_subscriber',
    deleteApiUsersIdBaseSubscriberHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/users/me',
    getApiUsersMeHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/users/:id',
    getApiUsersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/users/search',
    getApiUsersSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/users/:id/unpublish',
    putApiUsersIdUnpublishHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/admin/users',
    getApiAdminUsersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/admin/users',
    postApiAdminUsersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/admin/users/:id',
    getApiAdminUsersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/admin/users/:id',
    patchApiAdminUsersIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/admin/users/:id/email',
    putApiAdminUsersIdEmailHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/admin/users/:id/status',
    putApiAdminUsersIdStatusHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/admin/users/:id/notification_settings',
    putApiAdminUsersIdNotificationSettingsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/admin/users/:id/merge',
    postApiAdminUsersIdMergeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/admin/users/:user_id/notes',
    getApiAdminUsersUserIdNotesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/admin/users/:user_id/notes',
    postApiAdminUsersUserIdNotesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/admin/users/:user_id/identities',
    getApiAdminUsersUserIdIdentitiesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/admin/users/:user_id/identities',
    postApiAdminUsersUserIdIdentitiesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/admin/users/:user_id/identities/:id',
    deleteApiAdminUsersUserIdIdentitiesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/admin/users/identities/bulk',
    postApiAdminUsersIdentitiesBulkHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/videos',
    getApiVideosHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
