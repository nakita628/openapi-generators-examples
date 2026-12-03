import { Elysia, t } from 'elysia'
import {
  AccessScheduleSchema,
  AuthenticateUserByNameSchema,
  AuthenticationResultSchema,
  BaseItemSchema,
  BaseItemDtoSchema,
  BaseItemDtoQueryResultSchema,
  BaseItemPersonSchema,
  ChannelTypeSchema,
  ChapterInfoSchema,
  ClientCapabilitiesSchema,
  CodecProfileSchema,
  CodecTypeSchema,
  ContainerProfileSchema,
  CreateUserByNameSchema,
  DayOfWeekSchema,
  DeviceIdentificationSchema,
  DeviceProfileSchema,
  DirectPlayProfileSchema,
  DlnaProfileTypeSchema,
  DynamicDayOfWeekSchema,
  EncodingContextSchema,
  ExternalUrlSchema,
  ForgotPasswordActionSchema,
  ForgotPasswordDtoSchema,
  ForgotPasswordResultSchema,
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
  PinRedeemResultSchema,
  PlayAccessSchema,
  PlayMethodSchema,
  PlayerStateInfoSchema,
  ProblemDetailsSchema,
  ProfileConditionSchema,
  ProfileConditionTypeSchema,
  ProfileConditionValueSchema,
  ProgramAudioSchema,
  QueueItemSchema,
  QuickConnectDtoSchema,
  RepeatModeSchema,
  ResponseProfileSchema,
  SessionInfoSchema,
  SessionUserInfoSchema,
  SpecialViewOptionDtoSchema,
  SubtitleDeliveryMethodSchema,
  SubtitlePlaybackModeSchema,
  SubtitleProfileSchema,
  SyncPlayUserAccessTypeSchema,
  TranscodeReasonSchema,
  TranscodeSeekInfoSchema,
  TranscodingInfoSchema,
  TranscodingProfileSchema,
  TransportStreamTimestampSchema,
  UnratedItemSchema,
  UpdateUserEasyPasswordSchema,
  UpdateUserPasswordSchema,
  UserConfigurationSchema,
  UserDtoSchema,
  UserItemDataDtoSchema,
  UserPolicySchema,
  Video3DFormatSchema,
  VideoTypeSchema,
  XmlAttributeSchema,
} from '../../components/schemas'
import { UsersModel } from './model'

