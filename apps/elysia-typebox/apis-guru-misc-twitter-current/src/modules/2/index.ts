import { Elysia } from 'elysia'
import {
  AddOrDeleteRulesRequestSchema,
  AddOrDeleteRulesResponseSchema,
  AddRulesRequestSchema,
  AggregateSchema,
  BlockUserMutationResponseSchema,
  BlockUserRequestSchema,
  BookmarkAddRequestSchema,
  BookmarkMutationResponseSchema,
  CashtagEntitySchema,
  CashtagFieldsSchema,
  ComplianceJobSchema,
  ComplianceJobNameSchema,
  ComplianceJobStatusSchema,
  ComplianceJobTypeSchema,
  ContextAnnotationSchema,
  ContextAnnotationDomainFieldsSchema,
  ContextAnnotationEntityFieldsSchema,
  CountryCodeSchema,
  CreateAttachmentsMessageRequestSchema,
  CreateComplianceJobRequestSchema,
  CreateComplianceJobResponseSchema,
  CreateDmConversationRequestSchema,
  CreateDmEventResponseSchema,
  CreateMessageRequestSchema,
  CreateTextMessageRequestSchema,
  CreatedAtSchema,
  DeleteRulesRequestSchema,
  DmAttachmentsSchema,
  DmConversationIdSchema,
  DmEventSchema,
  DmEventIdSchema,
  DmMediaAttachmentSchema,
  DmParticipantsSchema,
  DownloadExpirationSchema,
  DownloadUrlSchema,
  EndSchema,
  EntityIndicesInclusiveExclusiveSchema,
  EntityIndicesInclusiveInclusiveSchema,
  ErrorSchema,
  ExpansionsSchema,
  FilteredStreamingTweetResponseSchema,
  FullTextEntitiesSchema,
  GeoSchema,
  Get2ComplianceJobsIdResponseSchema,
  Get2ComplianceJobsResponseSchema,
  Get2DmConversationsIdDmEventsResponseSchema,
  Get2DmConversationsWithParticipantIdDmEventsResponseSchema,
  Get2DmEventsResponseSchema,
  Get2ListsIdFollowersResponseSchema,
  Get2ListsIdMembersResponseSchema,
  Get2ListsIdResponseSchema,
  Get2ListsIdTweetsResponseSchema,
  Get2SpacesByCreatorIdsResponseSchema,
  Get2SpacesIdBuyersResponseSchema,
  Get2SpacesIdResponseSchema,
  Get2SpacesIdTweetsResponseSchema,
  Get2SpacesResponseSchema,
  Get2SpacesSearchResponseSchema,
  Get2TweetsCountsAllResponseSchema,
  Get2TweetsCountsRecentResponseSchema,
  Get2TweetsIdLikingUsersResponseSchema,
  Get2TweetsIdQuoteTweetsResponseSchema,
  Get2TweetsIdResponseSchema,
  Get2TweetsIdRetweetedByResponseSchema,
  Get2TweetsResponseSchema,
  Get2TweetsSample10StreamResponseSchema,
  Get2TweetsSearchAllResponseSchema,
  Get2TweetsSearchRecentResponseSchema,
  Get2UsersByResponseSchema,
  Get2UsersByUsernameUsernameResponseSchema,
  Get2UsersIdBlockingResponseSchema,
  Get2UsersIdBookmarksResponseSchema,
  Get2UsersIdFollowedListsResponseSchema,
  Get2UsersIdFollowersResponseSchema,
  Get2UsersIdFollowingResponseSchema,
  Get2UsersIdLikedTweetsResponseSchema,
  Get2UsersIdListMembershipsResponseSchema,
  Get2UsersIdMentionsResponseSchema,
  Get2UsersIdMutingResponseSchema,
  Get2UsersIdOwnedListsResponseSchema,
  Get2UsersIdPinnedListsResponseSchema,
  Get2UsersIdResponseSchema,
  Get2UsersIdTimelinesReverseChronologicalResponseSchema,
  Get2UsersIdTweetsResponseSchema,
  Get2UsersMeResponseSchema,
  Get2UsersResponseSchema,
  HashtagEntitySchema,
  HashtagFieldsSchema,
  HttpStatusCodeSchema,
  JobIdSchema,
  ListSchema,
  ListAddUserRequestSchema,
  ListCreateRequestSchema,
  ListCreateResponseSchema,
  ListDeleteResponseSchema,
  ListFollowedRequestSchema,
  ListFollowedResponseSchema,
  ListIdSchema,
  ListMutateResponseSchema,
  ListPinnedRequestSchema,
  ListPinnedResponseSchema,
  ListUnpinResponseSchema,
  ListUpdateRequestSchema,
  ListUpdateResponseSchema,
  MediaSchema,
  MediaHeightSchema,
  MediaIdSchema,
  MediaKeySchema,
  MediaWidthSchema,
  MentionEntitySchema,
  MentionFieldsSchema,
  MuteUserMutationResponseSchema,
  MuteUserRequestSchema,
  NewestIdSchema,
  NextTokenSchema,
  OldestIdSchema,
  PlaceSchema,
  PlaceIdSchema,
  PlaceTypeSchema,
  PointSchema,
  PollSchema,
  PollIdSchema,
  PollOptionSchema,
  PollOptionLabelSchema,
  PositionSchema,
  PreviousTokenSchema,
  ProblemSchema,
  ReplySettingsSchema,
  ResultCountSchema,
  RuleSchema,
  RuleIdSchema,
  RuleNoIdSchema,
  RuleTagSchema,
  RuleValueSchema,
  RulesLookupResponseSchema,
  RulesRequestSummarySchema,
  RulesResponseMetadataSchema,
  SearchCountSchema,
  SpaceSchema,
  SpaceIdSchema,
  StartSchema,
  StreamingTweetResponseSchema,
  TopicSchema,
  TopicIdSchema,
  TweetSchema,
  TweetComplianceDataSchema,
  TweetComplianceSchemaSchema,
  TweetComplianceStreamResponseSchema,
  TweetCountSchema,
  TweetCreateRequestSchema,
  TweetCreateResponseSchema,
  TweetDeleteComplianceSchemaSchema,
  TweetDeleteResponseSchema,
  TweetDropComplianceSchemaSchema,
  TweetEditComplianceObjectSchemaSchema,
  TweetEditComplianceSchemaSchema,
  TweetHideRequestSchema,
  TweetHideResponseSchema,
  TweetIdSchema,
  TweetLabelDataSchema,
  TweetLabelStreamResponseSchema,
  TweetNoticeSchema,
  TweetNoticeSchemaSchema,
  TweetTakedownComplianceSchemaSchema,
  TweetTextSchema,
  TweetUndropComplianceSchemaSchema,
  TweetUnviewableSchema,
  TweetUnviewableSchemaSchema,
  TweetWithheldSchema,
  TweetWithheldComplianceSchemaSchema,
  UploadExpirationSchema,
  UploadUrlSchema,
  UrlSchema,
  UrlEntitySchema,
  UrlFieldsSchema,
  UrlImageSchema,
  UserSchema,
  UserComplianceDataSchema,
  UserComplianceSchemaSchema,
  UserComplianceStreamResponseSchema,
  UserDeleteComplianceSchemaSchema,
  UserIdSchema,
  UserNameSchema,
  UserProfileModificationComplianceSchemaSchema,
  UserProfileModificationObjectSchemaSchema,
  UserProtectComplianceSchemaSchema,
  UserScrubGeoObjectSchemaSchema,
  UserScrubGeoSchemaSchema,
  UserSuspendComplianceSchemaSchema,
  UserTakedownComplianceSchemaSchema,
  UserUndeleteComplianceSchemaSchema,
  UserUnprotectComplianceSchemaSchema,
  UserUnsuspendComplianceSchemaSchema,
  UserWithheldSchema,
  UserWithheldComplianceSchemaSchema,
  UsersFollowingCreateRequestSchema,
  UsersFollowingCreateResponseSchema,
  UsersFollowingDeleteResponseSchema,
  UsersLikesCreateRequestSchema,
  UsersLikesCreateResponseSchema,
  UsersLikesDeleteResponseSchema,
  UsersRetweetsCreateRequestSchema,
  UsersRetweetsCreateResponseSchema,
  UsersRetweetsDeleteResponseSchema,
} from '../../components/schemas'
import { _2Model } from './model'

