import { Elysia, t } from 'elysia'
import {
  BaseItemSchema,
  BaseItemDtoSchema,
  BaseItemPersonSchema,
  ChannelTypeSchema,
  ChapterInfoSchema,
  ClientCapabilitiesSchema,
  ClientCapabilitiesDtoSchema,
  CodecProfileSchema,
  CodecTypeSchema,
  ContainerProfileSchema,
  DayOfWeekSchema,
  DeviceIdentificationSchema,
  DeviceProfileSchema,
  DirectPlayProfileSchema,
  DlnaProfileTypeSchema,
  EncodingContextSchema,
  ExternalUrlSchema,
  GeneralCommandSchema,
  GeneralCommandTypeSchema,
  HeaderMatchTypeSchema,
  HttpHeaderInfoSchema,
  ImageOrientationSchema,
  IsoTypeSchema,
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
  PlayAccessSchema,
  PlayMethodSchema,
  PlaybackProgressInfoSchema,
  PlaybackStartInfoSchema,
  PlaybackStopInfoSchema,
  PlayerStateInfoSchema,
  ProfileConditionSchema,
  ProfileConditionTypeSchema,
  ProfileConditionValueSchema,
  ProgramAudioSchema,
  QueueItemSchema,
  RepeatModeSchema,
  ResponseProfileSchema,
  SessionInfoSchema,
  SessionUserInfoSchema,
  SubtitleDeliveryMethodSchema,
  SubtitleProfileSchema,
  TranscodeReasonSchema,
  TranscodeSeekInfoSchema,
  TranscodingInfoSchema,
  TranscodingProfileSchema,
  TransportStreamTimestampSchema,
  UserItemDataDtoSchema,
  Video3DFormatSchema,
  VideoTypeSchema,
  XmlAttributeSchema,
} from '../../components/schemas'
import { SessionsModel } from './model'