export const users = new Elysia()
  .model({
    AccessSchedule: AccessScheduleSchema,
    AuthenticateUserByName: AuthenticateUserByNameSchema,
    AuthenticationResult: AuthenticationResultSchema,
    BaseItem: BaseItemSchema,
    BaseItemDto: BaseItemDtoSchema,
    BaseItemDtoQueryResult: BaseItemDtoQueryResultSchema,
    BaseItemPerson: BaseItemPersonSchema,
    ChannelType: ChannelTypeSchema,
    ChapterInfo: ChapterInfoSchema,
    ClientCapabilities: ClientCapabilitiesSchema,
    CodecProfile: CodecProfileSchema,
    CodecType: CodecTypeSchema,
    ContainerProfile: ContainerProfileSchema,
    CreateUserByName: CreateUserByNameSchema,
    DayOfWeek: DayOfWeekSchema,
    DeviceIdentification: DeviceIdentificationSchema,
    DeviceProfile: DeviceProfileSchema,
    DirectPlayProfile: DirectPlayProfileSchema,
    DlnaProfileType: DlnaProfileTypeSchema,
    DynamicDayOfWeek: DynamicDayOfWeekSchema,
    EncodingContext: EncodingContextSchema,
    ExternalUrl: ExternalUrlSchema,
    ForgotPasswordAction: ForgotPasswordActionSchema,
    ForgotPasswordDto: ForgotPasswordDtoSchema,
    ForgotPasswordResult: ForgotPasswordResultSchema,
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
    PinRedeemResult: PinRedeemResultSchema,
    PlayAccess: PlayAccessSchema,
    PlayMethod: PlayMethodSchema,
    PlayerStateInfo: PlayerStateInfoSchema,
    ProblemDetails: ProblemDetailsSchema,
    ProfileCondition: ProfileConditionSchema,
    ProfileConditionType: ProfileConditionTypeSchema,
    ProfileConditionValue: ProfileConditionValueSchema,
    ProgramAudio: ProgramAudioSchema,
    QueueItem: QueueItemSchema,
    QuickConnectDto: QuickConnectDtoSchema,
    RepeatMode: RepeatModeSchema,
    ResponseProfile: ResponseProfileSchema,
    SessionInfo: SessionInfoSchema,
    SessionUserInfo: SessionUserInfoSchema,
    SpecialViewOptionDto: SpecialViewOptionDtoSchema,
    SubtitleDeliveryMethod: SubtitleDeliveryMethodSchema,
    SubtitlePlaybackMode: SubtitlePlaybackModeSchema,
    SubtitleProfile: SubtitleProfileSchema,
    SyncPlayUserAccessType: SyncPlayUserAccessTypeSchema,
    TranscodeReason: TranscodeReasonSchema,
    TranscodeSeekInfo: TranscodeSeekInfoSchema,
    TranscodingInfo: TranscodingInfoSchema,
    TranscodingProfile: TranscodingProfileSchema,
    TransportStreamTimestamp: TransportStreamTimestampSchema,
    UnratedItem: UnratedItemSchema,
    UpdateUserEasyPassword: UpdateUserEasyPasswordSchema,
    UpdateUserPassword: UpdateUserPasswordSchema,
    UserConfiguration: UserConfigurationSchema,
    UserDto: UserDtoSchema,
    UserItemDataDto: UserItemDataDtoSchema,
    UserPolicy: UserPolicySchema,
    Video3DFormat: Video3DFormatSchema,
    VideoType: VideoTypeSchema,
    XmlAttribute: XmlAttributeSchema,
  })
  .get('/Users', ({ query }) => { throw new Error('Not implemented') }, {
    query: UsersModel.GetUsersQuery,
    response: { 200: UsersModel.GetUsersResponse200, 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['User'],
      summary: 'Gets a list of users.',
      operationId: 'GetUsers',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .post('/Users/AuthenticateByName', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AuthenticateUserByName',
    response: { 200: 'AuthenticationResult' },
    detail: {
      tags: ['User'],
      summary: 'Authenticates a user by name.',
      operationId: 'AuthenticateUserByName',
    },
  })
  .post('/Users/AuthenticateWithQuickConnect', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'QuickConnectDto',
    response: { 200: 'AuthenticationResult', 400: t.Void() },
    detail: {
      tags: ['User'],
      summary: 'Authenticates a user with quick connect.',
      operationId: 'AuthenticateWithQuickConnect',
    },
  })
  .post('/Users/ForgotPassword', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ForgotPasswordDto',
    response: { 200: 'ForgotPasswordResult' },
    detail: {
      tags: ['User'],
      summary: 'Initiates the forgot password process for a local user.',
      operationId: 'ForgotPassword',
    },
  })
  .post('/Users/ForgotPassword/Pin', ({ body }) => { throw new Error('Not implemented') }, {
    body: UsersModel.ForgotPasswordPinBody,
    response: { 200: 'PinRedeemResult' },
    detail: {
      tags: ['User'],
      summary: 'Redeems a forgot password pin.',
      operationId: 'ForgotPasswordPin',
    },
  })
  .get('/Users/Me', () => { throw new Error('Not implemented') }, {
    response: { 200: 'UserDto', 400: 'ProblemDetails', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['User'],
      summary: 'Gets the user based on auth token.',
      operationId: 'GetCurrentUser',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .post('/Users/New', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateUserByName',
    response: { 200: 'UserDto', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['User'],
      summary: 'Creates a user.',
      operationId: 'CreateUserByName',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .get('/Users/Public', () => { throw new Error('Not implemented') }, {
    response: { 200: UsersModel.GetPublicUsersResponse200 },
    detail: {
      tags: ['User'],
      summary: 'Gets a list of publicly visible users for display on a login screen.',
      operationId: 'GetPublicUsers',
    },
  })
  .get('/Users/:userId', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.GetUserByIdParams,
    response: { 200: 'UserDto', 401: t.Void(), 403: t.Void(), 404: 'ProblemDetails' },
    detail: {
      tags: ['User'],
      summary: 'Gets a user by Id.',
      operationId: 'GetUserById',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .post('/Users/:userId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.UpdateUserParams,
    body: 'UserDto',
    response: { 204: t.Void(), 400: 'ProblemDetails', 401: t.Void(), 403: 'ProblemDetails' },
    detail: {
      tags: ['User'],
      summary: 'Updates a user.',
      operationId: 'UpdateUser',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .delete('/Users/:userId', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.DeleteUserParams,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 404: 'ProblemDetails' },
    detail: {
      tags: ['User'],
      summary: 'Deletes a user.',
      operationId: 'DeleteUser',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .post('/Users/:userId/Authenticate', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.AuthenticateUserParams,
    query: UsersModel.AuthenticateUserQuery,
    response: { 200: 'AuthenticationResult', 403: 'ProblemDetails', 404: 'ProblemDetails' },
    detail: { tags: ['User'], summary: 'Authenticates a user.', operationId: 'AuthenticateUser' },
  })
  .post('/Users/:userId/Configuration', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.UpdateUserConfigurationParams,
    body: 'UserConfiguration',
    response: { 204: t.Void(), 401: t.Void(), 403: 'ProblemDetails' },
    detail: {
      tags: ['User'],
      summary: 'Updates a user configuration.',
      operationId: 'UpdateUserConfiguration',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .post('/Users/:userId/EasyPassword', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.UpdateUserEasyPasswordParams,
    body: 'UpdateUserEasyPassword',
    response: { 204: t.Void(), 401: t.Void(), 403: 'ProblemDetails', 404: 'ProblemDetails' },
    detail: {
      tags: ['User'],
      summary: "Updates a user's easy password.",
      operationId: 'UpdateUserEasyPassword',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .post('/Users/:userId/FavoriteItems/:itemId', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.MarkFavoriteItemParams,
    response: { 200: 'UserItemDataDto', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['UserLibrary'],
      summary: 'Marks an item as a favorite.',
      operationId: 'MarkFavoriteItem',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .delete('/Users/:userId/FavoriteItems/:itemId', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.UnmarkFavoriteItemParams,
    response: { 200: 'UserItemDataDto', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['UserLibrary'],
      summary: 'Unmarks item as a favorite.',
      operationId: 'UnmarkFavoriteItem',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .get('/Users/:userId/GroupingOptions', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.GetGroupingOptionsParams,
    response: { 200: UsersModel.GetGroupingOptionsResponse200, 404: 'ProblemDetails' },
    detail: {
      tags: ['UserViews'],
      summary: 'Get user view grouping options.',
      operationId: 'GetGroupingOptions',
    },
  })
  .get('/Users/:userId/Images/:imageType', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.GetUserImageParams,
    query: UsersModel.GetUserImageQuery,
    response: { 200: t.Void(), 404: 'ProblemDetails' },
    detail: { tags: ['Image'], summary: 'Get user profile image.', operationId: 'GetUserImage' },
  })
  .post('/Users/:userId/Images/:imageType', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.PostUserImageParams,
    query: UsersModel.PostUserImageQuery,
    response: { 204: t.Void(), 401: t.Void(), 403: 'ProblemDetails' },
    detail: {
      tags: ['Image'],
      summary: 'Sets the user image.',
      operationId: 'PostUserImage',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .delete('/Users/:userId/Images/:imageType', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.DeleteUserImageParams,
    query: UsersModel.DeleteUserImageQuery,
    response: { 204: t.Void(), 401: t.Void(), 403: 'ProblemDetails' },
    detail: {
      tags: ['Image'],
      summary: "Delete the user's image.",
      operationId: 'DeleteUserImage',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .head('/Users/:userId/Images/:imageType', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.HeadUserImageParams,
    query: UsersModel.HeadUserImageQuery,
    response: { 200: t.Void(), 404: 'ProblemDetails' },
    detail: { tags: ['Image'], summary: 'Get user profile image.', operationId: 'HeadUserImage' },
  })
  .get('/Users/:userId/Images/:imageType/:imageIndex', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.GetUserImageByIndexParams,
    query: UsersModel.GetUserImageByIndexQuery,
    response: { 200: t.Void(), 404: 'ProblemDetails' },
    detail: {
      tags: ['Image'],
      summary: 'Get user profile image.',
      operationId: 'GetUserImageByIndex',
    },
  })
  .head('/Users/:userId/Images/:imageType/:imageIndex', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.HeadUserImageByIndexParams,
    query: UsersModel.HeadUserImageByIndexQuery,
    response: { 200: t.Void(), 404: 'ProblemDetails' },
    detail: {
      tags: ['Image'],
      summary: 'Get user profile image.',
      operationId: 'HeadUserImageByIndex',
    },
  })
  .post('/Users/:userId/Images/:imageType/:imageIndex', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.PostUserImageByIndexParams,
    response: { 204: t.Void(), 401: t.Void(), 403: 'ProblemDetails' },
    detail: {
      tags: ['Image'],
      summary: 'Sets the user image.',
      operationId: 'PostUserImageByIndex',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .delete('/Users/:userId/Images/:imageType/:imageIndex', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.DeleteUserImageByIndexParams,
    response: { 204: t.Void(), 401: t.Void(), 403: 'ProblemDetails' },
    detail: {
      tags: ['Image'],
      summary: "Delete the user's image.",
      operationId: 'DeleteUserImageByIndex',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .get('/Users/:userId/Items', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.GetItemsByUserIdParams,
    query: UsersModel.GetItemsByUserIdQuery,
    response: { 200: 'BaseItemDtoQueryResult', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Items'],
      summary: 'Gets items based on a query.',
      operationId: 'GetItemsByUserId',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .get('/Users/:userId/Items/Latest', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.GetLatestMediaParams,
    query: UsersModel.GetLatestMediaQuery,
    response: { 200: UsersModel.GetLatestMediaResponse200, 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['UserLibrary'],
      summary: 'Gets latest media.',
      operationId: 'GetLatestMedia',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .get('/Users/:userId/Items/Resume', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.GetResumeItemsParams,
    query: UsersModel.GetResumeItemsQuery,
    response: { 200: 'BaseItemDtoQueryResult', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Items'],
      summary: 'Gets items based on a query.',
      operationId: 'GetResumeItems',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .get('/Users/:userId/Items/Root', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.GetRootFolderParams,
    response: { 200: 'BaseItemDto', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['UserLibrary'],
      summary: "Gets the root folder from a user's library.",
      operationId: 'GetRootFolder',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .get('/Users/:userId/Items/:itemId', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.GetItemParams,
    response: { 200: 'BaseItemDto', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['UserLibrary'],
      summary: "Gets an item from a user's library.",
      operationId: 'GetItem',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .get('/Users/:userId/Items/:itemId/Intros', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.GetIntrosParams,
    response: { 200: 'BaseItemDtoQueryResult', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['UserLibrary'],
      summary: 'Gets intros to play before the main media item plays.',
      operationId: 'GetIntros',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .get('/Users/:userId/Items/:itemId/LocalTrailers', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.GetLocalTrailersParams,
    response: { 200: UsersModel.GetLocalTrailersResponse200, 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['UserLibrary'],
      summary: 'Gets local trailers for an item.',
      operationId: 'GetLocalTrailers',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .post('/Users/:userId/Items/:itemId/Rating', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.UpdateUserItemRatingParams,
    query: UsersModel.UpdateUserItemRatingQuery,
    response: { 200: 'UserItemDataDto', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['UserLibrary'],
      summary: "Updates a user's rating for an item.",
      operationId: 'UpdateUserItemRating',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .delete('/Users/:userId/Items/:itemId/Rating', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.DeleteUserItemRatingParams,
    response: { 200: 'UserItemDataDto', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['UserLibrary'],
      summary: "Deletes a user's saved personal rating for an item.",
      operationId: 'DeleteUserItemRating',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .get('/Users/:userId/Items/:itemId/SpecialFeatures', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.GetSpecialFeaturesParams,
    response: { 200: UsersModel.GetSpecialFeaturesResponse200, 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['UserLibrary'],
      summary: 'Gets special features for an item.',
      operationId: 'GetSpecialFeatures',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .post('/Users/:userId/Password', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.UpdateUserPasswordParams,
    body: 'UpdateUserPassword',
    response: { 204: t.Void(), 401: t.Void(), 403: 'ProblemDetails', 404: 'ProblemDetails' },
    detail: {
      tags: ['User'],
      summary: "Updates a user's password.",
      operationId: 'UpdateUserPassword',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .post('/Users/:userId/PlayedItems/:itemId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.MarkPlayedItemParams,
    query: UsersModel.MarkPlayedItemQuery,
    response: { 200: 'UserItemDataDto', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Playstate'],
      summary: 'Marks an item as played for user.',
      operationId: 'MarkPlayedItem',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .delete('/Users/:userId/PlayedItems/:itemId', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.MarkUnplayedItemParams,
    response: { 200: 'UserItemDataDto', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Playstate'],
      summary: 'Marks an item as unplayed for user.',
      operationId: 'MarkUnplayedItem',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .post('/Users/:userId/PlayingItems/:itemId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.OnPlaybackStartParams,
    query: UsersModel.OnPlaybackStartQuery,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Playstate'],
      summary: 'Reports that a user has begun playing an item.',
      operationId: 'OnPlaybackStart',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .delete('/Users/:userId/PlayingItems/:itemId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.OnPlaybackStoppedParams,
    query: UsersModel.OnPlaybackStoppedQuery,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Playstate'],
      summary: 'Reports that a user has stopped playing an item.',
      operationId: 'OnPlaybackStopped',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .post('/Users/:userId/PlayingItems/:itemId/Progress', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.OnPlaybackProgressParams,
    query: UsersModel.OnPlaybackProgressQuery,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Playstate'],
      summary: "Reports a user's playback progress.",
      operationId: 'OnPlaybackProgress',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .post('/Users/:userId/Policy', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.UpdateUserPolicyParams,
    body: 'UserPolicy',
    response: { 204: t.Void(), 400: 'ProblemDetails', 401: t.Void(), 403: 'ProblemDetails' },
    detail: {
      tags: ['User'],
      summary: 'Updates a user policy.',
      operationId: 'UpdateUserPolicy',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .get('/Users/:userId/Suggestions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.GetSuggestionsParams,
    query: UsersModel.GetSuggestionsQuery,
    response: { 200: 'BaseItemDtoQueryResult', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Suggestions'],
      summary: 'Gets suggestions.',
      operationId: 'GetSuggestions',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .get('/Users/:userId/Views', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.GetUserViewsParams,
    query: UsersModel.GetUserViewsQuery,
    response: { 200: 'BaseItemDtoQueryResult' },
    detail: { tags: ['UserViews'], summary: 'Get user views.', operationId: 'GetUserViews' },
  })
