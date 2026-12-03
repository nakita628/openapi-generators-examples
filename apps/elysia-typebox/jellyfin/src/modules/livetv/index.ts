import { Elysia, t } from 'elysia'
import {
  AudioSpatialFormatSchema,
  BaseItemDtoSchema,
  BaseItemDtoQueryResultSchema,
  BaseItemKindSchema,
  BaseItemPersonSchema,
  ChannelMappingOptionsDtoSchema,
  ChannelTypeSchema,
  ChapterInfoSchema,
  CollectionTypeSchema,
  DayOfWeekSchema,
  DayPatternSchema,
  ExternalUrlSchema,
  ExtraTypeSchema,
  GetProgramsDtoSchema,
  GuideInfoSchema,
  ImageOrientationSchema,
  ImageTypeSchema,
  IsoTypeSchema,
  ItemFieldsSchema,
  ItemSortBySchema,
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
  MediaStreamProtocolSchema,
  MediaStreamTypeSchema,
  MediaTypeSchema,
  MediaUrlSchema,
  MetadataFieldSchema,
  NameGuidPairSchema,
  NameIdPairSchema,
  NameValuePairSchema,
  PersonKindSchema,
  PlayAccessSchema,
  ProblemDetailsSchema,
  ProgramAudioSchema,
  RecordingStatusSchema,
  SeriesTimerInfoDtoSchema,
  SeriesTimerInfoDtoQueryResultSchema,
  SetChannelMappingDtoSchema,
  SortOrderSchema,
  SubtitleDeliveryMethodSchema,
  TimerInfoDtoSchema,
  TimerInfoDtoQueryResultSchema,
  TransportStreamTimestampSchema,
  TrickplayInfoDtoSchema,
  TunerChannelMappingSchema,
  TunerHostInfoSchema,
  UserItemDataDtoSchema,
  Video3DFormatSchema,
  VideoRangeSchema,
  VideoRangeTypeSchema,
  VideoTypeSchema,
} from '../../components/schemas'
import { LivetvModel } from './model'

