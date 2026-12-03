import { Elysia } from 'elysia'
import {
  ActionParameterSchema,
  ActionResponseSchema,
  ActionStatusSchema,
  AnnotationSchema,
  AttachedGifSchema,
  AttachmentSchema,
  AttachmentDataRefSchema,
  ButtonSchema,
  CardSchema,
  CardActionSchema,
  CardHeaderSchema,
  CardWithIdSchema,
  ChatClientDataSourceMarkupSchema,
  ColorSchema,
  CustomEmojiSchema,
  DeletionMetadataSchema,
  DialogSchema,
  DialogActionSchema,
  DriveDataRefSchema,
  EmojiSchema,
  EmojiReactionSummarySchema,
  EmptySchema,
  FormActionSchema,
  GoogleAppsCardV1ActionSchema,
  GoogleAppsCardV1ActionParameterSchema,
  GoogleAppsCardV1BorderStyleSchema,
  GoogleAppsCardV1ButtonSchema,
  GoogleAppsCardV1ButtonListSchema,
  GoogleAppsCardV1CardSchema,
  GoogleAppsCardV1CardActionSchema,
  GoogleAppsCardV1CardFixedFooterSchema,
  GoogleAppsCardV1CardHeaderSchema,
  GoogleAppsCardV1ColumnSchema,
  GoogleAppsCardV1ColumnsSchema,
  GoogleAppsCardV1DateTimePickerSchema,
  GoogleAppsCardV1DecoratedTextSchema,
  GoogleAppsCardV1DividerSchema,
  GoogleAppsCardV1GridSchema,
  GoogleAppsCardV1GridItemSchema,
  GoogleAppsCardV1IconSchema,
  GoogleAppsCardV1ImageSchema,
  GoogleAppsCardV1ImageComponentSchema,
  GoogleAppsCardV1ImageCropStyleSchema,
  GoogleAppsCardV1OnClickSchema,
  GoogleAppsCardV1OpenLinkSchema,
  GoogleAppsCardV1PlatformDataSourceSchema,
  GoogleAppsCardV1SectionSchema,
  GoogleAppsCardV1SelectionInputSchema,
  GoogleAppsCardV1SelectionItemSchema,
  GoogleAppsCardV1SuggestionItemSchema,
  GoogleAppsCardV1SuggestionsSchema,
  GoogleAppsCardV1SwitchControlSchema,
  GoogleAppsCardV1TextInputSchema,
  GoogleAppsCardV1TextParagraphSchema,
  GoogleAppsCardV1WidgetSchema,
  GoogleAppsCardV1WidgetsSchema,
  GroupSchema,
  HostAppDataSourceMarkupSchema,
  ImageSchema,
  ImageButtonSchema,
  KeyValueSchema,
  ListMembershipsResponseSchema,
  ListMessagesResponseSchema,
  ListReactionsResponseSchema,
  ListSpacesResponseSchema,
  MatchedUrlSchema,
  MediaSchema,
  MembershipSchema,
  MessageSchema,
  OnClickSchema,
  OpenLinkSchema,
  QuotedMessageMetadataSchema,
  ReactionSchema,
  SectionSchema,
  SelectionItemsSchema,
  SetUpSpaceRequestSchema,
  SlashCommandSchema,
  SlashCommandMetadataSchema,
  SpaceSchema,
  SpaceDataSourceSchema,
  SpaceDetailsSchema,
  TextButtonSchema,
  TextParagraphSchema,
  ThreadSchema,
  UpdatedWidgetSchema,
  UploadAttachmentRequestSchema,
  UploadAttachmentResponseSchema,
  UserSchema,
  UserMentionMetadataSchema,
  WidgetMarkupSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    ActionParameter: ActionParameterSchema,
    ActionResponse: ActionResponseSchema,
    ActionStatus: ActionStatusSchema,
    Annotation: AnnotationSchema,
    AttachedGif: AttachedGifSchema,
    Attachment: AttachmentSchema,
    AttachmentDataRef: AttachmentDataRefSchema,
    Button: ButtonSchema,
    Card: CardSchema,
    CardAction: CardActionSchema,
    CardHeader: CardHeaderSchema,
    CardWithId: CardWithIdSchema,
    ChatClientDataSourceMarkup: ChatClientDataSourceMarkupSchema,
    Color: ColorSchema,
    CustomEmoji: CustomEmojiSchema,
    DeletionMetadata: DeletionMetadataSchema,
    Dialog: DialogSchema,
    DialogAction: DialogActionSchema,
    DriveDataRef: DriveDataRefSchema,
    Emoji: EmojiSchema,
    EmojiReactionSummary: EmojiReactionSummarySchema,
    Empty: EmptySchema,
    FormAction: FormActionSchema,
    GoogleAppsCardV1Action: GoogleAppsCardV1ActionSchema,
    GoogleAppsCardV1ActionParameter: GoogleAppsCardV1ActionParameterSchema,
    GoogleAppsCardV1BorderStyle: GoogleAppsCardV1BorderStyleSchema,
    GoogleAppsCardV1Button: GoogleAppsCardV1ButtonSchema,
    GoogleAppsCardV1ButtonList: GoogleAppsCardV1ButtonListSchema,
    GoogleAppsCardV1Card: GoogleAppsCardV1CardSchema,
    GoogleAppsCardV1CardAction: GoogleAppsCardV1CardActionSchema,
    GoogleAppsCardV1CardFixedFooter: GoogleAppsCardV1CardFixedFooterSchema,
    GoogleAppsCardV1CardHeader: GoogleAppsCardV1CardHeaderSchema,
    GoogleAppsCardV1Column: GoogleAppsCardV1ColumnSchema,
    GoogleAppsCardV1Columns: GoogleAppsCardV1ColumnsSchema,
    GoogleAppsCardV1DateTimePicker: GoogleAppsCardV1DateTimePickerSchema,
    GoogleAppsCardV1DecoratedText: GoogleAppsCardV1DecoratedTextSchema,
    GoogleAppsCardV1Divider: GoogleAppsCardV1DividerSchema,
    GoogleAppsCardV1Grid: GoogleAppsCardV1GridSchema,
    GoogleAppsCardV1GridItem: GoogleAppsCardV1GridItemSchema,
    GoogleAppsCardV1Icon: GoogleAppsCardV1IconSchema,
    GoogleAppsCardV1Image: GoogleAppsCardV1ImageSchema,
    GoogleAppsCardV1ImageComponent: GoogleAppsCardV1ImageComponentSchema,
    GoogleAppsCardV1ImageCropStyle: GoogleAppsCardV1ImageCropStyleSchema,
    GoogleAppsCardV1OnClick: GoogleAppsCardV1OnClickSchema,
    GoogleAppsCardV1OpenLink: GoogleAppsCardV1OpenLinkSchema,
    GoogleAppsCardV1PlatformDataSource: GoogleAppsCardV1PlatformDataSourceSchema,
    GoogleAppsCardV1Section: GoogleAppsCardV1SectionSchema,
    GoogleAppsCardV1SelectionInput: GoogleAppsCardV1SelectionInputSchema,
    GoogleAppsCardV1SelectionItem: GoogleAppsCardV1SelectionItemSchema,
    GoogleAppsCardV1SuggestionItem: GoogleAppsCardV1SuggestionItemSchema,
    GoogleAppsCardV1Suggestions: GoogleAppsCardV1SuggestionsSchema,
    GoogleAppsCardV1SwitchControl: GoogleAppsCardV1SwitchControlSchema,
    GoogleAppsCardV1TextInput: GoogleAppsCardV1TextInputSchema,
    GoogleAppsCardV1TextParagraph: GoogleAppsCardV1TextParagraphSchema,
    GoogleAppsCardV1Widget: GoogleAppsCardV1WidgetSchema,
    GoogleAppsCardV1Widgets: GoogleAppsCardV1WidgetsSchema,
    Group: GroupSchema,
    HostAppDataSourceMarkup: HostAppDataSourceMarkupSchema,
    Image: ImageSchema,
    ImageButton: ImageButtonSchema,
    KeyValue: KeyValueSchema,
    ListMembershipsResponse: ListMembershipsResponseSchema,
    ListMessagesResponse: ListMessagesResponseSchema,
    ListReactionsResponse: ListReactionsResponseSchema,
    ListSpacesResponse: ListSpacesResponseSchema,
    MatchedUrl: MatchedUrlSchema,
    Media: MediaSchema,
    Membership: MembershipSchema,
    Message: MessageSchema,
    OnClick: OnClickSchema,
    OpenLink: OpenLinkSchema,
    QuotedMessageMetadata: QuotedMessageMetadataSchema,
    Reaction: ReactionSchema,
    Section: SectionSchema,
    SelectionItems: SelectionItemsSchema,
    SetUpSpaceRequest: SetUpSpaceRequestSchema,
    SlashCommand: SlashCommandSchema,
    SlashCommandMetadata: SlashCommandMetadataSchema,
    Space: SpaceSchema,
    SpaceDataSource: SpaceDataSourceSchema,
    SpaceDetails: SpaceDetailsSchema,
    TextButton: TextButtonSchema,
    TextParagraph: TextParagraphSchema,
    Thread: ThreadSchema,
    UpdatedWidget: UpdatedWidgetSchema,
    UploadAttachmentRequest: UploadAttachmentRequestSchema,
    UploadAttachmentResponse: UploadAttachmentResponseSchema,
    User: UserSchema,
    UserMentionMetadata: UserMentionMetadataSchema,
    WidgetMarkup: WidgetMarkupSchema,
  })
  .get('/v1/media/:resourceName', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.chatMediaDownloadParams,
    query: V1Model.chatMediaDownloadQuery,
    response: { 200: 'Media' },
    detail: {
      tags: ['media'],
      description:
        'Downloads media. Download is supported on the URI `/v1/media/{+name}?alt=media`.',
      operationId: 'chat.media.download',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/chat.bot'],
          Oauth2c: ['https://www.googleapis.com/auth/chat.bot'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/chat.messages'],
          Oauth2c: ['https://www.googleapis.com/auth/chat.messages'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/chat.messages.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/chat.messages.readonly'],
        },
      ],
    },
  })
  .get('/v1/spaces', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.chatSpacesListQuery,
    response: { 200: 'ListSpacesResponse' },
    detail: {
      tags: ['spaces'],
      description:
        "Lists spaces the caller is a member of. Group chats and DMs aren't listed until the first message is sent. For an example, see [List spaces](https://developers.google.com/chat/api/guides/v1/spaces/list). Requires [authentication](https://developers.google.com/chat/api/guides/auth). Supports [app authentication](https://developers.google.com/chat/api/guides/auth/service-accounts) and [user authentication](https://developers.google.com/chat/api/guides/auth/users). Lists spaces visible to the caller or authenticated user. Group chats and DMs aren't listed until the first message is sent.",
      operationId: 'chat.spaces.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/chat.bot'],
          Oauth2c: ['https://www.googleapis.com/auth/chat.bot'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/chat.spaces'],
          Oauth2c: ['https://www.googleapis.com/auth/chat.spaces'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/chat.spaces.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/chat.spaces.readonly'],
        },
      ],
    },
  })
  .post('/v1/spaces', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.chatSpacesCreateQuery,
    body: 'Space',
    response: { 200: 'Space' },
    detail: {
      tags: ['spaces'],
      description:
        "Creates a named space. Spaces grouped by topics aren't supported. For an example, see [Create a space](https://developers.google.com/chat/api/guides/v1/spaces/create). If you receive the error message `ALREADY_EXISTS` when creating a space, try a different `displayName`. An existing space within the Google Workspace organization might already use this display name. Requires [user authentication](https://developers.google.com/chat/api/guides/auth/users).",
      operationId: 'chat.spaces.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/chat.import'],
          Oauth2c: ['https://www.googleapis.com/auth/chat.import'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/chat.spaces'],
          Oauth2c: ['https://www.googleapis.com/auth/chat.spaces'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/chat.spaces.create'],
          Oauth2c: ['https://www.googleapis.com/auth/chat.spaces.create'],
        },
      ],
    },
  })
  .get('/v1/spaces:findDirectMessage', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.chatSpacesFindDirectMessageQuery,
    response: { 200: 'Space' },
    detail: {
      tags: ['spaces'],
      description:
        'Returns the existing direct message with the specified user. If no direct message space is found, returns a `404 NOT_FOUND` error. For an example, see [Find a direct message](/chat/api/guides/v1/spaces/find-direct-message). With [user authentication](https://developers.google.com/chat/api/guides/auth/users), returns the direct message space between the specified user and the authenticated user. With [app authentication](https://developers.google.com/chat/api/guides/auth/service-accounts), returns the direct message space between the specified user and the calling Chat app. Requires [user authentication](https://developers.google.com/chat/api/guides/auth/users) or [app authentication](https://developers.google.com/chat/api/guides/auth/service-accounts).',
      operationId: 'chat.spaces.findDirectMessage',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/chat.bot'],
          Oauth2c: ['https://www.googleapis.com/auth/chat.bot'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/chat.spaces'],
          Oauth2c: ['https://www.googleapis.com/auth/chat.spaces'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/chat.spaces.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/chat.spaces.readonly'],
        },
      ],
    },
  })
  .post('/v1/spaces:setup', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.chatSpacesSetupQuery,
    body: 'SetUpSpaceRequest',
    response: { 200: 'Space' },
    detail: {
      tags: ['spaces'],
      description:
        "Creates a space and adds specified users to it. The calling user is automatically added to the space, and shouldn't be specified as a membership in the request. For an example, see [Set up a space](https://developers.google.com/chat/api/guides/v1/spaces/set-up). To specify the human members to add, add memberships with the appropriate `member.name` in the `SetUpSpaceRequest`. To add a human user, use `users/{user}`, where `{user}` can be the email address for the user. For users in the same Workspace organization `{user}` can also be the `id` for the person from the People API, or the `id` for the user in the Directory API. For example, if the People API Person profile ID for `user@example.com` is `123456789`, you can add the user to the space by setting the `membership.member.name` to `users/user@example.com` or `users/123456789`. For a space or group chat, if the caller blocks or is blocked by some members, then those members aren't added to the created space. To create a direct message (DM) between the calling user and another human user, specify exactly one membership to represent the human user. If one user blocks the other, the request fails and the DM isn't created. To create a DM between the calling user and the calling app, set `Space.singleUserBotDm` to `true` and don't specify any memberships. You can only use this method to set up a DM with the calling app. To add the calling app as a member of a space or an existing DM between two human users, see [create a membership](https://developers.google.com/chat/api/guides/v1/members/create). If a DM already exists between two users, even when one user blocks the other at the time a request is made, then the existing DM is returned. Spaces with threaded replies aren't supported. If you receive the error message `ALREADY_EXISTS` when setting up a space, try a different `displayName`. An existing space within the Google Workspace organization might already use this display name. Requires [user authentication](https://developers.google.com/chat/api/guides/auth/users).",
      operationId: 'chat.spaces.setup',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/chat.spaces'],
          Oauth2c: ['https://www.googleapis.com/auth/chat.spaces'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/chat.spaces.create'],
          Oauth2c: ['https://www.googleapis.com/auth/chat.spaces.create'],
        },
      ],
    },
  })
  .get('/v1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.chatSpacesMessagesAttachmentsGetParams,
    query: V1Model.chatSpacesMessagesAttachmentsGetQuery,
    response: { 200: 'Attachment' },
    detail: {
      tags: ['spaces'],
      description:
        'Gets the metadata of a message attachment. The attachment data is fetched using the [media API](https://developers.google.com/chat/api/reference/rest/v1/media/download). For an example, see [Get a message attachment](https://developers.google.com/chat/api/guides/v1/media-and-attachments/get). Requires [app authentication](https://developers.google.com/chat/api/guides/auth/service-accounts).',
      operationId: 'chat.spaces.messages.attachments.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/chat.bot'],
          Oauth2c: ['https://www.googleapis.com/auth/chat.bot'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/chat.messages'],
          Oauth2c: ['https://www.googleapis.com/auth/chat.messages'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/chat.messages.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/chat.messages.readonly'],
        },
      ],
    },
  })
  .put('/v1/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.chatSpacesMessagesUpdateParams,
    query: V1Model.chatSpacesMessagesUpdateQuery,
    body: 'Message',
    response: { 200: 'Message' },
    detail: {
      tags: ['spaces'],
      description:
        "Updates a message. There's a difference between the `patch` and `update` methods. The `patch` method uses a `patch` request while the `update` method uses a `put` request. We recommend using the `patch` method. For an example, see [Update a message](https://developers.google.com/chat/api/guides/v1/messages/update). Requires [authentication](https://developers.google.com/chat/api/guides/auth). Supports [app authentication](https://developers.google.com/chat/api/guides/auth/service-accounts) and [user authentication](https://developers.google.com/chat/api/guides/auth/users). When using app authentication, requests can only update messages created by the calling Chat app.",
      operationId: 'chat.spaces.messages.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/chat.bot'],
          Oauth2c: ['https://www.googleapis.com/auth/chat.bot'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/chat.import'],
          Oauth2c: ['https://www.googleapis.com/auth/chat.import'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/chat.messages'],
          Oauth2c: ['https://www.googleapis.com/auth/chat.messages'],
        },
      ],
    },
  })
  .delete('/v1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.chatSpacesMessagesReactionsDeleteParams,
    query: V1Model.chatSpacesMessagesReactionsDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['spaces'],
      description:
        'Deletes a reaction to a message. For an example, see [Delete a reaction](https://developers.google.com/chat/api/guides/v1/reactions/delete). Requires [user authentication](https://developers.google.com/chat/api/guides/auth/users).',
      operationId: 'chat.spaces.messages.reactions.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/chat.import'],
          Oauth2c: ['https://www.googleapis.com/auth/chat.import'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/chat.messages'],
          Oauth2c: ['https://www.googleapis.com/auth/chat.messages'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/chat.messages.reactions'],
          Oauth2c: ['https://www.googleapis.com/auth/chat.messages.reactions'],
        },
      ],
    },
  })
  .patch('/v1/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.chatSpacesMessagesPatchParams,
    query: V1Model.chatSpacesMessagesPatchQuery,
    body: 'Message',
    response: { 200: 'Message' },
    detail: {
      tags: ['spaces'],
      description:
        "Updates a message. There's a difference between the `patch` and `update` methods. The `patch` method uses a `patch` request while the `update` method uses a `put` request. We recommend using the `patch` method. For an example, see [Update a message](https://developers.google.com/chat/api/guides/v1/messages/update). Requires [authentication](https://developers.google.com/chat/api/guides/auth). Supports [app authentication](https://developers.google.com/chat/api/guides/auth/service-accounts) and [user authentication](https://developers.google.com/chat/api/guides/auth/users). When using app authentication, requests can only update messages created by the calling Chat app.",
      operationId: 'chat.spaces.messages.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/chat.bot'],
          Oauth2c: ['https://www.googleapis.com/auth/chat.bot'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/chat.import'],
          Oauth2c: ['https://www.googleapis.com/auth/chat.import'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/chat.messages'],
          Oauth2c: ['https://www.googleapis.com/auth/chat.messages'],
        },
      ],
    },
  })
  .post('/v1/:parent/attachments:upload', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.chatMediaUploadParams,
    query: V1Model.chatMediaUploadQuery,
    body: 'UploadAttachmentRequest',
    response: { 200: 'UploadAttachmentResponse' },
    detail: {
      tags: ['media'],
      description:
        "Uploads an attachment. For an example, see [Upload media as a file attachment](https://developers.google.com/chat/api/guides/v1/media-and-attachments/upload). Requires user [authentication](https://developers.google.com/chat/api/guides/auth/users). You can upload attachments up to 200 MB. Certain file types aren't supported. For details, see [File types blocked by Google Chat](https://support.google.com/chat/answer/7651457?&co=GENIE.Platform%3DDesktop#File%20types%20blocked%20in%20Google%20Chat).",
      operationId: 'chat.media.upload',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/chat.import'],
          Oauth2c: ['https://www.googleapis.com/auth/chat.import'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/chat.messages'],
          Oauth2c: ['https://www.googleapis.com/auth/chat.messages'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/chat.messages.create'],
          Oauth2c: ['https://www.googleapis.com/auth/chat.messages.create'],
        },
      ],
    },
  })
  .get('/v1/:parent/members', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.chatSpacesMembersListParams,
    query: V1Model.chatSpacesMembersListQuery,
    response: { 200: 'ListMembershipsResponse' },
    detail: {
      tags: ['spaces'],
      description:
        'Lists memberships in a space. For an example, see [List memberships](https://developers.google.com/chat/api/guides/v1/members/list). Listing memberships with [app authentication](https://developers.google.com/chat/api/guides/auth/service-accounts) lists memberships in spaces that the Chat app has access to, but excludes Chat app memberships, including its own. Listing memberships with [User authentication](https://developers.google.com/chat/api/guides/auth/users) lists memberships in spaces that the authenticated user has access to. Requires [authentication](https://developers.google.com/chat/api/guides/auth). Supports [app authentication](https://developers.google.com/chat/api/guides/auth/service-accounts) and [user authentication](https://developers.google.com/chat/api/guides/auth/users).',
      operationId: 'chat.spaces.members.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/chat.bot'],
          Oauth2c: ['https://www.googleapis.com/auth/chat.bot'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/chat.import'],
          Oauth2c: ['https://www.googleapis.com/auth/chat.import'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/chat.memberships'],
          Oauth2c: ['https://www.googleapis.com/auth/chat.memberships'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/chat.memberships.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/chat.memberships.readonly'],
        },
      ],
    },
  })
  .post('/v1/:parent/members', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.chatSpacesMembersCreateParams,
    query: V1Model.chatSpacesMembersCreateQuery,
    body: 'Membership',
    response: { 200: 'Membership' },
    detail: {
      tags: ['spaces'],
      description:
        "Creates a human membership or app membership for the calling app. Creating memberships for other apps isn't supported. For an example, see [ Create a membership](https://developers.google.com/chat/api/guides/v1/members/create). When creating a membership, if the specified member has their auto-accept policy turned off, then they're invited, and must accept the space invitation before joining. Otherwise, creating a membership adds the member directly to the specified space. Requires [user authentication](https://developers.google.com/chat/api/guides/auth/users). To specify the member to add, set the `membership.member.name` in the `CreateMembershipRequest`: - To add the calling app to a space or a direct message between two human users, use `users/app`. Unable to add other apps to the space. - To add a human user, use `users/{user}`, where `{user}` can be the email address for the user. For users in the same Workspace organization `{user}` can also be the `id` for the person from the People API, or the `id` for the user in the Directory API. For example, if the People API Person profile ID for `user@example.com` is `123456789`, you can add the user to the space by setting the `membership.member.name` to `users/user@example.com` or `users/123456789`.",
      operationId: 'chat.spaces.members.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/chat.import'],
          Oauth2c: ['https://www.googleapis.com/auth/chat.import'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/chat.memberships'],
          Oauth2c: ['https://www.googleapis.com/auth/chat.memberships'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/chat.memberships.app'],
          Oauth2c: ['https://www.googleapis.com/auth/chat.memberships.app'],
        },
      ],
    },
  })
  .get('/v1/:parent/messages', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.chatSpacesMessagesListParams,
    query: V1Model.chatSpacesMessagesListQuery,
    response: { 200: 'ListMessagesResponse' },
    detail: {
      tags: ['spaces'],
      description:
        'Lists messages in a space that the caller is a member of, including messages from blocked members and spaces. For an example, see [List messages](/chat/api/guides/v1/messages/list). Requires [user authentication](https://developers.google.com/chat/api/guides/auth/users).',
      operationId: 'chat.spaces.messages.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/chat.import'],
          Oauth2c: ['https://www.googleapis.com/auth/chat.import'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/chat.messages'],
          Oauth2c: ['https://www.googleapis.com/auth/chat.messages'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/chat.messages.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/chat.messages.readonly'],
        },
      ],
    },
  })
  .post('/v1/:parent/messages', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.chatSpacesMessagesCreateParams,
    query: V1Model.chatSpacesMessagesCreateQuery,
    body: 'Message',
    response: { 200: 'Message' },
    detail: {
      tags: ['spaces'],
      description:
        'Creates a message in a Google Chat space. For an example, see [Create a message](https://developers.google.com/chat/api/guides/v1/messages/create). Calling this method requires [authentication](https://developers.google.com/chat/api/guides/auth) and supports the following authentication types: - For text messages, user authentication or app authentication are supported. - For card messages, only app authentication is supported. (Only Chat apps can create card messages.)',
      operationId: 'chat.spaces.messages.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/chat.bot'],
          Oauth2c: ['https://www.googleapis.com/auth/chat.bot'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/chat.import'],
          Oauth2c: ['https://www.googleapis.com/auth/chat.import'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/chat.messages'],
          Oauth2c: ['https://www.googleapis.com/auth/chat.messages'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/chat.messages.create'],
          Oauth2c: ['https://www.googleapis.com/auth/chat.messages.create'],
        },
      ],
    },
  })
  .get('/v1/:parent/reactions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.chatSpacesMessagesReactionsListParams,
    query: V1Model.chatSpacesMessagesReactionsListQuery,
    response: { 200: 'ListReactionsResponse' },
    detail: {
      tags: ['spaces'],
      description:
        'Lists reactions to a message. For an example, see [List reactions](https://developers.google.com/chat/api/guides/v1/reactions/list). Requires [user authentication](https://developers.google.com/chat/api/guides/auth/users).',
      operationId: 'chat.spaces.messages.reactions.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/chat.messages'],
          Oauth2c: ['https://www.googleapis.com/auth/chat.messages'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/chat.messages.reactions'],
          Oauth2c: ['https://www.googleapis.com/auth/chat.messages.reactions'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/chat.messages.reactions.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/chat.messages.reactions.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/chat.messages.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/chat.messages.readonly'],
        },
      ],
    },
  })
  .post('/v1/:parent/reactions', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.chatSpacesMessagesReactionsCreateParams,
    query: V1Model.chatSpacesMessagesReactionsCreateQuery,
    body: 'Reaction',
    response: { 200: 'Reaction' },
    detail: {
      tags: ['spaces'],
      description:
        'Creates a reaction and adds it to a message. For an example, see [Create a reaction](https://developers.google.com/chat/api/guides/v1/reactions/create). Requires [user authentication](https://developers.google.com/chat/api/guides/auth/users). Only unicode emoji are supported.',
      operationId: 'chat.spaces.messages.reactions.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/chat.import'],
          Oauth2c: ['https://www.googleapis.com/auth/chat.import'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/chat.messages'],
          Oauth2c: ['https://www.googleapis.com/auth/chat.messages'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/chat.messages.reactions'],
          Oauth2c: ['https://www.googleapis.com/auth/chat.messages.reactions'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/chat.messages.reactions.create'],
          Oauth2c: ['https://www.googleapis.com/auth/chat.messages.reactions.create'],
        },
      ],
    },
  })
