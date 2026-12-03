import { Elysia, t } from 'elysia'
import {
  AddVirtualFolderDtoSchema,
  AudioSpatialFormatSchema,
  BaseItemDtoSchema,
  BaseItemDtoQueryResultSchema,
  BaseItemKindSchema,
  BaseItemPersonSchema,
  ChannelTypeSchema,
  ChapterInfoSchema,
  CollectionTypeSchema,
  CollectionTypeOptionsSchema,
  DayOfWeekSchema,
  EmbeddedSubtitleOptionsSchema,
  ExternalUrlSchema,
  ExtraTypeSchema,
  ImageOptionSchema,
  ImageOrientationSchema,
  ImageTypeSchema,
  IsoTypeSchema,
  LibraryOptionsSchema,
  LocationTypeSchema,
  MediaAttachmentSchema,
  MediaPathDtoSchema,
  MediaPathInfoSchema,
  MediaProtocolSchema,
  MediaSourceInfoSchema,
  MediaSourceTypeSchema,
  MediaStreamSchema,
  MediaStreamProtocolSchema,
  MediaStreamTypeSchema,
  MediaTypeSchema,
  MediaUpdateInfoDtoSchema,
  MediaUpdateInfoPathDtoSchema,
  MediaUrlSchema,
  MetadataFieldSchema,
  NameGuidPairSchema,
  PersonKindSchema,
  PlayAccessSchema,
  ProblemDetailsSchema,
  ProgramAudioSchema,
  SubtitleDeliveryMethodSchema,
  TransportStreamTimestampSchema,
  TrickplayInfoDtoSchema,
  TypeOptionsSchema,
  UpdateLibraryOptionsDtoSchema,
  UpdateMediaPathRequestDtoSchema,
  UserItemDataDtoSchema,
  Video3DFormatSchema,
  VideoRangeSchema,
  VideoRangeTypeSchema,
  VideoTypeSchema,
  VirtualFolderInfoSchema,
} from '../../components/schemas'
import { LibraryModel } from './model'