export const livetv = new Elysia()
  .model({
    AudioSpatialFormat: AudioSpatialFormatSchema,
    BaseItemDto: BaseItemDtoSchema,
    BaseItemDtoQueryResult: BaseItemDtoQueryResultSchema,
    BaseItemKind: BaseItemKindSchema,
    BaseItemPerson: BaseItemPersonSchema,
    ChannelMappingOptionsDto: ChannelMappingOptionsDtoSchema,
    ChannelType: ChannelTypeSchema,
    ChapterInfo: ChapterInfoSchema,
    CollectionType: CollectionTypeSchema,
    DayOfWeek: DayOfWeekSchema,
    DayPattern: DayPatternSchema,
    ExternalUrl: ExternalUrlSchema,
    ExtraType: ExtraTypeSchema,
    GetProgramsDto: GetProgramsDtoSchema,
    GuideInfo: GuideInfoSchema,
    ImageOrientation: ImageOrientationSchema,
    ImageType: ImageTypeSchema,
    IsoType: IsoTypeSchema,
    ItemFields: ItemFieldsSchema,
    ItemSortBy: ItemSortBySchema,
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
    MediaStreamProtocol: MediaStreamProtocolSchema,
    MediaStreamType: MediaStreamTypeSchema,
    MediaType: MediaTypeSchema,
    MediaUrl: MediaUrlSchema,
    MetadataField: MetadataFieldSchema,
    NameGuidPair: NameGuidPairSchema,
    NameIdPair: NameIdPairSchema,
    NameValuePair: NameValuePairSchema,
    PersonKind: PersonKindSchema,
    PlayAccess: PlayAccessSchema,
    ProblemDetails: ProblemDetailsSchema,
    ProgramAudio: ProgramAudioSchema,
    RecordingStatus: RecordingStatusSchema,
    SeriesTimerInfoDto: SeriesTimerInfoDtoSchema,
    SeriesTimerInfoDtoQueryResult: SeriesTimerInfoDtoQueryResultSchema,
    SetChannelMappingDto: SetChannelMappingDtoSchema,
    SortOrder: SortOrderSchema,
    SubtitleDeliveryMethod: SubtitleDeliveryMethodSchema,
    TimerInfoDto: TimerInfoDtoSchema,
    TimerInfoDtoQueryResult: TimerInfoDtoQueryResultSchema,
    TransportStreamTimestamp: TransportStreamTimestampSchema,
    TrickplayInfoDto: TrickplayInfoDtoSchema,
    TunerChannelMapping: TunerChannelMappingSchema,
    TunerHostInfo: TunerHostInfoSchema,
    UserItemDataDto: UserItemDataDtoSchema,
    Video3DFormat: Video3DFormatSchema,
    VideoRange: VideoRangeSchema,
    VideoRangeType: VideoRangeTypeSchema,
    VideoType: VideoTypeSchema,
  })
  .get('/LiveTv/ChannelMappingOptions', ({ query }) => { throw new Error('Not implemented') }, {
    query: LivetvModel.GetChannelMappingOptionsQuery,
    response: { 200: 'ChannelMappingOptionsDto', 401: t.Void(), 403: t.Void(), 503: t.Void() },
    detail: {
      tags: ['LiveTv'],
      summary: 'Get channel mapping options.',
      operationId: 'GetChannelMappingOptions',
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    },
  })
  .post('/LiveTv/ChannelMappings', ({ body }) => { throw new Error('Not implemented') }, {
    body: LivetvModel.SetChannelMappingBody,
    response: { 200: 'TunerChannelMapping', 401: t.Void(), 403: t.Void(), 503: t.Void() },
    detail: {
      tags: ['LiveTv'],
      summary: 'Set channel mappings.',
      operationId: 'SetChannelMapping',
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    },
  })
  .get('/LiveTv/Channels', ({ query }) => { throw new Error('Not implemented') }, {
    query: LivetvModel.GetLiveTvChannelsQuery,
    response: { 200: 'BaseItemDtoQueryResult', 401: t.Void(), 403: t.Void(), 503: t.Void() },
    detail: {
      tags: ['LiveTv'],
      summary: 'Gets available live tv channels.',
      operationId: 'GetLiveTvChannels',
      security: [{ CustomAuthentication: ['LiveTvAccess', 'DefaultAuthorization'] }],
    },
  })
  .get('/LiveTv/Channels/:channelId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: LivetvModel.GetChannelParams,
    query: LivetvModel.GetChannelQuery,
    response: {
      200: 'BaseItemDto',
      401: t.Void(),
      403: t.Void(),
      404: 'ProblemDetails',
      503: t.Void(),
    },
    detail: {
      tags: ['LiveTv'],
      summary: 'Gets a live tv channel.',
      operationId: 'GetChannel',
      security: [{ CustomAuthentication: ['LiveTvAccess', 'DefaultAuthorization'] }],
    },
  })
  .get('/LiveTv/GuideInfo', () => { throw new Error('Not implemented') }, {
    response: { 200: 'GuideInfo', 401: t.Void(), 403: t.Void(), 503: t.Void() },
    detail: {
      tags: ['LiveTv'],
      summary: 'Get guide info.',
      operationId: 'GetGuideInfo',
      security: [{ CustomAuthentication: ['LiveTvAccess', 'DefaultAuthorization'] }],
    },
  })
  .get('/LiveTv/Info', () => { throw new Error('Not implemented') }, {
    response: { 200: 'LiveTvInfo', 401: t.Void(), 403: t.Void(), 503: t.Void() },
    detail: {
      tags: ['LiveTv'],
      summary: 'Gets available live tv services.',
      operationId: 'GetLiveTvInfo',
      security: [{ CustomAuthentication: ['LiveTvAccess', 'DefaultAuthorization'] }],
    },
  })
  .post('/LiveTv/ListingProviders', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: LivetvModel.AddListingProviderQuery,
    body: LivetvModel.AddListingProviderBody,
    response: { 200: 'ListingsProviderInfo', 401: t.Void(), 403: t.Void(), 503: t.Void() },
    detail: {
      tags: ['LiveTv'],
      summary: 'Adds a listings provider.',
      operationId: 'AddListingProvider',
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    },
  })
  .delete('/LiveTv/ListingProviders', ({ query }) => { throw new Error('Not implemented') }, {
    query: LivetvModel.DeleteListingProviderQuery,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 503: t.Void() },
    detail: {
      tags: ['LiveTv'],
      summary: 'Delete listing provider.',
      operationId: 'DeleteListingProvider',
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    },
  })
  .get('/LiveTv/ListingProviders/Default', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ListingsProviderInfo', 401: t.Void(), 403: t.Void(), 503: t.Void() },
    detail: {
      tags: ['LiveTv'],
      summary: 'Gets default listings provider info.',
      operationId: 'GetDefaultListingProvider',
      security: [{ CustomAuthentication: ['LiveTvAccess', 'DefaultAuthorization'] }],
    },
  })
  .get('/LiveTv/ListingProviders/Lineups', ({ query }) => { throw new Error('Not implemented') }, {
    query: LivetvModel.GetLineupsQuery,
    response: {
      200: LivetvModel.GetLineupsResponse200,
      401: t.Void(),
      403: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['LiveTv'],
      summary: 'Gets available lineups.',
      operationId: 'GetLineups',
      security: [{ CustomAuthentication: ['LiveTvAccess', 'DefaultAuthorization'] }],
    },
  })
  .get('/LiveTv/ListingProviders/SchedulesDirect/Countries', () => { throw new Error('Not implemented') }, {
    response: {
      200: LivetvModel.GetSchedulesDirectCountriesResponse200,
      401: t.Void(),
      403: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['LiveTv'],
      summary: 'Gets available countries.',
      operationId: 'GetSchedulesDirectCountries',
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    },
  })
  .get('/LiveTv/LiveRecordings/:recordingId/stream', ({ params }) => { throw new Error('Not implemented') }, {
    params: LivetvModel.GetLiveRecordingFileParams,
    response: { 200: t.Void(), 404: 'ProblemDetails', 503: t.Void() },
    detail: {
      tags: ['LiveTv'],
      summary: 'Gets a live tv recording stream.',
      operationId: 'GetLiveRecordingFile',
    },
  })
  .get('/LiveTv/LiveStreamFiles/:streamId/stream.:container', ({ params }) => { throw new Error('Not implemented') }, {
    params: LivetvModel.GetLiveStreamFileParams,
    response: { 200: t.Void(), 404: 'ProblemDetails', 503: t.Void() },
    detail: {
      tags: ['LiveTv'],
      summary: 'Gets a live tv channel stream.',
      operationId: 'GetLiveStreamFile',
    },
  })
  .get('/LiveTv/Programs', ({ query }) => { throw new Error('Not implemented') }, {
    query: LivetvModel.GetLiveTvProgramsQuery,
    response: { 200: 'BaseItemDtoQueryResult', 401: t.Void(), 403: t.Void(), 503: t.Void() },
    detail: {
      tags: ['LiveTv'],
      summary: 'Gets available live tv epgs.',
      operationId: 'GetLiveTvPrograms',
      security: [{ CustomAuthentication: ['LiveTvAccess', 'DefaultAuthorization'] }],
    },
  })
  .post('/LiveTv/Programs', ({ body }) => { throw new Error('Not implemented') }, {
    body: LivetvModel.GetProgramsBody,
    response: { 200: 'BaseItemDtoQueryResult', 401: t.Void(), 403: t.Void(), 503: t.Void() },
    detail: {
      tags: ['LiveTv'],
      summary: 'Gets available live tv epgs.',
      operationId: 'GetPrograms',
      security: [{ CustomAuthentication: ['LiveTvAccess', 'DefaultAuthorization'] }],
    },
  })
  .get('/LiveTv/Programs/:programId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: LivetvModel.GetProgramParams,
    query: LivetvModel.GetProgramQuery,
    response: {
      200: 'BaseItemDto',
      401: t.Void(),
      403: t.Void(),
      404: 'ProblemDetails',
      503: t.Void(),
    },
    detail: {
      tags: ['LiveTv'],
      summary: 'Gets a live tv program.',
      operationId: 'GetProgram',
      security: [{ CustomAuthentication: ['LiveTvAccess', 'DefaultAuthorization'] }],
    },
  })
  .get('/LiveTv/Programs/Recommended', ({ query }) => { throw new Error('Not implemented') }, {
    query: LivetvModel.GetRecommendedProgramsQuery,
    response: { 200: 'BaseItemDtoQueryResult', 401: t.Void(), 403: t.Void(), 503: t.Void() },
    detail: {
      tags: ['LiveTv'],
      summary: 'Gets recommended live tv epgs.',
      operationId: 'GetRecommendedPrograms',
      security: [{ CustomAuthentication: ['LiveTvAccess', 'DefaultAuthorization'] }],
    },
  })
  .get('/LiveTv/Recordings', ({ query }) => { throw new Error('Not implemented') }, {
    query: LivetvModel.GetRecordingsQuery,
    response: { 200: 'BaseItemDtoQueryResult', 401: t.Void(), 403: t.Void(), 503: t.Void() },
    detail: {
      tags: ['LiveTv'],
      summary: 'Gets live tv recordings.',
      operationId: 'GetRecordings',
      security: [{ CustomAuthentication: ['LiveTvAccess', 'DefaultAuthorization'] }],
    },
  })
  .get('/LiveTv/Recordings/:recordingId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: LivetvModel.GetRecordingParams,
    query: LivetvModel.GetRecordingQuery,
    response: {
      200: 'BaseItemDto',
      401: t.Void(),
      403: t.Void(),
      404: 'ProblemDetails',
      503: t.Void(),
    },
    detail: {
      tags: ['LiveTv'],
      summary: 'Gets a live tv recording.',
      operationId: 'GetRecording',
      security: [{ CustomAuthentication: ['LiveTvAccess', 'DefaultAuthorization'] }],
    },
  })
  .delete('/LiveTv/Recordings/:recordingId', ({ params }) => { throw new Error('Not implemented') }, {
    params: LivetvModel.DeleteRecordingParams,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 404: 'ProblemDetails', 503: t.Void() },
    detail: {
      tags: ['LiveTv'],
      summary: 'Deletes a live tv recording.',
      operationId: 'DeleteRecording',
      security: [{ CustomAuthentication: ['LiveTvManagement', 'DefaultAuthorization'] }],
    },
  })
  .get('/LiveTv/Recordings/Folders', ({ query }) => { throw new Error('Not implemented') }, {
    query: LivetvModel.GetRecordingFoldersQuery,
    response: { 200: 'BaseItemDtoQueryResult', 401: t.Void(), 403: t.Void(), 503: t.Void() },
    detail: {
      tags: ['LiveTv'],
      summary: 'Gets recording folders.',
      operationId: 'GetRecordingFolders',
      security: [{ CustomAuthentication: ['LiveTvAccess', 'DefaultAuthorization'] }],
    },
  })
  .get('/LiveTv/SeriesTimers', ({ query }) => { throw new Error('Not implemented') }, {
    query: LivetvModel.GetSeriesTimersQuery,
    response: { 200: 'SeriesTimerInfoDtoQueryResult', 401: t.Void(), 403: t.Void(), 503: t.Void() },
    detail: {
      tags: ['LiveTv'],
      summary: 'Gets live tv series timers.',
      operationId: 'GetSeriesTimers',
      security: [{ CustomAuthentication: ['LiveTvAccess', 'DefaultAuthorization'] }],
    },
  })
  .post('/LiveTv/SeriesTimers', ({ body }) => { throw new Error('Not implemented') }, {
    body: LivetvModel.CreateSeriesTimerBody,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 503: t.Void() },
    detail: {
      tags: ['LiveTv'],
      summary: 'Creates a live tv series timer.',
      operationId: 'CreateSeriesTimer',
      security: [{ CustomAuthentication: ['LiveTvManagement', 'DefaultAuthorization'] }],
    },
  })
  .get('/LiveTv/SeriesTimers/:timerId', ({ params }) => { throw new Error('Not implemented') }, {
    params: LivetvModel.GetSeriesTimerParams,
    response: {
      200: 'SeriesTimerInfoDto',
      401: t.Void(),
      403: t.Void(),
      404: 'ProblemDetails',
      503: t.Void(),
    },
    detail: {
      tags: ['LiveTv'],
      summary: 'Gets a live tv series timer.',
      operationId: 'GetSeriesTimer',
      security: [{ CustomAuthentication: ['LiveTvAccess', 'DefaultAuthorization'] }],
    },
  })
  .post('/LiveTv/SeriesTimers/:timerId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: LivetvModel.UpdateSeriesTimerParams,
    body: LivetvModel.UpdateSeriesTimerBody,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 503: t.Void() },
    detail: {
      tags: ['LiveTv'],
      summary: 'Updates a live tv series timer.',
      operationId: 'UpdateSeriesTimer',
      security: [{ CustomAuthentication: ['LiveTvManagement', 'DefaultAuthorization'] }],
    },
  })
  .delete('/LiveTv/SeriesTimers/:timerId', ({ params }) => { throw new Error('Not implemented') }, {
    params: LivetvModel.CancelSeriesTimerParams,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 503: t.Void() },
    detail: {
      tags: ['LiveTv'],
      summary: 'Cancels a live tv series timer.',
      operationId: 'CancelSeriesTimer',
      security: [{ CustomAuthentication: ['LiveTvManagement', 'DefaultAuthorization'] }],
    },
  })
  .get('/LiveTv/Timers', ({ query }) => { throw new Error('Not implemented') }, {
    query: LivetvModel.GetTimersQuery,
    response: { 200: 'TimerInfoDtoQueryResult', 401: t.Void(), 403: t.Void(), 503: t.Void() },
    detail: {
      tags: ['LiveTv'],
      summary: 'Gets the live tv timers.',
      operationId: 'GetTimers',
      security: [{ CustomAuthentication: ['LiveTvAccess', 'DefaultAuthorization'] }],
    },
  })
  .post('/LiveTv/Timers', ({ body }) => { throw new Error('Not implemented') }, {
    body: LivetvModel.CreateTimerBody,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 503: t.Void() },
    detail: {
      tags: ['LiveTv'],
      summary: 'Creates a live tv timer.',
      operationId: 'CreateTimer',
      security: [{ CustomAuthentication: ['LiveTvManagement', 'DefaultAuthorization'] }],
    },
  })
  .get('/LiveTv/Timers/:timerId', ({ params }) => { throw new Error('Not implemented') }, {
    params: LivetvModel.GetTimerParams,
    response: { 200: 'TimerInfoDto', 401: t.Void(), 403: t.Void(), 503: t.Void() },
    detail: {
      tags: ['LiveTv'],
      summary: 'Gets a timer.',
      operationId: 'GetTimer',
      security: [{ CustomAuthentication: ['LiveTvAccess', 'DefaultAuthorization'] }],
    },
  })
  .post('/LiveTv/Timers/:timerId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: LivetvModel.UpdateTimerParams,
    body: LivetvModel.UpdateTimerBody,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 503: t.Void() },
    detail: {
      tags: ['LiveTv'],
      summary: 'Updates a live tv timer.',
      operationId: 'UpdateTimer',
      security: [{ CustomAuthentication: ['LiveTvManagement', 'DefaultAuthorization'] }],
    },
  })
  .delete('/LiveTv/Timers/:timerId', ({ params }) => { throw new Error('Not implemented') }, {
    params: LivetvModel.CancelTimerParams,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 503: t.Void() },
    detail: {
      tags: ['LiveTv'],
      summary: 'Cancels a live tv timer.',
      operationId: 'CancelTimer',
      security: [{ CustomAuthentication: ['LiveTvManagement', 'DefaultAuthorization'] }],
    },
  })
  .get('/LiveTv/Timers/Defaults', ({ query }) => { throw new Error('Not implemented') }, {
    query: LivetvModel.GetDefaultTimerQuery,
    response: { 200: 'SeriesTimerInfoDto', 401: t.Void(), 403: t.Void(), 503: t.Void() },
    detail: {
      tags: ['LiveTv'],
      summary: 'Gets the default values for a new timer.',
      operationId: 'GetDefaultTimer',
      security: [{ CustomAuthentication: ['LiveTvAccess', 'DefaultAuthorization'] }],
    },
  })
  .post('/LiveTv/TunerHosts', ({ body }) => { throw new Error('Not implemented') }, {
    body: LivetvModel.AddTunerHostBody,
    response: { 200: 'TunerHostInfo', 401: t.Void(), 403: t.Void(), 503: t.Void() },
    detail: {
      tags: ['LiveTv'],
      summary: 'Adds a tuner host.',
      operationId: 'AddTunerHost',
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    },
  })
  .delete('/LiveTv/TunerHosts', ({ query }) => { throw new Error('Not implemented') }, {
    query: LivetvModel.DeleteTunerHostQuery,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 503: t.Void() },
    detail: {
      tags: ['LiveTv'],
      summary: 'Deletes a tuner host.',
      operationId: 'DeleteTunerHost',
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    },
  })
  .get('/LiveTv/TunerHosts/Types', () => { throw new Error('Not implemented') }, {
    response: {
      200: LivetvModel.GetTunerHostTypesResponse200,
      401: t.Void(),
      403: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['LiveTv'],
      summary: 'Get tuner host types.',
      operationId: 'GetTunerHostTypes',
      security: [{ CustomAuthentication: ['LiveTvAccess', 'DefaultAuthorization'] }],
    },
  })
  .post('/LiveTv/Tuners/:tunerId/Reset', ({ params }) => { throw new Error('Not implemented') }, {
    params: LivetvModel.ResetTunerParams,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 503: t.Void() },
    detail: {
      tags: ['LiveTv'],
      summary: 'Resets a tv tuner.',
      operationId: 'ResetTuner',
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    },
  })
  .get('/LiveTv/Tuners/Discover', ({ query }) => { throw new Error('Not implemented') }, {
    query: LivetvModel.DiscoverTunersQuery,
    response: {
      200: LivetvModel.DiscoverTunersResponse200,
      401: t.Void(),
      403: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['LiveTv'],
      summary: 'Discover tuners.',
      operationId: 'DiscoverTuners',
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    },
  })
  .get('/LiveTv/Tuners/Discvover', ({ query }) => { throw new Error('Not implemented') }, {
    query: LivetvModel.DiscvoverTunersQuery,
    response: {
      200: LivetvModel.DiscvoverTunersResponse200,
      401: t.Void(),
      403: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['LiveTv'],
      summary: 'Discover tuners.',
      operationId: 'DiscvoverTuners',
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    },
  })
