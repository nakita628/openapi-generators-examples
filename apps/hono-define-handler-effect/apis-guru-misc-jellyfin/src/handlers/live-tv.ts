import { Hono } from 'hono'
import {
  getLiveTvChannelMappingOptionsHandler,
  postLiveTvChannelMappingsHandler,
  getLiveTvChannelsHandler,
  getLiveTvChannelsChannelIdHandler,
  getLiveTvGuideInfoHandler,
  getLiveTvInfoHandler,
  postLiveTvListingProvidersHandler,
  deleteLiveTvListingProvidersHandler,
  getLiveTvListingProvidersDefaultHandler,
  getLiveTvListingProvidersLineupsHandler,
  getLiveTvListingProvidersSchedulesDirectCountriesHandler,
  getLiveTvLiveRecordingsRecordingIdStreamHandler,
  getLiveTvLiveStreamFilesStreamIdStreamContainerHandler,
  getLiveTvProgramsHandler,
  postLiveTvProgramsHandler,
  getLiveTvProgramsRecommendedHandler,
  getLiveTvProgramsProgramIdHandler,
  getLiveTvRecordingsHandler,
  getLiveTvRecordingsFoldersHandler,
  getLiveTvRecordingsGroupsHandler,
  getLiveTvRecordingsGroupsGroupIdHandler,
  getLiveTvRecordingsSeriesHandler,
  getLiveTvRecordingsRecordingIdHandler,
  deleteLiveTvRecordingsRecordingIdHandler,
  getLiveTvSeriesTimersHandler,
  postLiveTvSeriesTimersHandler,
  getLiveTvSeriesTimersTimerIdHandler,
  postLiveTvSeriesTimersTimerIdHandler,
  deleteLiveTvSeriesTimersTimerIdHandler,
  getLiveTvTimersHandler,
  postLiveTvTimersHandler,
  getLiveTvTimersDefaultsHandler,
  getLiveTvTimersTimerIdHandler,
  postLiveTvTimersTimerIdHandler,
  deleteLiveTvTimersTimerIdHandler,
  postLiveTvTunerHostsHandler,
  deleteLiveTvTunerHostsHandler,
  getLiveTvTunerHostsTypesHandler,
  getLiveTvTunersDiscoverHandler,
  getLiveTvTunersDiscvoverHandler,
  postLiveTvTunersTunerIdResetHandler,
} from '../routes'

export const liveTvHandler = new Hono()
  .get(
    '/LiveTv/ChannelMappingOptions',
    getLiveTvChannelMappingOptionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/LiveTv/ChannelMappings',
    postLiveTvChannelMappingsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/LiveTv/Channels',
    getLiveTvChannelsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/LiveTv/Channels/:channelId',
    getLiveTvChannelsChannelIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/LiveTv/GuideInfo',
    getLiveTvGuideInfoHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/LiveTv/Info',
    getLiveTvInfoHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/LiveTv/ListingProviders',
    postLiveTvListingProvidersHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/LiveTv/ListingProviders',
    deleteLiveTvListingProvidersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/LiveTv/ListingProviders/Default',
    getLiveTvListingProvidersDefaultHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/LiveTv/ListingProviders/Lineups',
    getLiveTvListingProvidersLineupsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/LiveTv/ListingProviders/SchedulesDirect/Countries',
    getLiveTvListingProvidersSchedulesDirectCountriesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/LiveTv/LiveRecordings/:recordingId/stream',
    getLiveTvLiveRecordingsRecordingIdStreamHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/LiveTv/LiveStreamFiles/:streamId/stream.:container',
    getLiveTvLiveStreamFilesStreamIdStreamContainerHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/LiveTv/Programs',
    getLiveTvProgramsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/LiveTv/Programs',
    postLiveTvProgramsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/LiveTv/Programs/Recommended',
    getLiveTvProgramsRecommendedHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/LiveTv/Programs/:programId',
    getLiveTvProgramsProgramIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/LiveTv/Recordings',
    getLiveTvRecordingsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/LiveTv/Recordings/Folders',
    getLiveTvRecordingsFoldersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/LiveTv/Recordings/Groups',
    getLiveTvRecordingsGroupsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/LiveTv/Recordings/Groups/:groupId',
    getLiveTvRecordingsGroupsGroupIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/LiveTv/Recordings/Series',
    getLiveTvRecordingsSeriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/LiveTv/Recordings/:recordingId',
    getLiveTvRecordingsRecordingIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/LiveTv/Recordings/:recordingId',
    deleteLiveTvRecordingsRecordingIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/LiveTv/SeriesTimers',
    getLiveTvSeriesTimersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/LiveTv/SeriesTimers',
    postLiveTvSeriesTimersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/LiveTv/SeriesTimers/:timerId',
    getLiveTvSeriesTimersTimerIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/LiveTv/SeriesTimers/:timerId',
    postLiveTvSeriesTimersTimerIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/LiveTv/SeriesTimers/:timerId',
    deleteLiveTvSeriesTimersTimerIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/LiveTv/Timers',
    getLiveTvTimersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/LiveTv/Timers',
    postLiveTvTimersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/LiveTv/Timers/Defaults',
    getLiveTvTimersDefaultsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/LiveTv/Timers/:timerId',
    getLiveTvTimersTimerIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/LiveTv/Timers/:timerId',
    postLiveTvTimersTimerIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/LiveTv/Timers/:timerId',
    deleteLiveTvTimersTimerIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/LiveTv/TunerHosts',
    postLiveTvTunerHostsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/LiveTv/TunerHosts',
    deleteLiveTvTunerHostsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/LiveTv/TunerHosts/Types',
    getLiveTvTunerHostsTypesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/LiveTv/Tuners/Discover',
    getLiveTvTunersDiscoverHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/LiveTv/Tuners/Discvover',
    getLiveTvTunersDiscvoverHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/LiveTv/Tuners/:tunerId/Reset',
    postLiveTvTunersTunerIdResetHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
