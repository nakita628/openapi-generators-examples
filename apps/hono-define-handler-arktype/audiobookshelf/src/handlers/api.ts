import { Hono } from 'hono'
import {
  getApiAuthorsIdHandler,
  deleteApiAuthorsIdHandler,
  patchApiAuthorsIdHandler,
  getApiAuthorsIdImageHandler,
  postApiAuthorsIdImageHandler,
  deleteApiAuthorsIdImageHandler,
  patchApiAuthorsIdImageHandler,
  postApiAuthorsIdMatchHandler,
  getApiEmailsSettingsHandler,
  patchApiEmailsSettingsHandler,
  postApiEmailsTestHandler,
  postApiEmailsEreaderDevicesHandler,
  postApiEmailsSendEbookToDeviceHandler,
  getApiLibrariesHandler,
  postApiLibrariesHandler,
  getApiLibrariesIdHandler,
  deleteApiLibrariesIdHandler,
  patchApiLibrariesIdHandler,
  getApiLibrariesIdAuthorsHandler,
  getApiLibrariesIdItemsHandler,
  deleteApiLibrariesIdIssuesHandler,
  getApiLibrariesIdSeriesHandler,
  getApiLibrariesIdSeriesSeriesIdHandler,
  getApiNotificationsHandler,
  postApiNotificationsHandler,
  patchApiNotificationsHandler,
  getApiNotificationdataHandler,
  getApiNotificationsTestHandler,
  deleteApiNotificationsIdHandler,
  patchApiNotificationsIdHandler,
  getApiNotificationsIdTestHandler,
  postApiPodcastsHandler,
  postApiPodcastsFeedHandler,
  postApiPodcastsOpmlParseHandler,
  postApiPodcastsOpmlCreateHandler,
  getApiPodcastsIdChecknewHandler,
  getApiPodcastsIdClearQueueHandler,
  getApiPodcastsIdDownloadsHandler,
  getApiPodcastsIdSearchEpisodeHandler,
  postApiPodcastsIdDownloadEpisodesHandler,
  postApiPodcastsIdMatchEpisodesHandler,
  getApiPodcastsIdEpisodeEpisodeIdHandler,
  deleteApiPodcastsIdEpisodeEpisodeIdHandler,
  patchApiPodcastsIdEpisodeEpisodeIdHandler,
  getApiSeriesIdHandler,
  patchApiSeriesIdHandler,
} from '../routes'

export const apiHandler = new Hono()
  .get(
    '/api/authors/:id',
    getApiAuthorsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/authors/:id',
    deleteApiAuthorsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/authors/:id',
    patchApiAuthorsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/authors/:id/image',
    getApiAuthorsIdImageHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/authors/:id/image',
    postApiAuthorsIdImageHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/authors/:id/image',
    deleteApiAuthorsIdImageHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/authors/:id/image',
    patchApiAuthorsIdImageHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/authors/:id/match',
    postApiAuthorsIdMatchHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/emails/settings',
    getApiEmailsSettingsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/emails/settings',
    patchApiEmailsSettingsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/emails/test',
    postApiEmailsTestHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/emails/ereader-devices',
    postApiEmailsEreaderDevicesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/emails/send-ebook-to-device',
    postApiEmailsSendEbookToDeviceHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/libraries',
    getApiLibrariesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/libraries',
    postApiLibrariesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/libraries/:id',
    getApiLibrariesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/libraries/:id',
    deleteApiLibrariesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/libraries/:id',
    patchApiLibrariesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/libraries/:id/authors',
    getApiLibrariesIdAuthorsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/libraries/:id/items',
    getApiLibrariesIdItemsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/libraries/:id/issues',
    deleteApiLibrariesIdIssuesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/libraries/:id/series',
    getApiLibrariesIdSeriesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/libraries/:id/series/:seriesId',
    getApiLibrariesIdSeriesSeriesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/notifications',
    getApiNotificationsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/notifications',
    postApiNotificationsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/notifications',
    patchApiNotificationsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/notificationdata',
    getApiNotificationdataHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/notifications/test',
    getApiNotificationsTestHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/notifications/:id',
    deleteApiNotificationsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/notifications/:id',
    patchApiNotificationsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/notifications/:id/test',
    getApiNotificationsIdTestHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/podcasts',
    postApiPodcastsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/podcasts/feed',
    postApiPodcastsFeedHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/podcasts/opml/parse',
    postApiPodcastsOpmlParseHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/podcasts/opml/create',
    postApiPodcastsOpmlCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/podcasts/:id/checknew',
    getApiPodcastsIdChecknewHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/podcasts/:id/clear-queue',
    getApiPodcastsIdClearQueueHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/podcasts/:id/downloads',
    getApiPodcastsIdDownloadsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/podcasts/:id/search-episode',
    getApiPodcastsIdSearchEpisodeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/podcasts/:id/download-episodes',
    postApiPodcastsIdDownloadEpisodesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/podcasts/:id/match-episodes',
    postApiPodcastsIdMatchEpisodesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/podcasts/:id/episode/:episodeId',
    getApiPodcastsIdEpisodeEpisodeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/podcasts/:id/episode/:episodeId',
    deleteApiPodcastsIdEpisodeEpisodeIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/podcasts/:id/episode/:episodeId',
    patchApiPodcastsIdEpisodeEpisodeIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/series/:id',
    getApiSeriesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/series/:id',
    patchApiSeriesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
