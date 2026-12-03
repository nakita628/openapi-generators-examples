import { Elysia } from 'elysia'
import {
  ApiPaginationSchema,
  AppSchema,
  ConversationSchema,
  EndpointGetUsersSchema,
  EndpointGetUsersIDSchema,
  EndpointGetUsersIDGroupsSchema,
  EndpointGetUsersIDGroupsMessagesSchema,
  EndpointGetUsersIDMetadataSchema,
  EndpointGetUsersIDMetadataCollectionsSchema,
  EndpointGetUsersIDPositionsSchema,
  EndpointGetUsersIDSynergiesSchema,
  EndpointGetUsersNearbySchema,
  EndpointPatchUsersSchema,
  EndpointPatchUsersIDSynergiesSchema,
  EndpointPostUsersIDMessagesSchema,
  EndpointPostUsersIDMetadataSchema,
  EndpointPostUsersInvitesSchema,
  EndpointPostUsersMetadataFiltersSchema,
  EndpointPostUsersSearchesSchema,
  EndpointGetUsers2Schema,
  GroupSchema,
  GroupMessageSchema,
  MeSchema,
  MemberSchema,
  MessageSchema,
  PositionSchema,
  UserSchema,
  UserDataSchema,
} from '../../components/schemas'
import { UsersModel } from './model'