export const library = new Elysia()
  .model({
    AddVirtualFolderDto: AddVirtualFolderDtoSchema,
    AudioSpatialFormat: AudioSpatialFormatSchema,
    BaseItemDto: BaseItemDtoSchema,
    BaseItemDtoQueryResult: BaseItemDtoQueryResultSchema,
    BaseItemKind: BaseItemKindSchema,
    BaseItemPerson: BaseItemPersonSchema,
    ChannelType: ChannelTypeSchema,
    ChapterInfo: ChapterInfoSchema,
    CollectionType: CollectionTypeSchema,
    CollectionTypeOptions: CollectionTypeOptionsSchema,
    DayOfWeek: DayOfWeekSchema,
    EmbeddedSubtitleOptions: EmbeddedSubtitleOptionsSchema,
    ExternalUrl: ExternalUrlSchema,
    ExtraType: ExtraTypeSchema,
    ImageOption: ImageOptionSchema,
    ImageOrientation: ImageOrientationSchema,
    ImageType: ImageTypeSchema,
    IsoType: IsoTypeSchema,
    LibraryOptions: LibraryOptionsSchema,
    LocationType: LocationTypeSchema,
    MediaAttachment: MediaAttachmentSchema,
    MediaPathDto: MediaPathDtoSchema,
    MediaPathInfo: MediaPathInfoSchema,
    MediaProtocol: MediaProtocolSchema,
    MediaSourceInfo: MediaSourceInfoSchema,
    MediaSourceType: MediaSourceTypeSchema,
    MediaStream: MediaStreamSchema,
    MediaStreamProtocol: MediaStreamProtocolSchema,
    MediaStreamType: MediaStreamTypeSchema,
    MediaType: MediaTypeSchema,
    MediaUpdateInfoDto: MediaUpdateInfoDtoSchema,
    MediaUpdateInfoPathDto: MediaUpdateInfoPathDtoSchema,
    MediaUrl: MediaUrlSchema,
    MetadataField: MetadataFieldSchema,
    NameGuidPair: NameGuidPairSchema,
    PersonKind: PersonKindSchema,
    PlayAccess: PlayAccessSchema,
    ProblemDetails: ProblemDetailsSchema,
    ProgramAudio: ProgramAudioSchema,
    SubtitleDeliveryMethod: SubtitleDeliveryMethodSchema,
    TransportStreamTimestamp: TransportStreamTimestampSchema,
    TrickplayInfoDto: TrickplayInfoDtoSchema,
    TypeOptions: TypeOptionsSchema,
    UpdateLibraryOptionsDto: UpdateLibraryOptionsDtoSchema,
    UpdateMediaPathRequestDto: UpdateMediaPathRequestDtoSchema,
    UserItemDataDto: UserItemDataDtoSchema,
    Video3DFormat: Video3DFormatSchema,
    VideoRange: VideoRangeSchema,
    VideoRangeType: VideoRangeTypeSchema,
    VideoType: VideoTypeSchema,
    VirtualFolderInfo: VirtualFolderInfoSchema,
  })
  .post('/Library/Media/Updated', ({ body }) => { throw new Error('Not implemented') }, {
    body: LibraryModel.PostUpdatedMediaBody,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Library'],
      summary: 'Reports that new movies have been added by an external source.',
      operationId: 'PostUpdatedMedia',
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    },
  })
  .get('/Library/MediaFolders', ({ query }) => { throw new Error('Not implemented') }, {
    query: LibraryModel.GetMediaFoldersQuery,
    response: { 200: 'BaseItemDtoQueryResult', 401: t.Void(), 403: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Library'],
      summary: 'Gets all user media folders.',
      operationId: 'GetMediaFolders',
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    },
  })
  .post('/Library/Movies/Added', ({ query }) => { throw new Error('Not implemented') }, {
    query: LibraryModel.PostAddedMoviesQuery,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Library'],
      summary: 'Reports that new movies have been added by an external source.',
      operationId: 'PostAddedMovies',
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    },
  })
  .post('/Library/Movies/Updated', ({ query }) => { throw new Error('Not implemented') }, {
    query: LibraryModel.PostUpdatedMoviesQuery,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Library'],
      summary: 'Reports that new movies have been added by an external source.',
      operationId: 'PostUpdatedMovies',
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    },
  })
  .get('/Library/PhysicalPaths', () => { throw new Error('Not implemented') }, {
    response: {
      200: LibraryModel.GetPhysicalPathsResponse200,
      401: t.Void(),
      403: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['Library'],
      summary: 'Gets a list of physical paths from virtual folders.',
      operationId: 'GetPhysicalPaths',
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    },
  })
  .post('/Library/Refresh', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Library'],
      summary: 'Starts a library scan.',
      operationId: 'RefreshLibrary',
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    },
  })
  .post('/Library/Series/Added', ({ query }) => { throw new Error('Not implemented') }, {
    query: LibraryModel.PostAddedSeriesQuery,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Library'],
      summary: 'Reports that new episodes of a series have been added by an external source.',
      operationId: 'PostAddedSeries',
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    },
  })
  .post('/Library/Series/Updated', ({ query }) => { throw new Error('Not implemented') }, {
    query: LibraryModel.PostUpdatedSeriesQuery,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Library'],
      summary: 'Reports that new episodes of a series have been added by an external source.',
      operationId: 'PostUpdatedSeries',
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    },
  })
  .get('/Library/VirtualFolders', () => { throw new Error('Not implemented') }, {
    response: {
      200: LibraryModel.GetVirtualFoldersResponse200,
      401: t.Void(),
      403: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['LibraryStructure'],
      summary: 'Gets all virtual folders.',
      operationId: 'GetVirtualFolders',
      security: [{ CustomAuthentication: ['FirstTimeSetupOrElevated', 'DefaultAuthorization'] }],
    },
  })
  .post('/Library/VirtualFolders', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: LibraryModel.AddVirtualFolderQuery,
    body: LibraryModel.AddVirtualFolderBody,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 503: t.Void() },
    detail: {
      tags: ['LibraryStructure'],
      summary: 'Adds a virtual folder.',
      operationId: 'AddVirtualFolder',
      security: [{ CustomAuthentication: ['FirstTimeSetupOrElevated', 'DefaultAuthorization'] }],
    },
  })
  .delete('/Library/VirtualFolders', ({ query }) => { throw new Error('Not implemented') }, {
    query: LibraryModel.RemoveVirtualFolderQuery,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void(), 503: t.Void() },
    detail: {
      tags: ['LibraryStructure'],
      summary: 'Removes a virtual folder.',
      operationId: 'RemoveVirtualFolder',
      security: [{ CustomAuthentication: ['FirstTimeSetupOrElevated', 'DefaultAuthorization'] }],
    },
  })
  .post('/Library/VirtualFolders/LibraryOptions', ({ body }) => { throw new Error('Not implemented') }, {
    body: LibraryModel.UpdateLibraryOptionsBody,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 404: 'ProblemDetails', 503: t.Void() },
    detail: {
      tags: ['LibraryStructure'],
      summary: 'Update library options.',
      operationId: 'UpdateLibraryOptions',
      security: [{ CustomAuthentication: ['FirstTimeSetupOrElevated', 'DefaultAuthorization'] }],
    },
  })
  .post('/Library/VirtualFolders/Name', ({ query }) => { throw new Error('Not implemented') }, {
    query: LibraryModel.RenameVirtualFolderQuery,
    response: {
      204: t.Void(),
      400: 'ProblemDetails',
      401: t.Void(),
      403: t.Void(),
      404: 'ProblemDetails',
      409: 'ProblemDetails',
      503: t.Void(),
    },
    detail: {
      tags: ['LibraryStructure'],
      summary: 'Renames a virtual folder.',
      operationId: 'RenameVirtualFolder',
      security: [{ CustomAuthentication: ['FirstTimeSetupOrElevated', 'DefaultAuthorization'] }],
    },
  })
  .post('/Library/VirtualFolders/Paths', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: LibraryModel.AddMediaPathQuery,
    body: LibraryModel.AddMediaPathBody,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 503: t.Void() },
    detail: {
      tags: ['LibraryStructure'],
      summary: 'Add a media path to a library.',
      operationId: 'AddMediaPath',
      security: [{ CustomAuthentication: ['FirstTimeSetupOrElevated', 'DefaultAuthorization'] }],
    },
  })
  .delete('/Library/VirtualFolders/Paths', ({ query }) => { throw new Error('Not implemented') }, {
    query: LibraryModel.RemoveMediaPathQuery,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 503: t.Void() },
    detail: {
      tags: ['LibraryStructure'],
      summary: 'Remove a media path.',
      operationId: 'RemoveMediaPath',
      security: [{ CustomAuthentication: ['FirstTimeSetupOrElevated', 'DefaultAuthorization'] }],
    },
  })
  .post('/Library/VirtualFolders/Paths/Update', ({ body }) => { throw new Error('Not implemented') }, {
    body: LibraryModel.UpdateMediaPathBody,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 503: t.Void() },
    detail: {
      tags: ['LibraryStructure'],
      summary: 'Updates a media path.',
      operationId: 'UpdateMediaPath',
      security: [{ CustomAuthentication: ['FirstTimeSetupOrElevated', 'DefaultAuthorization'] }],
    },
  })