export const sessions = new Elysia()
  .model({
    BaseItem: BaseItemSchema,
    BaseItemDto: BaseItemDtoSchema,
    BaseItemPerson: BaseItemPersonSchema,
    ChannelType: ChannelTypeSchema,
    ChapterInfo: ChapterInfoSchema,
    ClientCapabilities: ClientCapabilitiesSchema,
    ClientCapabilitiesDto: ClientCapabilitiesDtoSchema,
    CodecProfile: CodecProfileSchema,
    CodecType: CodecTypeSchema,
    ContainerProfile: ContainerProfileSchema,
    DayOfWeek: DayOfWeekSchema,
    DeviceIdentification: DeviceIdentificationSchema,
    DeviceProfile: DeviceProfileSchema,
    DirectPlayProfile: DirectPlayProfileSchema,
    DlnaProfileType: DlnaProfileTypeSchema,
    EncodingContext: EncodingContextSchema,
    ExternalUrl: ExternalUrlSchema,
    GeneralCommand: GeneralCommandSchema,
    GeneralCommandType: GeneralCommandTypeSchema,
    HeaderMatchType: HeaderMatchTypeSchema,
    HttpHeaderInfo: HttpHeaderInfoSchema,
    ImageOrientation: ImageOrientationSchema,
    IsoType: IsoTypeSchema,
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
    PlayAccess: PlayAccessSchema,
    PlayMethod: PlayMethodSchema,
    PlaybackProgressInfo: PlaybackProgressInfoSchema,
    PlaybackStartInfo: PlaybackStartInfoSchema,
    PlaybackStopInfo: PlaybackStopInfoSchema,
    PlayerStateInfo: PlayerStateInfoSchema,
    ProfileCondition: ProfileConditionSchema,
    ProfileConditionType: ProfileConditionTypeSchema,
    ProfileConditionValue: ProfileConditionValueSchema,
    ProgramAudio: ProgramAudioSchema,
    QueueItem: QueueItemSchema,
    RepeatMode: RepeatModeSchema,
    ResponseProfile: ResponseProfileSchema,
    SessionInfo: SessionInfoSchema,
    SessionUserInfo: SessionUserInfoSchema,
    SubtitleDeliveryMethod: SubtitleDeliveryMethodSchema,
    SubtitleProfile: SubtitleProfileSchema,
    TranscodeReason: TranscodeReasonSchema,
    TranscodeSeekInfo: TranscodeSeekInfoSchema,
    TranscodingInfo: TranscodingInfoSchema,
    TranscodingProfile: TranscodingProfileSchema,
    TransportStreamTimestamp: TransportStreamTimestampSchema,
    UserItemDataDto: UserItemDataDtoSchema,
    Video3DFormat: Video3DFormatSchema,
    VideoType: VideoTypeSchema,
    XmlAttribute: XmlAttributeSchema,
  })
  .get('/Sessions', ({ query }) => { throw new Error('Not implemented') }, {
    query: SessionsModel.GetSessionsQuery,
    response: { 200: SessionsModel.GetSessionsResponse200, 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Session'],
      summary: 'Gets a list of sessions.',
      operationId: 'GetSessions',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .post('/Sessions/Capabilities', ({ query }) => { throw new Error('Not implemented') }, {
    query: SessionsModel.PostCapabilitiesQuery,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Session'],
      summary: 'Updates capabilities for a device.',
      operationId: 'PostCapabilities',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .post('/Sessions/Capabilities/Full', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: SessionsModel.PostFullCapabilitiesQuery,
    body: 'ClientCapabilitiesDto',
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Session'],
      summary: 'Updates capabilities for a device.',
      operationId: 'PostFullCapabilities',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .post('/Sessions/Logout', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Session'],
      summary: 'Reports that a session has ended.',
      operationId: 'ReportSessionEnded',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .post('/Sessions/Playing', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PlaybackStartInfo',
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Playstate'],
      summary: 'Reports playback has started within a session.',
      operationId: 'ReportPlaybackStart',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .post('/Sessions/Playing/Ping', ({ query }) => { throw new Error('Not implemented') }, {
    query: SessionsModel.PingPlaybackSessionQuery,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Playstate'],
      summary: 'Pings a playback session.',
      operationId: 'PingPlaybackSession',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .post('/Sessions/Playing/Progress', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PlaybackProgressInfo',
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Playstate'],
      summary: 'Reports playback progress within a session.',
      operationId: 'ReportPlaybackProgress',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .post('/Sessions/Playing/Stopped', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PlaybackStopInfo',
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Playstate'],
      summary: 'Reports playback has stopped within a session.',
      operationId: 'ReportPlaybackStopped',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .post('/Sessions/Viewing', ({ query }) => { throw new Error('Not implemented') }, {
    query: SessionsModel.ReportViewingQuery,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Session'],
      summary: 'Reports that a session is viewing an item.',
      operationId: 'ReportViewing',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .post('/Sessions/:sessionId/Command', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SessionsModel.SendFullGeneralCommandParams,
    body: 'GeneralCommand',
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Session'],
      summary: 'Issues a full general command to a client.',
      operationId: 'SendFullGeneralCommand',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .post('/Sessions/:sessionId/Command/:command', ({ params }) => { throw new Error('Not implemented') }, {
    params: SessionsModel.SendGeneralCommandParams,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Session'],
      summary: 'Issues a general command to a client.',
      operationId: 'SendGeneralCommand',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .post('/Sessions/:sessionId/Message', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SessionsModel.SendMessageCommandParams,
    query: SessionsModel.SendMessageCommandQuery,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Session'],
      summary: 'Issues a command to a client to display a message to the user.',
      operationId: 'SendMessageCommand',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .post('/Sessions/:sessionId/Playing', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SessionsModel.PlayParams,
    query: SessionsModel.PlayQuery,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Session'],
      summary: 'Instructs a session to play an item.',
      operationId: 'Play',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .post('/Sessions/:sessionId/Playing/:command', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SessionsModel.SendPlaystateCommandParams,
    query: SessionsModel.SendPlaystateCommandQuery,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Session'],
      summary: 'Issues a playstate command to a client.',
      operationId: 'SendPlaystateCommand',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .post('/Sessions/:sessionId/System/:command', ({ params }) => { throw new Error('Not implemented') }, {
    params: SessionsModel.SendSystemCommandParams,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Session'],
      summary: 'Issues a system command to a client.',
      operationId: 'SendSystemCommand',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .post('/Sessions/:sessionId/User/:userId', ({ params }) => { throw new Error('Not implemented') }, {
    params: SessionsModel.AddUserToSessionParams,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Session'],
      summary: 'Adds an additional user to a session.',
      operationId: 'AddUserToSession',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .delete('/Sessions/:sessionId/User/:userId', ({ params }) => { throw new Error('Not implemented') }, {
    params: SessionsModel.RemoveUserFromSessionParams,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Session'],
      summary: 'Removes an additional user from a session.',
      operationId: 'RemoveUserFromSession',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .post('/Sessions/:sessionId/Viewing', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SessionsModel.DisplayContentParams,
    query: SessionsModel.DisplayContentQuery,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Session'],
      summary: 'Instructs a session to browse to an item or view.',
      operationId: 'DisplayContent',
      security: [{ CustomAuthentication: [] }],
    },
  })