export const _2 = new Elysia()
  .model({
    AddOrDeleteRulesRequest: AddOrDeleteRulesRequestSchema,
    AddOrDeleteRulesResponse: AddOrDeleteRulesResponseSchema,
    AddRulesRequest: AddRulesRequestSchema,
    Aggregate: AggregateSchema,
    BlockUserMutationResponse: BlockUserMutationResponseSchema,
    BlockUserRequest: BlockUserRequestSchema,
    BookmarkAddRequest: BookmarkAddRequestSchema,
    BookmarkMutationResponse: BookmarkMutationResponseSchema,
    CashtagEntity: CashtagEntitySchema,
    CashtagFields: CashtagFieldsSchema,
    ComplianceJob: ComplianceJobSchema,
    ComplianceJobName: ComplianceJobNameSchema,
    ComplianceJobStatus: ComplianceJobStatusSchema,
    ComplianceJobType: ComplianceJobTypeSchema,
    ContextAnnotation: ContextAnnotationSchema,
    ContextAnnotationDomainFields: ContextAnnotationDomainFieldsSchema,
    ContextAnnotationEntityFields: ContextAnnotationEntityFieldsSchema,
    CountryCode: CountryCodeSchema,
    CreateAttachmentsMessageRequest: CreateAttachmentsMessageRequestSchema,
    CreateComplianceJobRequest: CreateComplianceJobRequestSchema,
    CreateComplianceJobResponse: CreateComplianceJobResponseSchema,
    CreateDmConversationRequest: CreateDmConversationRequestSchema,
    CreateDmEventResponse: CreateDmEventResponseSchema,
    CreateMessageRequest: CreateMessageRequestSchema,
    CreateTextMessageRequest: CreateTextMessageRequestSchema,
    CreatedAt: CreatedAtSchema,
    DeleteRulesRequest: DeleteRulesRequestSchema,
    DmAttachments: DmAttachmentsSchema,
    DmConversationId: DmConversationIdSchema,
    DmEvent: DmEventSchema,
    DmEventId: DmEventIdSchema,
    DmMediaAttachment: DmMediaAttachmentSchema,
    DmParticipants: DmParticipantsSchema,
    DownloadExpiration: DownloadExpirationSchema,
    DownloadUrl: DownloadUrlSchema,
    End: EndSchema,
    EntityIndicesInclusiveExclusive: EntityIndicesInclusiveExclusiveSchema,
    EntityIndicesInclusiveInclusive: EntityIndicesInclusiveInclusiveSchema,
    Error: ErrorSchema,
    Expansions: ExpansionsSchema,
    FilteredStreamingTweetResponse: FilteredStreamingTweetResponseSchema,
    FullTextEntities: FullTextEntitiesSchema,
    Geo: GeoSchema,
    Get2ComplianceJobsIdResponse: Get2ComplianceJobsIdResponseSchema,
    Get2ComplianceJobsResponse: Get2ComplianceJobsResponseSchema,
    Get2DmConversationsIdDmEventsResponse: Get2DmConversationsIdDmEventsResponseSchema,
    Get2DmConversationsWithParticipantIdDmEventsResponse:
      Get2DmConversationsWithParticipantIdDmEventsResponseSchema,
    Get2DmEventsResponse: Get2DmEventsResponseSchema,
    Get2ListsIdFollowersResponse: Get2ListsIdFollowersResponseSchema,
    Get2ListsIdMembersResponse: Get2ListsIdMembersResponseSchema,
    Get2ListsIdResponse: Get2ListsIdResponseSchema,
    Get2ListsIdTweetsResponse: Get2ListsIdTweetsResponseSchema,
    Get2SpacesByCreatorIdsResponse: Get2SpacesByCreatorIdsResponseSchema,
    Get2SpacesIdBuyersResponse: Get2SpacesIdBuyersResponseSchema,
    Get2SpacesIdResponse: Get2SpacesIdResponseSchema,
    Get2SpacesIdTweetsResponse: Get2SpacesIdTweetsResponseSchema,
    Get2SpacesResponse: Get2SpacesResponseSchema,
    Get2SpacesSearchResponse: Get2SpacesSearchResponseSchema,
    Get2TweetsCountsAllResponse: Get2TweetsCountsAllResponseSchema,
    Get2TweetsCountsRecentResponse: Get2TweetsCountsRecentResponseSchema,
    Get2TweetsIdLikingUsersResponse: Get2TweetsIdLikingUsersResponseSchema,
    Get2TweetsIdQuoteTweetsResponse: Get2TweetsIdQuoteTweetsResponseSchema,
    Get2TweetsIdResponse: Get2TweetsIdResponseSchema,
    Get2TweetsIdRetweetedByResponse: Get2TweetsIdRetweetedByResponseSchema,
    Get2TweetsResponse: Get2TweetsResponseSchema,
    Get2TweetsSample10StreamResponse: Get2TweetsSample10StreamResponseSchema,
    Get2TweetsSearchAllResponse: Get2TweetsSearchAllResponseSchema,
    Get2TweetsSearchRecentResponse: Get2TweetsSearchRecentResponseSchema,
    Get2UsersByResponse: Get2UsersByResponseSchema,
    Get2UsersByUsernameUsernameResponse: Get2UsersByUsernameUsernameResponseSchema,
    Get2UsersIdBlockingResponse: Get2UsersIdBlockingResponseSchema,
    Get2UsersIdBookmarksResponse: Get2UsersIdBookmarksResponseSchema,
    Get2UsersIdFollowedListsResponse: Get2UsersIdFollowedListsResponseSchema,
    Get2UsersIdFollowersResponse: Get2UsersIdFollowersResponseSchema,
    Get2UsersIdFollowingResponse: Get2UsersIdFollowingResponseSchema,
    Get2UsersIdLikedTweetsResponse: Get2UsersIdLikedTweetsResponseSchema,
    Get2UsersIdListMembershipsResponse: Get2UsersIdListMembershipsResponseSchema,
    Get2UsersIdMentionsResponse: Get2UsersIdMentionsResponseSchema,
    Get2UsersIdMutingResponse: Get2UsersIdMutingResponseSchema,
    Get2UsersIdOwnedListsResponse: Get2UsersIdOwnedListsResponseSchema,
    Get2UsersIdPinnedListsResponse: Get2UsersIdPinnedListsResponseSchema,
    Get2UsersIdResponse: Get2UsersIdResponseSchema,
    Get2UsersIdTimelinesReverseChronologicalResponse:
      Get2UsersIdTimelinesReverseChronologicalResponseSchema,
    Get2UsersIdTweetsResponse: Get2UsersIdTweetsResponseSchema,
    Get2UsersMeResponse: Get2UsersMeResponseSchema,
    Get2UsersResponse: Get2UsersResponseSchema,
    HashtagEntity: HashtagEntitySchema,
    HashtagFields: HashtagFieldsSchema,
    HttpStatusCode: HttpStatusCodeSchema,
    JobId: JobIdSchema,
    List: ListSchema,
    ListAddUserRequest: ListAddUserRequestSchema,
    ListCreateRequest: ListCreateRequestSchema,
    ListCreateResponse: ListCreateResponseSchema,
    ListDeleteResponse: ListDeleteResponseSchema,
    ListFollowedRequest: ListFollowedRequestSchema,
    ListFollowedResponse: ListFollowedResponseSchema,
    ListId: ListIdSchema,
    ListMutateResponse: ListMutateResponseSchema,
    ListPinnedRequest: ListPinnedRequestSchema,
    ListPinnedResponse: ListPinnedResponseSchema,
    ListUnpinResponse: ListUnpinResponseSchema,
    ListUpdateRequest: ListUpdateRequestSchema,
    ListUpdateResponse: ListUpdateResponseSchema,
    Media: MediaSchema,
    MediaHeight: MediaHeightSchema,
    MediaId: MediaIdSchema,
    MediaKey: MediaKeySchema,
    MediaWidth: MediaWidthSchema,
    MentionEntity: MentionEntitySchema,
    MentionFields: MentionFieldsSchema,
    MuteUserMutationResponse: MuteUserMutationResponseSchema,
    MuteUserRequest: MuteUserRequestSchema,
    NewestId: NewestIdSchema,
    NextToken: NextTokenSchema,
    OldestId: OldestIdSchema,
    Place: PlaceSchema,
    PlaceId: PlaceIdSchema,
    PlaceType: PlaceTypeSchema,
    Point: PointSchema,
    Poll: PollSchema,
    PollId: PollIdSchema,
    PollOption: PollOptionSchema,
    PollOptionLabel: PollOptionLabelSchema,
    Position: PositionSchema,
    PreviousToken: PreviousTokenSchema,
    Problem: ProblemSchema,
    ReplySettings: ReplySettingsSchema,
    ResultCount: ResultCountSchema,
    Rule: RuleSchema,
    RuleId: RuleIdSchema,
    RuleNoId: RuleNoIdSchema,
    RuleTag: RuleTagSchema,
    RuleValue: RuleValueSchema,
    RulesLookupResponse: RulesLookupResponseSchema,
    RulesRequestSummary: RulesRequestSummarySchema,
    RulesResponseMetadata: RulesResponseMetadataSchema,
    SearchCount: SearchCountSchema,
    Space: SpaceSchema,
    SpaceId: SpaceIdSchema,
    Start: StartSchema,
    StreamingTweetResponse: StreamingTweetResponseSchema,
    Topic: TopicSchema,
    TopicId: TopicIdSchema,
    Tweet: TweetSchema,
    TweetComplianceData: TweetComplianceDataSchema,
    TweetComplianceSchema: TweetComplianceSchemaSchema,
    TweetComplianceStreamResponse: TweetComplianceStreamResponseSchema,
    TweetCount: TweetCountSchema,
    TweetCreateRequest: TweetCreateRequestSchema,
    TweetCreateResponse: TweetCreateResponseSchema,
    TweetDeleteComplianceSchema: TweetDeleteComplianceSchemaSchema,
    TweetDeleteResponse: TweetDeleteResponseSchema,
    TweetDropComplianceSchema: TweetDropComplianceSchemaSchema,
    TweetEditComplianceObjectSchema: TweetEditComplianceObjectSchemaSchema,
    TweetEditComplianceSchema: TweetEditComplianceSchemaSchema,
    TweetHideRequest: TweetHideRequestSchema,
    TweetHideResponse: TweetHideResponseSchema,
    TweetId: TweetIdSchema,
    TweetLabelData: TweetLabelDataSchema,
    TweetLabelStreamResponse: TweetLabelStreamResponseSchema,
    TweetNotice: TweetNoticeSchema,
    TweetNoticeSchema: TweetNoticeSchemaSchema,
    TweetTakedownComplianceSchema: TweetTakedownComplianceSchemaSchema,
    TweetText: TweetTextSchema,
    TweetUndropComplianceSchema: TweetUndropComplianceSchemaSchema,
    TweetUnviewable: TweetUnviewableSchema,
    TweetUnviewableSchema: TweetUnviewableSchemaSchema,
    TweetWithheld: TweetWithheldSchema,
    TweetWithheldComplianceSchema: TweetWithheldComplianceSchemaSchema,
    UploadExpiration: UploadExpirationSchema,
    UploadUrl: UploadUrlSchema,
    Url: UrlSchema,
    UrlEntity: UrlEntitySchema,
    UrlFields: UrlFieldsSchema,
    UrlImage: UrlImageSchema,
    User: UserSchema,
    UserComplianceData: UserComplianceDataSchema,
    UserComplianceSchema: UserComplianceSchemaSchema,
    UserComplianceStreamResponse: UserComplianceStreamResponseSchema,
    UserDeleteComplianceSchema: UserDeleteComplianceSchemaSchema,
    UserId: UserIdSchema,
    UserName: UserNameSchema,
    UserProfileModificationComplianceSchema: UserProfileModificationComplianceSchemaSchema,
    UserProfileModificationObjectSchema: UserProfileModificationObjectSchemaSchema,
    UserProtectComplianceSchema: UserProtectComplianceSchemaSchema,
    UserScrubGeoObjectSchema: UserScrubGeoObjectSchemaSchema,
    UserScrubGeoSchema: UserScrubGeoSchemaSchema,
    UserSuspendComplianceSchema: UserSuspendComplianceSchemaSchema,
    UserTakedownComplianceSchema: UserTakedownComplianceSchemaSchema,
    UserUndeleteComplianceSchema: UserUndeleteComplianceSchemaSchema,
    UserUnprotectComplianceSchema: UserUnprotectComplianceSchemaSchema,
    UserUnsuspendComplianceSchema: UserUnsuspendComplianceSchemaSchema,
    UserWithheld: UserWithheldSchema,
    UserWithheldComplianceSchema: UserWithheldComplianceSchemaSchema,
    UsersFollowingCreateRequest: UsersFollowingCreateRequestSchema,
    UsersFollowingCreateResponse: UsersFollowingCreateResponseSchema,
    UsersFollowingDeleteResponse: UsersFollowingDeleteResponseSchema,
    UsersLikesCreateRequest: UsersLikesCreateRequestSchema,
    UsersLikesCreateResponse: UsersLikesCreateResponseSchema,
    UsersLikesDeleteResponse: UsersLikesDeleteResponseSchema,
    UsersRetweetsCreateRequest: UsersRetweetsCreateRequestSchema,
    UsersRetweetsCreateResponse: UsersRetweetsCreateResponseSchema,
    UsersRetweetsDeleteResponse: UsersRetweetsDeleteResponseSchema,
  })
  .get('/2/compliance/jobs', ({ query }) => { throw new Error('Not implemented') }, {
    query: _2Model.listBatchComplianceJobsQuery,
    response: { 200: 'Get2ComplianceJobsResponse', default: 'Error' },
    detail: {
      tags: ['Compliance'],
      summary: 'List Compliance Jobs',
      description: 'Returns recent Compliance Jobs for a given job type and optional job status',
      operationId: 'listBatchComplianceJobs',
      security: [{ BearerToken: [] }],
    },
  })
  .post('/2/compliance/jobs', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateComplianceJobRequest',
    response: { 200: 'CreateComplianceJobResponse', default: 'Error' },
    detail: {
      tags: ['Compliance'],
      summary: 'Create compliance job',
      description: 'Creates a compliance for the given job type',
      operationId: 'createBatchComplianceJob',
      security: [{ BearerToken: [] }],
    },
  })
  .get('/2/compliance/jobs/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: _2Model.getBatchComplianceJobParams,
    query: _2Model.getBatchComplianceJobQuery,
    response: { 200: 'Get2ComplianceJobsIdResponse', default: 'Error' },
    detail: {
      tags: ['Compliance'],
      summary: 'Get Compliance Job',
      description: 'Returns a single Compliance Job by ID',
      operationId: 'getBatchComplianceJob',
      security: [{ BearerToken: [] }],
    },
  })
  .post('/2/dm_conversations', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateDmConversationRequest',
    response: { 201: 'CreateDmEventResponse', default: 'Error' },
    detail: {
      tags: ['Direct Messages'],
      summary: 'Create a new DM Conversation',
      description: 'Creates a new DM Conversation.',
      operationId: 'dmConversationIdCreate',
      security: [{ OAuth2UserToken: ['dm.write', 'tweet.read', 'users.read'] }, { UserToken: [] }],
    },
  })
  .get('/2/dm_conversations/with/:participant_id/dm_events', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: _2Model.getDmConversationsWithParticipantIdDmEventsParams,
    query: _2Model.getDmConversationsWithParticipantIdDmEventsQuery,
    response: { 200: 'Get2DmConversationsWithParticipantIdDmEventsResponse', default: 'Error' },
    detail: {
      tags: ['Direct Messages'],
      summary: 'Get DM Events for a DM Conversation',
      description: 'Returns DM Events for a DM Conversation',
      operationId: 'getDmConversationsWithParticipantIdDmEvents',
      security: [{ OAuth2UserToken: ['dm.read', 'tweet.read', 'users.read'] }, { UserToken: [] }],
    },
  })
  .post('/2/dm_conversations/with/:participant_id/messages', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: _2Model.dmConversationWithUserEventIdCreateParams,
    body: 'CreateMessageRequest',
    response: { 201: 'CreateDmEventResponse', default: 'Error' },
    detail: {
      tags: ['Direct Messages'],
      summary: 'Send a new message to a user',
      description: 'Creates a new message for a DM Conversation with a participant user by ID',
      operationId: 'dmConversationWithUserEventIdCreate',
      security: [{ OAuth2UserToken: ['dm.write', 'tweet.read', 'users.read'] }, { UserToken: [] }],
    },
  })
  .post('/2/dm_conversations/:dm_conversation_id/messages', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: _2Model.dmConversationByIdEventIdCreateParams,
    body: 'CreateMessageRequest',
    response: { 201: 'CreateDmEventResponse', default: 'Error' },
    detail: {
      tags: ['Direct Messages'],
      summary: 'Send a new message to a DM Conversation',
      description: 'Creates a new message for a DM Conversation specified by DM Conversation ID',
      operationId: 'dmConversationByIdEventIdCreate',
      security: [{ OAuth2UserToken: ['dm.write', 'tweet.read', 'users.read'] }, { UserToken: [] }],
    },
  })
  .get('/2/dm_conversations/:dm_conversation_id/dm_events', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: _2Model.getDmConversationsIdDmEventsParams,
    query: _2Model.getDmConversationsIdDmEventsQuery,
    response: { 200: 'Get2DmConversationsIdDmEventsResponse', default: 'Error' },
    detail: {
      tags: ['Direct Messages'],
      summary: 'Get DM Events for a DM Conversation',
      description: 'Returns DM Events for a DM Conversation',
      operationId: 'getDmConversationsIdDmEvents',
      security: [{ OAuth2UserToken: ['dm.read', 'tweet.read', 'users.read'] }, { UserToken: [] }],
    },
  })
  .get('/2/dm_events', ({ query }) => { throw new Error('Not implemented') }, {
    query: _2Model.getDmEventsQuery,
    response: { 200: 'Get2DmEventsResponse', default: 'Error' },
    detail: {
      tags: ['Direct Messages'],
      summary: 'Get recent DM Events',
      description: 'Returns recent DM Events across DM conversations',
      operationId: 'getDmEvents',
      security: [{ OAuth2UserToken: ['dm.read', 'tweet.read', 'users.read'] }, { UserToken: [] }],
    },
  })
  .post('/2/lists', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ListCreateRequest',
    response: { 200: 'ListCreateResponse', default: 'Error' },
    detail: {
      tags: ['Lists'],
      summary: 'Create List',
      description: 'Creates a new List.',
      operationId: 'listIdCreate',
      security: [
        { OAuth2UserToken: ['list.read', 'list.write', 'tweet.read', 'users.read'] },
        { UserToken: [] },
      ],
    },
  })
  .get('/2/lists/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: _2Model.listIdGetParams,
    query: _2Model.listIdGetQuery,
    response: { 200: 'Get2ListsIdResponse', default: 'Error' },
    detail: {
      tags: ['Lists'],
      summary: 'List lookup by List ID.',
      description: 'Returns a List.',
      operationId: 'listIdGet',
      security: [
        { BearerToken: [] },
        { OAuth2UserToken: ['list.read', 'tweet.read', 'users.read'] },
        { UserToken: [] },
      ],
    },
  })
  .put('/2/lists/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: _2Model.listIdUpdateParams,
    body: 'ListUpdateRequest',
    response: { 200: 'ListUpdateResponse', default: 'Error' },
    detail: {
      tags: ['Lists'],
      summary: 'Update List.',
      description: 'Update a List that you own.',
      operationId: 'listIdUpdate',
      security: [
        { OAuth2UserToken: ['list.write', 'tweet.read', 'users.read'] },
        { UserToken: [] },
      ],
    },
  })
  .delete('/2/lists/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: _2Model.listIdDeleteParams,
    response: { 200: 'ListDeleteResponse', default: 'Error' },
    detail: {
      tags: ['Lists'],
      summary: 'Delete List',
      description: 'Delete a List that you own.',
      operationId: 'listIdDelete',
      security: [
        { OAuth2UserToken: ['list.write', 'tweet.read', 'users.read'] },
        { UserToken: [] },
      ],
    },
  })
  .get('/2/lists/:id/followers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: _2Model.listGetFollowersParams,
    query: _2Model.listGetFollowersQuery,
    response: { 200: 'Get2ListsIdFollowersResponse', default: 'Error' },
    detail: {
      tags: ['Users'],
      summary: 'Returns User objects that follow a List by the provided List ID',
      description: 'Returns a list of Users that follow a List by the provided List ID',
      operationId: 'listGetFollowers',
      security: [
        { BearerToken: [] },
        { OAuth2UserToken: ['list.read', 'tweet.read', 'users.read'] },
        { UserToken: [] },
      ],
    },
  })
  .get('/2/lists/:id/members', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: _2Model.listGetMembersParams,
    query: _2Model.listGetMembersQuery,
    response: { 200: 'Get2ListsIdMembersResponse', default: 'Error' },
    detail: {
      tags: ['Users'],
      summary: 'Returns User objects that are members of a List by the provided List ID.',
      description: 'Returns a list of Users that are members of a List by the provided List ID.',
      operationId: 'listGetMembers',
      security: [
        { BearerToken: [] },
        { OAuth2UserToken: ['list.read', 'tweet.read', 'users.read'] },
        { UserToken: [] },
      ],
    },
  })
  .post('/2/lists/:id/members', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: _2Model.listAddMemberParams,
    body: 'ListAddUserRequest',
    response: { 200: 'ListMutateResponse', default: 'Error' },
    detail: {
      tags: ['Lists'],
      summary: 'Add a List member',
      description: 'Causes a User to become a member of a List.',
      operationId: 'listAddMember',
      security: [
        { OAuth2UserToken: ['list.write', 'tweet.read', 'users.read'] },
        { UserToken: [] },
      ],
    },
  })
  .delete('/2/lists/:id/members/:user_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: _2Model.listRemoveMemberParams,
    response: { 200: 'ListMutateResponse', default: 'Error' },
    detail: {
      tags: ['Lists'],
      summary: 'Remove a List member',
      description: 'Causes a User to be removed from the members of a List.',
      operationId: 'listRemoveMember',
      security: [
        { OAuth2UserToken: ['list.write', 'tweet.read', 'users.read'] },
        { UserToken: [] },
      ],
    },
  })
  .get('/2/lists/:id/tweets', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: _2Model.listsIdTweetsParams,
    query: _2Model.listsIdTweetsQuery,
    response: { 200: 'Get2ListsIdTweetsResponse', default: 'Error' },
    detail: {
      tags: ['Tweets'],
      summary: 'List Tweets timeline by List ID.',
      description: 'Returns a list of Tweets associated with the provided List ID.',
      operationId: 'listsIdTweets',
      security: [
        { BearerToken: [] },
        { OAuth2UserToken: ['list.read', 'tweet.read', 'users.read'] },
        { UserToken: [] },
      ],
    },
  })
  .get('/2/openapi.json', () => { throw new Error('Not implemented') }, {
    response: { 200: _2Model.getOpenApiSpecResponse200 },
    detail: {
      tags: ['General'],
      summary: 'Returns the OpenAPI Specification document.',
      description:
        'Full OpenAPI Specification in JSON format. (See https://github.com/OAI/OpenAPI-Specification/blob/master/README.md)',
      operationId: 'getOpenApiSpec',
    },
  })
  .get('/2/spaces', ({ query }) => { throw new Error('Not implemented') }, {
    query: _2Model.findSpacesByIdsQuery,
    response: { 200: 'Get2SpacesResponse', default: 'Error' },
    detail: {
      tags: ['Spaces'],
      summary: 'Space lookup up Space IDs',
      description:
        'Returns a variety of information about the Spaces specified by the requested IDs',
      operationId: 'findSpacesByIds',
      security: [
        { BearerToken: [] },
        { OAuth2UserToken: ['space.read', 'tweet.read', 'users.read'] },
      ],
    },
  })
  .get('/2/spaces/by/creator_ids', ({ query }) => { throw new Error('Not implemented') }, {
    query: _2Model.findSpacesByCreatorIdsQuery,
    response: { 200: 'Get2SpacesByCreatorIdsResponse', default: 'Error' },
    detail: {
      tags: ['Spaces'],
      summary: 'Space lookup by their creators',
      description:
        'Returns a variety of information about the Spaces created by the provided User IDs',
      operationId: 'findSpacesByCreatorIds',
      security: [
        { BearerToken: [] },
        { OAuth2UserToken: ['space.read', 'tweet.read', 'users.read'] },
      ],
    },
  })
  .get('/2/spaces/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: _2Model.searchSpacesQuery,
    response: { 200: 'Get2SpacesSearchResponse', default: 'Error' },
    detail: {
      tags: ['Spaces'],
      summary: 'Search for Spaces',
      description: 'Returns Spaces that match the provided query.',
      operationId: 'searchSpaces',
      security: [
        { BearerToken: [] },
        { OAuth2UserToken: ['space.read', 'tweet.read', 'users.read'] },
      ],
    },
  })
  .get('/2/spaces/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: _2Model.findSpaceByIdParams,
    query: _2Model.findSpaceByIdQuery,
    response: { 200: 'Get2SpacesIdResponse', default: 'Error' },
    detail: {
      tags: ['Spaces'],
      summary: 'Space lookup by Space ID',
      description: 'Returns a variety of information about the Space specified by the requested ID',
      operationId: 'findSpaceById',
      security: [
        { BearerToken: [] },
        { OAuth2UserToken: ['space.read', 'tweet.read', 'users.read'] },
      ],
    },
  })
  .get('/2/spaces/:id/buyers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: _2Model.spaceBuyersParams,
    query: _2Model.spaceBuyersQuery,
    response: { 200: 'Get2SpacesIdBuyersResponse', default: 'Error' },
    detail: {
      tags: ['Spaces', 'Tweets'],
      summary: 'Retrieve the list of Users who purchased a ticket to the given space',
      description: 'Retrieves the list of Users who purchased a ticket to the given space',
      operationId: 'spaceBuyers',
      security: [{ OAuth2UserToken: ['space.read', 'tweet.read', 'users.read'] }],
    },
  })
  .get('/2/spaces/:id/tweets', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: _2Model.spaceTweetsParams,
    query: _2Model.spaceTweetsQuery,
    response: { 200: 'Get2SpacesIdTweetsResponse', default: 'Error' },
    detail: {
      tags: ['Spaces', 'Tweets'],
      summary: 'Retrieve Tweets from a Space.',
      description: 'Retrieves Tweets shared in the specified Space.',
      operationId: 'spaceTweets',
      security: [
        { BearerToken: [] },
        { OAuth2UserToken: ['space.read', 'tweet.read', 'users.read'] },
      ],
    },
  })
  .get('/2/tweets', ({ query }) => { throw new Error('Not implemented') }, {
    query: _2Model.findTweetsByIdQuery,
    response: { 200: 'Get2TweetsResponse', default: 'Error' },
    detail: {
      tags: ['Tweets'],
      summary: 'Tweet lookup by Tweet IDs',
      description:
        'Returns a variety of information about the Tweet specified by the requested ID.',
      operationId: 'findTweetsById',
      security: [
        { BearerToken: [] },
        { OAuth2UserToken: ['tweet.read', 'users.read'] },
        { UserToken: [] },
      ],
    },
  })
  .post('/2/tweets', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TweetCreateRequest',
    response: { 201: 'TweetCreateResponse', default: 'Error' },
    detail: {
      tags: ['Tweets'],
      summary: 'Creation of a Tweet',
      description: 'Causes the User to create a Tweet under the authorized account.',
      operationId: 'createTweet',
      security: [
        { OAuth2UserToken: ['tweet.read', 'tweet.write', 'users.read'] },
        { UserToken: [] },
      ],
    },
  })
  .get('/2/tweets/compliance/stream', ({ query }) => { throw new Error('Not implemented') }, {
    query: _2Model.getTweetsComplianceStreamQuery,
    response: { 200: 'TweetComplianceStreamResponse', default: 'Error' },
    detail: {
      tags: ['Compliance'],
      summary: 'Tweets Compliance stream',
      description: 'Streams 100% of compliance data for Tweets',
      operationId: 'getTweetsComplianceStream',
      security: [{ BearerToken: [] }],
    },
  })
  .get('/2/tweets/counts/all', ({ query }) => { throw new Error('Not implemented') }, {
    query: _2Model.tweetCountsFullArchiveSearchQuery,
    response: { 200: 'Get2TweetsCountsAllResponse', default: 'Error' },
    detail: {
      tags: ['Tweets'],
      summary: 'Full archive search counts',
      description: 'Returns Tweet Counts that match a search query.',
      operationId: 'tweetCountsFullArchiveSearch',
      security: [{ BearerToken: [] }],
    },
  })
  .get('/2/tweets/counts/recent', ({ query }) => { throw new Error('Not implemented') }, {
    query: _2Model.tweetCountsRecentSearchQuery,
    response: { 200: 'Get2TweetsCountsRecentResponse', default: 'Error' },
    detail: {
      tags: ['Tweets'],
      summary: 'Recent search counts',
      description: 'Returns Tweet Counts from the last 7 days that match a search query.',
      operationId: 'tweetCountsRecentSearch',
      security: [{ BearerToken: [] }],
    },
  })
  .get('/2/tweets/firehose/stream', ({ query }) => { throw new Error('Not implemented') }, {
    query: _2Model.getTweetsFirehoseStreamQuery,
    response: { 200: 'StreamingTweetResponse', default: 'Error' },
    detail: {
      tags: ['Tweets'],
      summary: 'Firehose stream',
      description: 'Streams 100% of public Tweets.',
      operationId: 'getTweetsFirehoseStream',
      security: [{ BearerToken: [] }],
    },
  })
  .get('/2/tweets/label/stream', ({ query }) => { throw new Error('Not implemented') }, {
    query: _2Model.getTweetsLabelStreamQuery,
    response: { 200: 'TweetLabelStreamResponse', default: 'Error' },
    detail: {
      tags: ['Compliance'],
      summary: 'Tweets Label stream',
      description: 'Streams 100% of labeling events applied to Tweets',
      operationId: 'getTweetsLabelStream',
      security: [{ BearerToken: [] }],
    },
  })
  .get('/2/tweets/sample/stream', ({ query }) => { throw new Error('Not implemented') }, {
    query: _2Model.sampleStreamQuery,
    response: { 200: 'StreamingTweetResponse', default: 'Error' },
    detail: {
      tags: ['Tweets'],
      summary: 'Sample stream',
      description: 'Streams a deterministic 1% of public Tweets.',
      operationId: 'sampleStream',
      security: [{ BearerToken: [] }],
    },
  })
  .get('/2/tweets/sample10/stream', ({ query }) => { throw new Error('Not implemented') }, {
    query: _2Model.getTweetsSample10StreamQuery,
    response: { 200: 'Get2TweetsSample10StreamResponse', default: 'Error' },
    detail: {
      tags: ['Tweets'],
      summary: 'Sample 10% stream',
      description: 'Streams a deterministic 10% of public Tweets.',
      operationId: 'getTweetsSample10Stream',
      security: [{ BearerToken: [] }],
    },
  })
  .get('/2/tweets/search/all', ({ query }) => { throw new Error('Not implemented') }, {
    query: _2Model.tweetsFullarchiveSearchQuery,
    response: { 200: 'Get2TweetsSearchAllResponse', default: 'Error' },
    detail: {
      tags: ['Tweets'],
      summary: 'Full-archive search',
      description: 'Returns Tweets that match a search query.',
      operationId: 'tweetsFullarchiveSearch',
      security: [{ BearerToken: [] }],
    },
  })
  .get('/2/tweets/search/recent', ({ query }) => { throw new Error('Not implemented') }, {
    query: _2Model.tweetsRecentSearchQuery,
    response: { 200: 'Get2TweetsSearchRecentResponse', default: 'Error' },
    detail: {
      tags: ['Tweets'],
      summary: 'Recent search',
      description: 'Returns Tweets from the last 7 days that match a search query.',
      operationId: 'tweetsRecentSearch',
      security: [
        { BearerToken: [] },
        { OAuth2UserToken: ['tweet.read', 'users.read'] },
        { UserToken: [] },
      ],
    },
  })
  .get('/2/tweets/search/stream', ({ query }) => { throw new Error('Not implemented') }, {
    query: _2Model.searchStreamQuery,
    response: { 200: 'FilteredStreamingTweetResponse', default: 'Error' },
    detail: {
      tags: ['Tweets'],
      summary: 'Filtered stream',
      description: "Streams Tweets matching the stream's active rule set.",
      operationId: 'searchStream',
      security: [{ BearerToken: [] }],
    },
  })
  .get('/2/tweets/search/stream/rules', ({ query }) => { throw new Error('Not implemented') }, {
    query: _2Model.getRulesQuery,
    response: { 200: 'RulesLookupResponse', default: 'Error' },
    detail: {
      tags: ['Tweets'],
      summary: 'Rules lookup',
      description:
        "Returns rules from a User's active rule set. Users can fetch all of their rules or a subset, specified by the provided rule ids.",
      operationId: 'getRules',
      security: [{ BearerToken: [] }],
    },
  })
  .post('/2/tweets/search/stream/rules', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: _2Model.addOrDeleteRulesQuery,
    body: 'AddOrDeleteRulesRequest',
    response: { 200: 'AddOrDeleteRulesResponse', default: 'Error' },
    detail: {
      tags: ['Tweets'],
      summary: 'Add/Delete rules',
      description:
        "Add or delete rules from a User's active rule set. Users can provide unique, optionally tagged rules to add. Users can delete their entire rule set or a subset specified by rule ids or values.",
      operationId: 'addOrDeleteRules',
      security: [{ BearerToken: [] }],
    },
  })
  .get('/2/tweets/:tweet_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: _2Model.findTweetByIdParams,
    query: _2Model.findTweetByIdQuery,
    response: { 200: 'Get2TweetsIdResponse', default: 'Error' },
    detail: {
      tags: ['Tweets'],
      summary: 'Tweet lookup by Tweet ID',
      description:
        'Returns a variety of information about the Tweet specified by the requested ID.',
      operationId: 'findTweetById',
      security: [
        { BearerToken: [] },
        { OAuth2UserToken: ['tweet.read', 'users.read'] },
        { UserToken: [] },
      ],
    },
  })
  .delete('/2/tweets/:tweet_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: _2Model.deleteTweetByIdParams,
    response: { 200: 'TweetDeleteResponse', default: 'Error' },
    detail: {
      tags: ['Tweets'],
      summary: 'Tweet delete by Tweet ID',
      description: 'Delete specified Tweet (in the path) by ID.',
      operationId: 'deleteTweetById',
      security: [
        { OAuth2UserToken: ['tweet.read', 'tweet.write', 'users.read'] },
        { UserToken: [] },
      ],
    },
  })
  .get('/2/tweets/:tweet_id/liking_users', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: _2Model.tweetsIdLikingUsersParams,
    query: _2Model.tweetsIdLikingUsersQuery,
    response: { 200: 'Get2TweetsIdLikingUsersResponse', default: 'Error' },
    detail: {
      tags: ['Users'],
      summary: 'Returns User objects that have liked the provided Tweet ID',
      description: 'Returns a list of Users that have liked the provided Tweet ID',
      operationId: 'tweetsIdLikingUsers',
      security: [
        { BearerToken: [] },
        { OAuth2UserToken: ['like.read', 'tweet.read', 'users.read'] },
        { UserToken: [] },
      ],
    },
  })
  .get('/2/tweets/:tweet_id/quote_tweets', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: _2Model.findTweetsThatQuoteATweetParams,
    query: _2Model.findTweetsThatQuoteATweetQuery,
    response: { 200: 'Get2TweetsIdQuoteTweetsResponse', default: 'Error' },
    detail: {
      tags: ['Tweets'],
      summary: 'Retrieve Tweets that quote a Tweet.',
      description:
        'Returns a variety of information about each Tweet that quotes the Tweet specified by the requested ID.',
      operationId: 'findTweetsThatQuoteATweet',
      security: [
        { BearerToken: [] },
        { OAuth2UserToken: ['tweet.read', 'users.read'] },
        { UserToken: [] },
      ],
    },
  })
  .get('/2/tweets/:tweet_id/retweeted_by', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: _2Model.tweetsIdRetweetingUsersParams,
    query: _2Model.tweetsIdRetweetingUsersQuery,
    response: { 200: 'Get2TweetsIdRetweetedByResponse', default: 'Error' },
    detail: {
      tags: ['Users'],
      summary: 'Returns User objects that have retweeted the provided Tweet ID',
      description: 'Returns a list of Users that have retweeted the provided Tweet ID',
      operationId: 'tweetsIdRetweetingUsers',
      security: [
        { BearerToken: [] },
        { OAuth2UserToken: ['tweet.read', 'users.read'] },
        { UserToken: [] },
      ],
    },
  })
  .put('/2/tweets/:tweet_id/hidden', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: _2Model.hideReplyByIdParams,
    body: 'TweetHideRequest',
    response: { 200: 'TweetHideResponse', default: 'Error' },
    detail: {
      tags: ['Tweets'],
      summary: 'Hide replies',
      description: 'Hides or unhides a reply to an owned conversation.',
      operationId: 'hideReplyById',
      security: [
        { OAuth2UserToken: ['tweet.moderate.write', 'tweet.read', 'users.read'] },
        { UserToken: [] },
      ],
    },
  })
  .get('/2/users', ({ query }) => { throw new Error('Not implemented') }, {
    query: _2Model.findUsersByIdQuery,
    response: { 200: 'Get2UsersResponse', default: 'Error' },
    detail: {
      tags: ['Users'],
      summary: 'User lookup by IDs',
      description: 'This endpoint returns information about Users. Specify Users by their ID.',
      operationId: 'findUsersById',
      security: [
        { BearerToken: [] },
        { OAuth2UserToken: ['tweet.read', 'users.read'] },
        { UserToken: [] },
      ],
    },
  })
  .get('/2/users/by', ({ query }) => { throw new Error('Not implemented') }, {
    query: _2Model.findUsersByUsernameQuery,
    response: { 200: 'Get2UsersByResponse', default: 'Error' },
    detail: {
      tags: ['Users'],
      summary: 'User lookup by usernames',
      description:
        'This endpoint returns information about Users. Specify Users by their username.',
      operationId: 'findUsersByUsername',
      security: [
        { BearerToken: [] },
        { OAuth2UserToken: ['tweet.read', 'users.read'] },
        { UserToken: [] },
      ],
    },
  })
  .get('/2/users/by/username/:username', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: _2Model.findUserByUsernameParams,
    query: _2Model.findUserByUsernameQuery,
    response: { 200: 'Get2UsersByUsernameUsernameResponse', default: 'Error' },
    detail: {
      tags: ['Users'],
      summary: 'User lookup by username',
      description: 'This endpoint returns information about a User. Specify User by username.',
      operationId: 'findUserByUsername',
      security: [
        { BearerToken: [] },
        { OAuth2UserToken: ['tweet.read', 'users.read'] },
        { UserToken: [] },
      ],
    },
  })
  .get('/2/users/compliance/stream', ({ query }) => { throw new Error('Not implemented') }, {
    query: _2Model.getUsersComplianceStreamQuery,
    response: { 200: 'UserComplianceStreamResponse', default: 'Error' },
    detail: {
      tags: ['Compliance'],
      summary: 'Users Compliance stream',
      description: 'Streams 100% of compliance data for Users',
      operationId: 'getUsersComplianceStream',
      security: [{ BearerToken: [] }],
    },
  })
  .get('/2/users/me', ({ query }) => { throw new Error('Not implemented') }, {
    query: _2Model.findMyUserQuery,
    response: { 200: 'Get2UsersMeResponse', default: 'Error' },
    detail: {
      tags: ['Users'],
      summary: 'User lookup me',
      description: 'This endpoint returns information about the requesting User.',
      operationId: 'findMyUser',
      security: [{ OAuth2UserToken: ['tweet.read', 'users.read'] }, { UserToken: [] }],
    },
  })
  .get('/2/users/:source_user_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: _2Model.findUserByIdParams,
    query: _2Model.findUserByIdQuery,
    response: { 200: 'Get2UsersIdResponse', default: 'Error' },
    detail: {
      tags: ['Users'],
      summary: 'User lookup by ID',
      description: 'This endpoint returns information about a User. Specify User by ID.',
      operationId: 'findUserById',
      security: [
        { BearerToken: [] },
        { OAuth2UserToken: ['tweet.read', 'users.read'] },
        { UserToken: [] },
      ],
    },
  })
  .get('/2/users/:source_user_id/blocking', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: _2Model.usersIdBlockingParams,
    query: _2Model.usersIdBlockingQuery,
    response: { 200: 'Get2UsersIdBlockingResponse', default: 'Error' },
    detail: {
      tags: ['Users'],
      summary: 'Returns User objects that are blocked by provided User ID',
      description: 'Returns a list of Users that are blocked by the provided User ID',
      operationId: 'usersIdBlocking',
      security: [
        { OAuth2UserToken: ['block.read', 'tweet.read', 'users.read'] },
        { UserToken: [] },
      ],
    },
  })
  .post('/2/users/:source_user_id/blocking', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: _2Model.usersIdBlockParams,
    body: 'BlockUserRequest',
    response: { 200: 'BlockUserMutationResponse', default: 'Error' },
    detail: {
      tags: ['Users'],
      summary: 'Block User by User ID',
      description:
        'Causes the User (in the path) to block the target User. The User (in the path) must match the User context authorizing the request',
      operationId: 'usersIdBlock',
      security: [
        { OAuth2UserToken: ['block.write', 'tweet.read', 'users.read'] },
        { UserToken: [] },
      ],
    },
  })
  .get('/2/users/:source_user_id/bookmarks', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: _2Model.getUsersIdBookmarksParams,
    query: _2Model.getUsersIdBookmarksQuery,
    response: { 200: 'Get2UsersIdBookmarksResponse', default: 'Error' },
    detail: {
      tags: ['Bookmarks'],
      summary: 'Bookmarks by User',
      description: 'Returns Tweet objects that have been bookmarked by the requesting User',
      operationId: 'getUsersIdBookmarks',
      security: [{ OAuth2UserToken: ['bookmark.read', 'tweet.read', 'users.read'] }],
    },
  })
  .post('/2/users/:source_user_id/bookmarks', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: _2Model.postUsersIdBookmarksParams,
    body: 'BookmarkAddRequest',
    response: { 200: 'BookmarkMutationResponse', default: 'Error' },
    detail: {
      tags: ['Bookmarks'],
      summary: 'Add Tweet to Bookmarks',
      description: "Adds a Tweet (ID in the body) to the requesting User's (in the path) bookmarks",
      operationId: 'postUsersIdBookmarks',
      security: [{ OAuth2UserToken: ['bookmark.write', 'tweet.read', 'users.read'] }],
    },
  })
  .delete('/2/users/:source_user_id/bookmarks/:tweet_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: _2Model.usersIdBookmarksDeleteParams,
    response: { 200: 'BookmarkMutationResponse', default: 'Error' },
    detail: {
      tags: ['Bookmarks'],
      summary: 'Remove a bookmarked Tweet',
      description: "Removes a Tweet from the requesting User's bookmarked Tweets.",
      operationId: 'usersIdBookmarksDelete',
      security: [{ OAuth2UserToken: ['bookmark.write', 'tweet.read', 'users.read'] }],
    },
  })
  .get('/2/users/:source_user_id/followed_lists', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: _2Model.userFollowedListsParams,
    query: _2Model.userFollowedListsQuery,
    response: { 200: 'Get2UsersIdFollowedListsResponse', default: 'Error' },
    detail: {
      tags: ['Lists'],
      summary: "Get User's Followed Lists",
      description: "Returns a User's followed Lists.",
      operationId: 'userFollowedLists',
      security: [
        { BearerToken: [] },
        { OAuth2UserToken: ['list.read', 'tweet.read', 'users.read'] },
        { UserToken: [] },
      ],
    },
  })
  .post('/2/users/:source_user_id/followed_lists', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: _2Model.listUserFollowParams,
    body: 'ListFollowedRequest',
    response: { 200: 'ListFollowedResponse', default: 'Error' },
    detail: {
      tags: ['Lists'],
      summary: 'Follow a List',
      description: 'Causes a User to follow a List.',
      operationId: 'listUserFollow',
      security: [
        { OAuth2UserToken: ['list.write', 'tweet.read', 'users.read'] },
        { UserToken: [] },
      ],
    },
  })
  .delete('/2/users/:source_user_id/followed_lists/:list_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: _2Model.listUserUnfollowParams,
    response: { 200: 'ListFollowedResponse', default: 'Error' },
    detail: {
      tags: ['Lists'],
      summary: 'Unfollow a List',
      description: 'Causes a User to unfollow a List.',
      operationId: 'listUserUnfollow',
      security: [
        { OAuth2UserToken: ['list.write', 'tweet.read', 'users.read'] },
        { UserToken: [] },
      ],
    },
  })
  .get('/2/users/:source_user_id/followers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: _2Model.usersIdFollowersParams,
    query: _2Model.usersIdFollowersQuery,
    response: { 200: 'Get2UsersIdFollowersResponse', default: 'Error' },
    detail: {
      tags: ['Users'],
      summary: 'Followers by User ID',
      description: 'Returns a list of Users who are followers of the specified User ID.',
      operationId: 'usersIdFollowers',
      security: [
        { BearerToken: [] },
        { OAuth2UserToken: ['follows.read', 'tweet.read', 'users.read'] },
        { UserToken: [] },
      ],
    },
  })
  .get('/2/users/:source_user_id/following', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: _2Model.usersIdFollowingParams,
    query: _2Model.usersIdFollowingQuery,
    response: { 200: 'Get2UsersIdFollowingResponse', default: 'Error' },
    detail: {
      tags: ['Users'],
      summary: 'Following by User ID',
      description: 'Returns a list of Users that are being followed by the provided User ID',
      operationId: 'usersIdFollowing',
      security: [
        { BearerToken: [] },
        { OAuth2UserToken: ['follows.read', 'tweet.read', 'users.read'] },
        { UserToken: [] },
      ],
    },
  })
  .post('/2/users/:source_user_id/following', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: _2Model.usersIdFollowParams,
    body: 'UsersFollowingCreateRequest',
    response: { 200: 'UsersFollowingCreateResponse', default: 'Error' },
    detail: {
      tags: ['Users'],
      summary: 'Follow User',
      description:
        'Causes the User(in the path) to follow, or “request to follow” for protected Users, the target User. The User(in the path) must match the User context authorizing the request',
      operationId: 'usersIdFollow',
      security: [
        { OAuth2UserToken: ['follows.write', 'tweet.read', 'users.read'] },
        { UserToken: [] },
      ],
    },
  })
  .get('/2/users/:source_user_id/liked_tweets', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: _2Model.usersIdLikedTweetsParams,
    query: _2Model.usersIdLikedTweetsQuery,
    response: { 200: 'Get2UsersIdLikedTweetsResponse', default: 'Error' },
    detail: {
      tags: ['Tweets'],
      summary: 'Returns Tweet objects liked by the provided User ID',
      description: 'Returns a list of Tweets liked by the provided User ID',
      operationId: 'usersIdLikedTweets',
      security: [
        { BearerToken: [] },
        { OAuth2UserToken: ['like.read', 'tweet.read', 'users.read'] },
        { UserToken: [] },
      ],
    },
  })
  .post('/2/users/:source_user_id/likes', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: _2Model.usersIdLikeParams,
    body: 'UsersLikesCreateRequest',
    response: { 200: 'UsersLikesCreateResponse', default: 'Error' },
    detail: {
      tags: ['Tweets'],
      summary: 'Causes the User (in the path) to like the specified Tweet',
      description:
        'Causes the User (in the path) to like the specified Tweet. The User in the path must match the User context authorizing the request.',
      operationId: 'usersIdLike',
      security: [
        { OAuth2UserToken: ['like.write', 'tweet.read', 'users.read'] },
        { UserToken: [] },
      ],
    },
  })
  .delete('/2/users/:source_user_id/likes/:tweet_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: _2Model.usersIdUnlikeParams,
    response: { 200: 'UsersLikesDeleteResponse', default: 'Error' },
    detail: {
      tags: ['Tweets'],
      summary: 'Causes the User (in the path) to unlike the specified Tweet',
      description:
        'Causes the User (in the path) to unlike the specified Tweet. The User must match the User context authorizing the request',
      operationId: 'usersIdUnlike',
      security: [
        { OAuth2UserToken: ['like.write', 'tweet.read', 'users.read'] },
        { UserToken: [] },
      ],
    },
  })
  .get('/2/users/:source_user_id/list_memberships', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: _2Model.getUserListMembershipsParams,
    query: _2Model.getUserListMembershipsQuery,
    response: { 200: 'Get2UsersIdListMembershipsResponse', default: 'Error' },
    detail: {
      tags: ['Lists'],
      summary: "Get a User's List Memberships",
      description: "Get a User's List Memberships.",
      operationId: 'getUserListMemberships',
      security: [
        { BearerToken: [] },
        { OAuth2UserToken: ['list.read', 'tweet.read', 'users.read'] },
        { UserToken: [] },
      ],
    },
  })
  .get('/2/users/:source_user_id/mentions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: _2Model.usersIdMentionsParams,
    query: _2Model.usersIdMentionsQuery,
    response: { 200: 'Get2UsersIdMentionsResponse', default: 'Error' },
    detail: {
      tags: ['Tweets'],
      summary: 'User mention timeline by User ID',
      description: 'Returns Tweet objects that mention username associated to the provided User ID',
      operationId: 'usersIdMentions',
      security: [
        { BearerToken: [] },
        { OAuth2UserToken: ['tweet.read', 'users.read'] },
        { UserToken: [] },
      ],
    },
  })
  .get('/2/users/:source_user_id/muting', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: _2Model.usersIdMutingParams,
    query: _2Model.usersIdMutingQuery,
    response: { 200: 'Get2UsersIdMutingResponse', default: 'Error' },
    detail: {
      tags: ['Users'],
      summary: 'Returns User objects that are muted by the provided User ID',
      description: 'Returns a list of Users that are muted by the provided User ID',
      operationId: 'usersIdMuting',
      security: [{ OAuth2UserToken: ['mute.read', 'tweet.read', 'users.read'] }, { UserToken: [] }],
    },
  })
  .post('/2/users/:source_user_id/muting', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: _2Model.usersIdMuteParams,
    body: 'MuteUserRequest',
    response: { 200: 'MuteUserMutationResponse', default: 'Error' },
    detail: {
      tags: ['Users'],
      summary: 'Mute User by User ID.',
      description:
        'Causes the User (in the path) to mute the target User. The User (in the path) must match the User context authorizing the request.',
      operationId: 'usersIdMute',
      security: [
        { OAuth2UserToken: ['mute.write', 'tweet.read', 'users.read'] },
        { UserToken: [] },
      ],
    },
  })
  .get('/2/users/:source_user_id/owned_lists', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: _2Model.listUserOwnedListsParams,
    query: _2Model.listUserOwnedListsQuery,
    response: { 200: 'Get2UsersIdOwnedListsResponse', default: 'Error' },
    detail: {
      tags: ['Lists'],
      summary: "Get a User's Owned Lists.",
      description: "Get a User's Owned Lists.",
      operationId: 'listUserOwnedLists',
      security: [
        { BearerToken: [] },
        { OAuth2UserToken: ['list.read', 'tweet.read', 'users.read'] },
        { UserToken: [] },
      ],
    },
  })
  .get('/2/users/:source_user_id/pinned_lists', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: _2Model.listUserPinnedListsParams,
    query: _2Model.listUserPinnedListsQuery,
    response: { 200: 'Get2UsersIdPinnedListsResponse', default: 'Error' },
    detail: {
      tags: ['Lists'],
      summary: "Get a User's Pinned Lists",
      description: "Get a User's Pinned Lists.",
      operationId: 'listUserPinnedLists',
      security: [{ OAuth2UserToken: ['list.read', 'tweet.read', 'users.read'] }, { UserToken: [] }],
    },
  })
  .post('/2/users/:source_user_id/pinned_lists', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: _2Model.listUserPinParams,
    body: 'ListPinnedRequest',
    response: { 200: 'ListPinnedResponse', default: 'Error' },
    detail: {
      tags: ['Lists'],
      summary: 'Pin a List',
      description: 'Causes a User to pin a List.',
      operationId: 'listUserPin',
      security: [
        { OAuth2UserToken: ['list.write', 'tweet.read', 'users.read'] },
        { UserToken: [] },
      ],
    },
  })
  .delete('/2/users/:source_user_id/pinned_lists/:list_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: _2Model.listUserUnpinParams,
    response: { 200: 'ListUnpinResponse', default: 'Error' },
    detail: {
      tags: ['Lists'],
      summary: 'Unpin a List',
      description: 'Causes a User to remove a pinned List.',
      operationId: 'listUserUnpin',
      security: [
        { OAuth2UserToken: ['list.write', 'tweet.read', 'users.read'] },
        { UserToken: [] },
      ],
    },
  })
  .post('/2/users/:source_user_id/retweets', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: _2Model.usersIdRetweetsParams,
    body: 'UsersRetweetsCreateRequest',
    response: { 200: 'UsersRetweetsCreateResponse', default: 'Error' },
    detail: {
      tags: ['Tweets'],
      summary: 'Causes the User (in the path) to retweet the specified Tweet.',
      description:
        'Causes the User (in the path) to retweet the specified Tweet. The User in the path must match the User context authorizing the request.',
      operationId: 'usersIdRetweets',
      security: [
        { OAuth2UserToken: ['tweet.read', 'tweet.write', 'users.read'] },
        { UserToken: [] },
      ],
    },
  })
  .delete('/2/users/:source_user_id/retweets/:source_tweet_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: _2Model.usersIdUnretweetsParams,
    response: { 200: 'UsersRetweetsDeleteResponse', default: 'Error' },
    detail: {
      tags: ['Tweets'],
      summary: 'Causes the User (in the path) to unretweet the specified Tweet',
      description:
        'Causes the User (in the path) to unretweet the specified Tweet. The User must match the User context authorizing the request',
      operationId: 'usersIdUnretweets',
      security: [
        { OAuth2UserToken: ['tweet.read', 'tweet.write', 'users.read'] },
        { UserToken: [] },
      ],
    },
  })
  .get('/2/users/:source_user_id/timelines/reverse_chronological', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: _2Model.usersIdTimelineParams,
    query: _2Model.usersIdTimelineQuery,
    response: { 200: 'Get2UsersIdTimelinesReverseChronologicalResponse', default: 'Error' },
    detail: {
      tags: ['Tweets'],
      summary: 'User home timeline by User ID',
      description: "Returns Tweet objects that appears in the provided User ID's home timeline",
      operationId: 'usersIdTimeline',
      security: [{ OAuth2UserToken: ['tweet.read', 'users.read'] }, { UserToken: [] }],
    },
  })
  .get('/2/users/:source_user_id/tweets', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: _2Model.usersIdTweetsParams,
    query: _2Model.usersIdTweetsQuery,
    response: { 200: 'Get2UsersIdTweetsResponse', default: 'Error' },
    detail: {
      tags: ['Tweets'],
      summary: 'User Tweets timeline by User ID',
      description: 'Returns a list of Tweets authored by the provided User ID',
      operationId: 'usersIdTweets',
      security: [
        { BearerToken: [] },
        { OAuth2UserToken: ['tweet.read', 'users.read'] },
        { UserToken: [] },
      ],
    },
  })
  .delete('/2/users/:source_user_id/blocking/:target_user_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: _2Model.usersIdUnblockParams,
    response: { 200: 'BlockUserMutationResponse', default: 'Error' },
    detail: {
      tags: ['Users'],
      summary: 'Unblock User by User ID',
      description:
        'Causes the source User to unblock the target User. The source User must match the User context authorizing the request',
      operationId: 'usersIdUnblock',
      security: [
        { OAuth2UserToken: ['block.write', 'tweet.read', 'users.read'] },
        { UserToken: [] },
      ],
    },
  })
  .delete('/2/users/:source_user_id/following/:target_user_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: _2Model.usersIdUnfollowParams,
    response: { 200: 'UsersFollowingDeleteResponse', default: 'Error' },
    detail: {
      tags: ['Users'],
      summary: 'Unfollow User',
      description:
        'Causes the source User to unfollow the target User. The source User must match the User context authorizing the request',
      operationId: 'usersIdUnfollow',
      security: [
        { OAuth2UserToken: ['follows.write', 'tweet.read', 'users.read'] },
        { UserToken: [] },
      ],
    },
  })
  .delete('/2/users/:source_user_id/muting/:target_user_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: _2Model.usersIdUnmuteParams,
    response: { 200: 'MuteUserMutationResponse', default: 'Error' },
    detail: {
      tags: ['Users'],
      summary: 'Unmute User by User ID',
      description:
        'Causes the source User to unmute the target User. The source User must match the User context authorizing the request',
      operationId: 'usersIdUnmute',
      security: [
        { OAuth2UserToken: ['mute.write', 'tweet.read', 'users.read'] },
        { UserToken: [] },
      ],
    },
  })