export const users = new Elysia()
  .model({
    ApiPagination: ApiPaginationSchema,
    App: AppSchema,
    Conversation: ConversationSchema,
    EndpointGetUsers: EndpointGetUsersSchema,
    EndpointGetUsersID: EndpointGetUsersIDSchema,
    EndpointGetUsersIDGroups: EndpointGetUsersIDGroupsSchema,
    EndpointGetUsersIDGroupsMessages: EndpointGetUsersIDGroupsMessagesSchema,
    EndpointGetUsersIDMetadata: EndpointGetUsersIDMetadataSchema,
    EndpointGetUsersIDMetadataCollections: EndpointGetUsersIDMetadataCollectionsSchema,
    EndpointGetUsersIDPositions: EndpointGetUsersIDPositionsSchema,
    EndpointGetUsersIDSynergies: EndpointGetUsersIDSynergiesSchema,
    EndpointGetUsersNearby: EndpointGetUsersNearbySchema,
    EndpointPatchUsers: EndpointPatchUsersSchema,
    EndpointPatchUsersIDSynergies: EndpointPatchUsersIDSynergiesSchema,
    EndpointPostUsersIDMessages: EndpointPostUsersIDMessagesSchema,
    EndpointPostUsersIDMetadata: EndpointPostUsersIDMetadataSchema,
    EndpointPostUsersInvites: EndpointPostUsersInvitesSchema,
    EndpointPostUsersMetadataFilters: EndpointPostUsersMetadataFiltersSchema,
    EndpointPostUsersSearches: EndpointPostUsersSearchesSchema,
    EndpointGetUsers2: EndpointGetUsers2Schema,
    Group: GroupSchema,
    GroupMessage: GroupMessageSchema,
    Me: MeSchema,
    Member: MemberSchema,
    Message: MessageSchema,
    Position: PositionSchema,
    User: UserSchema,
    UserData: UserDataSchema,
  })
  .get('/users', ({ query }) => { throw new Error('Not implemented') }, {
    query: UsersModel.getUsersQuery,
    response: { 200: 'EndpointGetUsers' },
    detail: {
      tags: ['users'],
      description:
        "Fetch an array of users that you've been matched with, connected with, skipped, or muted. You can only retrieve users existing within the current access token's bubble. This report may be limited to the last ~500-1000 users you've communicated with within the access token's bubble. Matches are always ordered by synergy, and the order_by parameter is ignored. You can only retrieve bubbled users when retrieving matches, and the bubbled parameter is ignored otherwise. Your 100 best algorithmic matches are based on: Complementary data submitted to Profiles, CVs, and Metadata; Complementary data acquired from third-parties; Location information; Many behavioral data points, such as how responsive users are to connections; Degrees of separation (mutual connections); etc. You may connect with 3 of these algorithmic matches per day for free. However, new members are allowed a grace period of additional daily matches. Each time you choose to meet or mute one of your algorithmic matches, a new match is introduced.",
      operationId: 'getUsers',
      security: [{ explicit_flow: ['profile_read'] }, { implicit_flow: ['profile_read'] }],
    },
  })
  .post('/users/invites', ({ body }) => { throw new Error('Not implemented') }, {
    body: UsersModel.postUsersInvitesBody,
    response: { 200: 'EndpointPostUsersInvites' },
    detail: {
      tags: ['users'],
      description:
        "Invite users to into your current access token's bubble by having Dazah send out email invitations on your behalf. The invitation sends users to begin the OAuth flow for the current application (based on the settings specified in the application's profile), and therefore they will be redirected to the application upon signing up / logging in. Upon doing so, if they aren't already, they will automatically be connected with you as well. If your current access token does not escape the bubble, the invitation will specify you wish to connect within the application's name. If your current access token escapes the bubble, the invitation will specify you wish to connect within Dazah. Submit either a list of emails, or a LinkedIn or Outlook CSV file. You can retrieve your LinkedIn CSV file by exporting your LinkedIn Connections at https://www.linkedin.com/people/export-settings. You can retrieve your Outlook CSV file by using the Outlook Import and Export Wizard. This endpoint buckets the invitations into four categories: Existing invites are existing users who are already connected with you within the current bubble, and are therefore not emailed; Discovered invites are existing Dazah users who are available to be connected with within the current bubble, and are therefore not emailed. Now that they have been discovered, the users/{:ID}/meet API endpoint may be used to connect with them; Invalid invites are existing Dazah users who are unavailable to be connected with, because they have deactivated accounts, are muting you, etc., and are therefore not emailed; Emailed invites are queued to receive an invitation within approximately 1 hour. Note that if you are attempting to invite an existing Dazah user who does not currently exist within your current access token's bubble, they will fall within the Discovered bucket if your current access token escapes the bubble, but will be emailed an invitation to join the application if your current access token does not escape the bubble.",
      operationId: 'postUsersInvites',
      security: [
        { explicit_flow: ['profile_read', 'conversations_write'] },
        { implicit_flow: ['profile_read', 'conversations_write'] },
      ],
    },
  })
  .post('/users/metadata/filters', ({ body }) => { throw new Error('Not implemented') }, {
    body: UsersModel.postUsersMetadataFiltersBody,
    response: { 200: 'EndpointPostUsersMetadataFilters' },
    detail: {
      tags: ['users'],
      description:
        'Paginated listing of users filtered by arbitrary metadata criteria. Users must match on all key/value pairs passed in. Users may only match on one value of an array passed in. However, users are sorted based on how many distinct values they match on (most matches first).',
      operationId: 'postUsersMetadataFilters',
      security: [{ explicit_flow: ['basic'] }, { implicit_flow: ['basic'] }],
    },
  })
  .get('/users/nearby', ({ query }) => { throw new Error('Not implemented') }, {
    query: UsersModel.getUsersNearbyQuery,
    response: { 200: 'EndpointGetUsersNearby' },
    detail: {
      tags: ['users'],
      description:
        "Fetch an array of users that are geographically close to a set of coordinates. You can only retrieve users existing within the current access token's bubble.",
      operationId: 'getUsersNearby',
      security: [{ explicit_flow: ['profile_read'] }, { implicit_flow: ['profile_read'] }],
    },
  })
  .post('/users/searches', ({ body }) => { throw new Error('Not implemented') }, {
    body: UsersModel.postUsersSearchesBody,
    response: { 200: 'EndpointPostUsersSearches' },
    detail: {
      tags: ['users'],
      description:
        "Filter and perform a weighted search against user profile fields, CV fields, and metadata by specifying a string to search on for each individual field. By default, results are filtered such that all words in the string must exist, unless you seprate the words with OR. To perform a weighted search (as opposed to filtering), specify the weight (from 0-100) the search algorithm should assign to the field. You can optionally exclude users who you are already in or not in conversations with, exclude users who you previously skipped, or exclude users who you are muting. By doing so, you can effectively customize your own matching algorithm. You can specify geo coordinates to only find users a certain distance away from a specific location, or only find users within a certain distance from the OAuth'ed end-user's last known location. If your app utilizes multiple audience segments, you can specify which audiences you would like to search. You can also limit users to just those who have been recently active. You can also choose to only receive users originating from the current access token's bubble. Only users existing within the current access token's bubble will be matched, and you can only search within a group created by a bubbled user.",
      operationId: 'postUsersSearches',
      security: [{ explicit_flow: ['basic'] }, { implicit_flow: ['basic'] }],
    },
  })
  .get('/users/:ID', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUsersByIDParams,
    response: { 200: 'EndpointGetUsersID' },
    detail: {
      tags: ['users'],
      description:
        "Fetch an array of users. You can only retrieve users existing within the current access token's bubble.",
      operationId: 'getUsersByID',
      security: [{ explicit_flow: ['basic'] }, { implicit_flow: ['basic'] }],
    },
  })
  .get('/users/:ID/groups', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUsersByIDGroupsParams,
    response: { 200: 'EndpointGetUsersIDGroups' },
    detail: {
      tags: ['users'],
      description:
        "You can only retrieve groups that were created by users existing within the current access token's bubble.",
      operationId: 'getUsersByIDGroups',
      security: [{ explicit_flow: ['basic'] }, { implicit_flow: ['basic'] }],
    },
  })
  .get('/users/:ID/groups/messages', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUsersByIDGroupsMessagesParams,
    query: UsersModel.getUsersByIDGroupsMessagesQuery,
    response: { 200: 'EndpointGetUsersIDGroupsMessages' },
    detail: {
      tags: ['users'],
      description:
        "Paginated transcript of group messages authored by an individual user who exists within the current access token's bubble. Messages are sorted oldest to newest.",
      operationId: 'getUsersByIDGroupsMessages',
      security: [{ explicit_flow: ['groups_read'] }, { implicit_flow: ['groups_read'] }],
    },
  })
  .post('/users/:ID/messages', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.postUsersByIDMessagesParams,
    body: UsersModel.postUsersByIDMessagesBody,
    response: { 200: 'EndpointPostUsersIDMessages' },
    detail: {
      tags: ['users'],
      description:
        "Initiate a conversation with a user who exists within the current access token's bubble by sending them an introductory message. If you aren't already in a conversation with them, this endpoint meets them first, and then sends the message. Note that if you aren't in an existing conversation, you still must meet the criteria to meet them, meaning the user must currently be free for you to meet. You will receive an error message unless it is currently free for you to meet the user. You can use the users/{:IDS}/synergies endpoint to first determine if the user isn't already in a conversation with you and is free for you to meet and, if they aren't, how to pay to meet them. If you don't specify a message, it defaults to your custom introductory message defined in your settings.",
      operationId: 'postUsersByIDMessages',
      security: [
        { explicit_flow: ['profile_read', 'conversations_write'] },
        { implicit_flow: ['profile_read', 'conversations_write'] },
      ],
    },
  })
  .get('/users/:ID/metadata', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUsersByIDMetadataParams,
    query: UsersModel.getUsersByIDMetadataQuery,
    response: { 200: 'EndpointGetUsersIDMetadata' },
    detail: {
      tags: ['users'],
      description:
        "Retrieve all key/value pairs attached to the current user that you have access to, so long as the user exists within the current access token's bubble. This includes all public metadata, bubbled metadata that was created by an access token existing within the current bubble, user metadata that was created by you, or private metadata created by you from an access token existing within the current bubble. You will receive an error message unless either the current access token is bubbled, the user is an algorithmic match for you and you have not reached your quota of new introductions for the day, or you have paid to meet them. However, you can always use the /users/metadata/filters endpoint to filter across all users, including those that are unmatched, existing within the current access token's bubble based on preknown metadata key/value pairs.",
      operationId: 'getUsersByIDMetadata',
      security: [{ explicit_flow: ['basic'] }, { implicit_flow: ['basic'] }],
    },
  })
  .post('/users/:ID/metadata', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.postUsersByIDMetadataParams,
    body: UsersModel.postUsersByIDMetadataBody,
    response: { 200: 'EndpointPostUsersIDMetadata' },
    detail: {
      tags: ['users'],
      description:
        "Attach one-to-many key/value pairs of metadata to a user, so long as the user exists within the current access token's bubble. You can set one key at a time, with one or many values. A key is unique for each author/bubble combination. Attaching metadata with an existing key that was previously created by you, from within the same bubble, overwrites the key with the new value or set of values. The privacy setting allows you to specify who will have access to the metadata: Public metadata by anyone using an access token which grants them access to the user; Bubbled metadata by anyone using an access token existing within the current bubble; User metadata by you, so long as you are using an access token which grants you access to the user; Private metadata by you, so long as you are using an access token existing within the current bubble.",
      operationId: 'postUsersByIDMetadata',
      security: [{ explicit_flow: ['basic'] }, { implicit_flow: ['basic'] }],
    },
  })
  .get('/users/:ID/metadata/collections', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUsersByIDMetadataCollectionsParams,
    response: { 200: 'EndpointGetUsersIDMetadataCollections' },
    detail: {
      tags: ['users'],
      description:
        "Retrieve all key/value pairs attached to the current user that you have access to, so long as the user exists within the current access token's bubble. This includes all public metadata, bubbled metadata that was created by an access token existing within the current bubble, user metadata that was created by you, or private metadata created by you from an access token existing within the current bubble. You will receive an error message unless either the current access token is bubbled, the user is an algorithmic match for you and you have not reached your quota of new introductions for the day, or you have paid to meet them. However, you can always use the /users/metadata/filters endpoint to filter across all users, including those that are unmatched, existing within the current access token's bubble based on preknown metadata key/value pairs. Metadata will be grouped by key.",
      operationId: 'getUsersByIDMetadataCollections',
      security: [{ explicit_flow: ['basic'] }, { implicit_flow: ['basic'] }],
    },
  })
  .get('/users/:ID/positions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUsersByIDPositionsParams,
    query: UsersModel.getUsersByIDPositionsQuery,
    response: { 200: 'EndpointGetUsersIDPositions' },
    detail: {
      tags: ['users'],
      description:
        "Retrieve the CV of a user who exists within the current access token's bubble. You will receive an error message unless either the current access token is bubbled, the user is an algorithmic match for you and you have not reached your quota of new introductions for the day, or you have paid to meet them. You can only record CV data to your own account. However, any app that you have OAuth'ed against can do so. By default, you will receive CV data that all apps have recorded for the user. Optionally, you can choose to only receive data that the current access token's bubble has recorded.",
      operationId: 'getUsersByIDPositions',
      security: [{ explicit_flow: ['profile_read'] }, { implicit_flow: ['profile_read'] }],
    },
  })
  .get('/users/:ID/synergies', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUsersByIDSynergiesParams,
    response: { 200: 'EndpointGetUsersIDSynergies' },
    detail: {
      tags: ['users'],
      description:
        "Determine your match relationship with one or more users who exist within the current access token's bubble. Under some conditions, the price to meet the user will be $0. However, if this is not the case, the PayPal URL payment method will be provided along with the price to meet the user. The PayPal API can be leveraged to send payments programatically, provided the parameters passed in remain the same to ensure that the payment is correctly recorded. Once the payment has been recorded via PayPal IPN, the price to meet the user changes to $0. You can then call the users/{:ID}/meet endpoint to meet the user.",
      operationId: 'getUsersByIDSynergies',
      security: [{ explicit_flow: ['profile_read'] }, { implicit_flow: ['profile_read'] }],
    },
  })
  .patch('/users/:ID/synergies', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.patchUsersByIDSynergiesParams,
    body: UsersModel.patchUsersByIDSynergiesBody,
    response: { 200: 'EndpointPatchUsersIDSynergies' },
    detail: {
      tags: ['users'],
      description:
        "Skip, mute or unmute a user you've been matched with. Skipped matches are only presented as algorithmic matches after all other candidates have been exhausted. You cannot be matched with or meet muted users. You can only skip, mute or unmute users existing within the same bubble.",
      operationId: 'patchUsersByIDSynergies',
      security: [{ explicit_flow: ['basic'] }, { implicit_flow: ['basic'] }],
    },
  })
  .get('/users/~', () => { throw new Error('Not implemented') }, {
    response: { 200: 'EndpointGetUsers2' },
    detail: {
      tags: ['users'],
      description:
        "Retrieve the currently OAuth'ed end-user, based on the access token being used, including private information and settings such as their email address.",
      operationId: 'getUsers~',
      security: [{ explicit_flow: ['profile_read'] }, { implicit_flow: ['profile_read'] }],
    },
  })
  .patch('/users/~', ({ body }) => { throw new Error('Not implemented') }, {
    body: UsersModel.patchUsersBody,
    response: { 200: 'EndpointPatchUsers' },
    detail: {
      tags: ['users'],
      description:
        "Update the OAuth'ed end user's account profile. At this time, for anti-spam reasons, restrictions preclude the ability to update email address and some other settings via the API.",
      operationId: 'patchUsers~',
      security: [
        { explicit_flow: ['profile_read', 'profile_write'] },
        { implicit_flow: ['profile_read', 'profile_write'] },
      ],
    },
  })
