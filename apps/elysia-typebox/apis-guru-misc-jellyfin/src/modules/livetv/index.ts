import { Elysia, t } from 'elysia'
import {
  BaseItemDtoSchema,
  BaseItemDtoQueryResultSchema,
  BaseItemPersonSchema,
  ChannelMappingOptionsDtoSchema,
  ChannelTypeSchema,
  ChapterInfoSchema,
  DayOfWeekSchema,
  DayPatternSchema,
  ExternalUrlSchema,
  GetProgramsDtoSchema,
  GuideInfoSchema,
  ImageOrientationSchema,
  ImageTypeSchema,
  IsoTypeSchema,
  ItemFieldsSchema,
  KeepUntilSchema,
  ListingsProviderInfoSchema,
  LiveTvInfoSchema,
  LiveTvServiceInfoSchema,
  LiveTvServiceStatusSchema,
  LocationTypeSchema,
  MediaAttachmentSchema,
  MediaProtocolSchema,
  MediaSourceInfoSchema,
  MediaSourceTypeSchema,
  MediaStreamSchema,
  MediaStreamTypeSchema,
  MediaUrlSchema,
  MetadataFieldSchema,
  NameGuidPairSchema,
  NameIdPairSchema,
  NameValuePairSchema,
  PlayAccessSchema,
  ProblemDetailsSchema,
  ProgramAudioSchema,
  RecordingStatusSchema,
  SeriesTimerInfoDtoSchema,
  SeriesTimerInfoDtoQueryResultSchema,
  SetChannelMappingDtoSchema,
  SubtitleDeliveryMethodSchema,
  TimerInfoDtoSchema,
  TimerInfoDtoQueryResultSchema,
  TransportStreamTimestampSchema,
  TunerChannelMappingSchema,
  TunerHostInfoSchema,
  UserItemDataDtoSchema,
  Video3DFormatSchema,
  VideoTypeSchema,
} from '../../components/schemas'
import { LivetvModel } from './model'

export const livetv = new Elysia()
  .model({
    BaseItemDto: BaseItemDtoSchema,
    BaseItemDtoQueryResult: BaseItemDtoQueryResultSchema,
    BaseItemPerson: BaseItemPersonSchema,
    ChannelMappingOptionsDto: ChannelMappingOptionsDtoSchema,
    ChannelType: ChannelTypeSchema,
    ChapterInfo: ChapterInfoSchema,
    DayOfWeek: DayOfWeekSchema,
    DayPattern: DayPatternSchema,
    ExternalUrl: ExternalUrlSchema,
    GetProgramsDto: GetProgramsDtoSchema,
    GuideInfo: GuideInfoSchema,
    ImageOrientation: ImageOrientationSchema,
    ImageType: ImageTypeSchema,
    IsoType: IsoTypeSchema,
    ItemFields: ItemFieldsSchema,
    KeepUntil: KeepUntilSchema,
    ListingsProviderInfo: ListingsProviderInfoSchema,
    LiveTvInfo: LiveTvInfoSchema,
    LiveTvServiceInfo: LiveTvServiceInfoSchema,
    LiveTvServiceStatus: LiveTvServiceStatusSchema,
    LocationType: LocationTypeSchema,
    MediaAttachment: MediaAttachmentSchema,
    MediaProtocol: MediaProtocolSchema,
    MediaSourceInfo: MediaSourceInfoSchema,
    MediaSourceType: MediaSourceTypeSchema,
    MediaStream: MediaStreamSchema,
    MediaStreamType: MediaStreamTypeSchema,
    MediaUrl: MediaUrlSchema,
    MetadataField: MetadataFieldSchema,
    NameGuidPair: NameGuidPairSchema,
    NameIdPair: NameIdPairSchema,
    NameValuePair: NameValuePairSchema,
    PlayAccess: PlayAccessSchema,
    ProblemDetails: ProblemDetailsSchema,
    ProgramAudio: ProgramAudioSchema,
    RecordingStatus: RecordingStatusSchema,
    SeriesTimerInfoDto: SeriesTimerInfoDtoSchema,
    SeriesTimerInfoDtoQueryResult: SeriesTimerInfoDtoQueryResultSchema,
    SetChannelMappingDto: SetChannelMappingDtoSchema,
    SubtitleDeliveryMethod: SubtitleDeliveryMethodSchema,
    TimerInfoDto: TimerInfoDtoSchema,
    TimerInfoDtoQueryResult: TimerInfoDtoQueryResultSchema,
    TransportStreamTimestamp: TransportStreamTimestampSchema,
    TunerChannelMapping: TunerChannelMappingSchema,
    TunerHostInfo: TunerHostInfoSchema,
    UserItemDataDto: UserItemDataDtoSchema,
    Video3DFormat: Video3DFormatSchema,
    VideoType: VideoTypeSchema,
  })
  .get('/LiveTv/ChannelMappingOptions', ({ query }) => { throw new Error('Not implemented') }, {
    query: LivetvModel.GetChannelMappingOptionsQuery,
    response: { 200: 'ChannelMappingOptionsDto', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['LiveTv'],
      summary: 'Get channel mapping options.',
      operationId: 'GetChannelMappingOptions',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .post('/LiveTv/ChannelMappings', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SetChannelMappingDto',
    response: { 200: 'TunerChannelMapping', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['LiveTv'],
      summary: 'Set channel mappings.',
      operationId: 'SetChannelMapping',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .get('/LiveTv/Channels', ({ query }) => { throw new Error('Not implemented') }, {
    query: LivetvModel.GetLiveTvChannelsQuery,
    response: { 200: 'BaseItemDtoQueryResult', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['LiveTv'],
      summary: 'Gets available live tv channels.',
      operationId: 'GetLiveTvChannels',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .get('/LiveTv/Channels/:channelId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: LivetvModel.GetChannelParams,
    query: LivetvModel.GetChannelQuery,
    response: { 200: 'BaseItemDto', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['LiveTv'],
      summary: 'Gets a live tv channel.',
      operationId: 'GetChannel',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .get('/LiveTv/GuideInfo', () => { throw new Error('Not implemented') }, {
    response: { 200: 'GuideInfo', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['LiveTv'],
      summary: 'Get guid info.',
      operationId: 'GetGuideInfo',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .get('/LiveTv/Info', () => { throw new Error('Not implemented') }, {
    response: { 200: 'LiveTvInfo', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['LiveTv'],
      summary: 'Gets available live tv services.',
      operationId: 'GetLiveTvInfo',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .post('/LiveTv/ListingProviders', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: LivetvModel.AddListingProviderQuery,
    body: 'ListingsProviderInfo',
    response: { 200: 'ListingsProviderInfo', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['LiveTv'],
      summary: 'Adds a listings provider.',
      operationId: 'AddListingProvider',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .delete('/LiveTv/ListingProviders', ({ query }) => { throw new Error('Not implemented') }, {
    query: LivetvModel.DeleteListingProviderQuery,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['LiveTv'],
      summary: 'Delete listing provider.',
      operationId: 'DeleteListingProvider',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .get('/LiveTv/ListingProviders/Default', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ListingsProviderInfo', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['LiveTv'],
      summary: 'Gets default listings provider info.',
      operationId: 'GetDefaultListingProvider',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .get('/LiveTv/ListingProviders/Lineups', ({ query }) => { throw new Error('Not implemented') }, {
    query: LivetvModel.GetLineupsQuery,
    response: { 200: LivetvModel.GetLineupsResponse200, 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['LiveTv'],
      summary: 'Gets available lineups.',
      operationId: 'GetLineups',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .get('/LiveTv/ListingProviders/SchedulesDirect/Countries', () => { throw new Error('Not implemented') }, {
    response: {
      200: LivetvModel.GetSchedulesDirectCountriesResponse200,
      401: t.Void(),
      403: t.Void(),
    },
    detail: {
      tags: ['LiveTv'],
      summary: 'Gets available countries.',
      operationId: 'GetSchedulesDirectCountries',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .get('/LiveTv/LiveRecordings/:recordingId/stream', ({ params }) => { throw new Error('Not implemented') }, {
    params: LivetvModel.GetLiveRecordingFileParams,
    response: { 200: t.Void(), 404: 'ProblemDetails' },
    detail: {
      tags: ['LiveTv'],
      summary: 'Gets a live tv recording stream.',
      operationId: 'GetLiveRecordingFile',
    },
  })
  .get('/LiveTv/LiveStreamFiles/:streamId/stream.:container', ({ params }) => { throw new Error('Not implemented') }, {
    params: LivetvModel.GetLiveStreamFileParams,
    response: { 200: t.Void(), 404: 'ProblemDetails' },
    detail: {
      tags: ['LiveTv'],
      summary: 'Gets a live tv channel stream.',
      operationId: 'GetLiveStreamFile',
    },
  })
  .get('/LiveTv/Programs', ({ query }) => { throw new Error('Not implemented') }, {
    query: LivetvModel.GetLiveTvProgramsQuery,
    response: { 200: 'BaseItemDtoQueryResult', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['LiveTv'],
      summary: 'Gets available live tv epgs.',
      operationId: 'GetLiveTvPrograms',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .post('/LiveTv/Programs', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'GetProgramsDto',
    response: { 200: 'BaseItemDtoQueryResult', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['LiveTv'],
      summary: 'Gets available live tv epgs.',
      operationId: 'GetPrograms',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .get('/LiveTv/Programs/Recommended', ({ query }) => { throw new Error('Not implemented') }, {
    query: LivetvModel.GetRecommendedProgramsQuery,
    response: { 200: 'BaseItemDtoQueryResult', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['LiveTv'],
      summary: 'Gets recommended live tv epgs.',
      operationId: 'GetRecommendedPrograms',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .get('/LiveTv/Programs/:programId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: LivetvModel.GetProgramParams,
    query: LivetvModel.GetProgramQuery,
    response: { 200: 'BaseItemDto', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['LiveTv'],
      summary: 'Gets a live tv program.',
      operationId: 'GetProgram',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .get('/LiveTv/Recordings', ({ query }) => { throw new Error('Not implemented') }, {
    query: LivetvModel.GetRecordingsQuery,
    response: { 200: 'BaseItemDtoQueryResult', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['LiveTv'],
      summary: 'Gets live tv recordings.',
      operationId: 'GetRecordings',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .get('/LiveTv/Recordings/Folders', ({ query }) => { throw new Error('Not implemented') }, {
    query: LivetvModel.GetRecordingFoldersQuery,
    response: { 200: 'BaseItemDtoQueryResult', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['LiveTv'],
      summary: 'Gets recording folders.',
      operationId: 'GetRecordingFolders',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .get('/LiveTv/Recordings/Groups', ({ query }) => { throw new Error('Not implemented') }, {
    query: LivetvModel.GetRecordingGroupsQuery,
    response: { 200: 'BaseItemDtoQueryResult', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['LiveTv'],
      summary: 'Gets live tv recording groups.',
      operationId: 'GetRecordingGroups',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .get('/LiveTv/Recordings/Groups/:groupId', ({ params }) => { throw new Error('Not implemented') }, {
    params: LivetvModel.GetRecordingGroupParams,
    response: { 401: t.Void(), 403: t.Void(), 404: 'ProblemDetails' },
    detail: {
      tags: ['LiveTv'],
      summary: 'Get recording group.',
      operationId: 'GetRecordingGroup',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .get('/LiveTv/Recordings/Series', ({ query }) => { throw new Error('Not implemented') }, {
    query: LivetvModel.GetRecordingsSeriesQuery,
    response: { 200: 'BaseItemDtoQueryResult', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['LiveTv'],
      summary: 'Gets live tv recording series.',
      operationId: 'GetRecordingsSeries',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .get('/LiveTv/Recordings/:recordingId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: LivetvModel.GetRecordingParams,
    query: LivetvModel.GetRecordingQuery,
    response: { 200: 'BaseItemDto', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['LiveTv'],
      summary: 'Gets a live tv recording.',
      operationId: 'GetRecording',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .delete('/LiveTv/Recordings/:recordingId', ({ params }) => { throw new Error('Not implemented') }, {
    params: LivetvModel.DeleteRecordingParams,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 404: 'ProblemDetails' },
    detail: {
      tags: ['LiveTv'],
      summary: 'Deletes a live tv recording.',
      operationId: 'DeleteRecording',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .get('/LiveTv/SeriesTimers', ({ query }) => { throw new Error('Not implemented') }, {
    query: LivetvModel.GetSeriesTimersQuery,
    response: { 200: 'SeriesTimerInfoDtoQueryResult', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['LiveTv'],
      summary: 'Gets live tv series timers.',
      operationId: 'GetSeriesTimers',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .post('/LiveTv/SeriesTimers', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SeriesTimerInfoDto',
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['LiveTv'],
      summary: 'Creates a live tv series timer.',
      operationId: 'CreateSeriesTimer',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .get('/LiveTv/SeriesTimers/:timerId', ({ params }) => { throw new Error('Not implemented') }, {
    params: LivetvModel.GetSeriesTimerParams,
    response: { 200: 'SeriesTimerInfoDto', 401: t.Void(), 403: t.Void(), 404: 'ProblemDetails' },
    detail: {
      tags: ['LiveTv'],
      summary: 'Gets a live tv series timer.',
      operationId: 'GetSeriesTimer',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .post('/LiveTv/SeriesTimers/:timerId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: LivetvModel.UpdateSeriesTimerParams,
    body: 'SeriesTimerInfoDto',
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['LiveTv'],
      summary: 'Updates a live tv series timer.',
      operationId: 'UpdateSeriesTimer',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .delete('/LiveTv/SeriesTimers/:timerId', ({ params }) => { throw new Error('Not implemented') }, {
    params: LivetvModel.CancelSeriesTimerParams,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['LiveTv'],
      summary: 'Cancels a live tv series timer.',
      operationId: 'CancelSeriesTimer',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .get('/LiveTv/Timers', ({ query }) => { throw new Error('Not implemented') }, {
    query: LivetvModel.GetTimersQuery,
    response: { 200: 'TimerInfoDtoQueryResult', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['LiveTv'],
      summary: 'Gets the live tv timers.',
      operationId: 'GetTimers',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .post('/LiveTv/Timers', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TimerInfoDto',
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['LiveTv'],
      summary: 'Creates a live tv timer.',
      operationId: 'CreateTimer',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .get('/LiveTv/Timers/Defaults', ({ query }) => { throw new Error('Not implemented') }, {
    query: LivetvModel.GetDefaultTimerQuery,
    response: { 200: 'SeriesTimerInfoDto', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['LiveTv'],
      summary: 'Gets the default values for a new timer.',
      operationId: 'GetDefaultTimer',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .get('/LiveTv/Timers/:timerId', ({ params }) => { throw new Error('Not implemented') }, {
    params: LivetvModel.GetTimerParams,
    response: { 200: 'TimerInfoDto', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['LiveTv'],
      summary: 'Gets a timer.',
      operationId: 'GetTimer',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .post('/LiveTv/Timers/:timerId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: LivetvModel.UpdateTimerParams,
    body: 'TimerInfoDto',
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['LiveTv'],
      summary: 'Updates a live tv timer.',
      operationId: 'UpdateTimer',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .delete('/LiveTv/Timers/:timerId', ({ params }) => { throw new Error('Not implemented') }, {
    params: LivetvModel.CancelTimerParams,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['LiveTv'],
      summary: 'Cancels a live tv timer.',
      operationId: 'CancelTimer',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .post('/LiveTv/TunerHosts', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TunerHostInfo',
    response: { 200: 'TunerHostInfo', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['LiveTv'],
      summary: 'Adds a tuner host.',
      operationId: 'AddTunerHost',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .delete('/LiveTv/TunerHosts', ({ query }) => { throw new Error('Not implemented') }, {
    query: LivetvModel.DeleteTunerHostQuery,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['LiveTv'],
      summary: 'Deletes a tuner host.',
      operationId: 'DeleteTunerHost',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .get('/LiveTv/TunerHosts/Types', () => { throw new Error('Not implemented') }, {
    response: { 200: LivetvModel.GetTunerHostTypesResponse200, 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['LiveTv'],
      summary: 'Get tuner host types.',
      operationId: 'GetTunerHostTypes',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .get('/LiveTv/Tuners/Discover', ({ query }) => { throw new Error('Not implemented') }, {
    query: LivetvModel.DiscoverTunersQuery,
    response: { 200: LivetvModel.DiscoverTunersResponse200, 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['LiveTv'],
      summary: 'Discover tuners.',
      operationId: 'DiscoverTuners',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .get('/LiveTv/Tuners/Discvover', ({ query }) => { throw new Error('Not implemented') }, {
    query: LivetvModel.DiscvoverTunersQuery,
    response: { 200: LivetvModel.DiscvoverTunersResponse200, 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['LiveTv'],
      summary: 'Discover tuners.',
      operationId: 'DiscvoverTuners',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .post('/LiveTv/Tuners/:tunerId/Reset', ({ params }) => { throw new Error('Not implemented') }, {
    params: LivetvModel.ResetTunerParams,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['LiveTv'],
      summary: 'Resets a tv tuner.',
      operationId: 'ResetTuner',
      security: [{ CustomAuthentication: [] }],
    },
  })
