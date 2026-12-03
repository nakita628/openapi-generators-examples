import { Elysia, t } from 'elysia'
import {
  BotSchema,
  BotInformationSchema,
  BotWithUserResponseSchema,
  DataCreateBotSchema,
  DataEditBotSchema,
  DiscoverRequestSchema,
  DiscoverRequestStatusSchema,
  DiscoverRequestTypeSchema,
  ErrorSchema,
  FetchBotResponseSchema,
  FieldsBotSchema,
  FileSchema,
  InviteBotDestinationSchema,
  MetadataSchema,
  OwnedBotsResponseSchema,
  PresenceSchema,
  PublicBotSchema,
  RelationshipSchema,
  RelationshipStatusSchema,
  UserSchema,
  UserStatusSchema,
} from '../../components/schemas'
import { BotsModel } from './model'

export const bots = new Elysia()
  .model({
    Bot: BotSchema,
    BotInformation: BotInformationSchema,
    BotWithUserResponse: BotWithUserResponseSchema,
    DataCreateBot: DataCreateBotSchema,
    DataEditBot: DataEditBotSchema,
    DiscoverRequest: DiscoverRequestSchema,
    DiscoverRequestStatus: DiscoverRequestStatusSchema,
    DiscoverRequestType: DiscoverRequestTypeSchema,
    Error: ErrorSchema,
    FetchBotResponse: FetchBotResponseSchema,
    FieldsBot: FieldsBotSchema,
    File: FileSchema,
    InviteBotDestination: InviteBotDestinationSchema,
    Metadata: MetadataSchema,
    OwnedBotsResponse: OwnedBotsResponseSchema,
    Presence: PresenceSchema,
    PublicBot: PublicBotSchema,
    Relationship: RelationshipSchema,
    RelationshipStatus: RelationshipStatusSchema,
    User: UserSchema,
    UserStatus: UserStatusSchema,
  })
  .post('/bots/create', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DataCreateBot',
    response: { 200: 'BotWithUserResponse', default: 'Error' },
    detail: {
      tags: ['Bots'],
      summary: 'Create Bot',
      description: 'Create a new Revolt bot.',
      operationId: 'create_create_bot',
      security: [{ 'Session Token': [] }],
    },
  })
  .get('/bots/:bot_id/invite', ({ params }) => { throw new Error('Not implemented') }, {
    params: BotsModel.fetch_public_fetch_public_botParams,
    response: { 200: 'PublicBot', default: 'Error' },
    detail: {
      tags: ['Bots'],
      summary: 'Fetch Public Bot',
      description: 'Fetch details of a public (or owned) bot by its id.',
      operationId: 'fetch_public_fetch_public_bot',
      security: [{ 'Session Token': [] }],
    },
  })
  .post('/bots/:bot_id/invite', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: BotsModel.invite_invite_botParams,
    query: BotsModel.invite_invite_botQuery,
    headers: BotsModel.invite_invite_botHeaders,
    body: 'InviteBotDestination',
    response: { 204: t.Void(), default: 'Error' },
    detail: {
      tags: ['Bots'],
      summary: 'Invite Bot',
      description: 'Invite a bot to a server or group by its id.`',
      operationId: 'invite_invite_bot',
      security: [{ 'Session Token': [] }],
    },
  })
  .get('/bots/:bot_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: BotsModel.fetch_fetch_botParams,
    response: { 200: 'FetchBotResponse', default: 'Error' },
    detail: {
      tags: ['Bots'],
      summary: 'Fetch Bot',
      description: 'Fetch details of a bot you own by its id.',
      operationId: 'fetch_fetch_bot',
      security: [{ 'Session Token': [] }],
    },
  })
  .delete('/bots/:bot_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: BotsModel.delete_delete_botParams,
    response: { 204: t.Void(), default: 'Error' },
    detail: {
      tags: ['Bots'],
      summary: 'Delete Bot',
      description: 'Delete a bot by its id.',
      operationId: 'delete_delete_bot',
      security: [{ 'Session Token': [] }, { 'Session Token': [] }, { 'Valid MFA Ticket': [] }],
    },
  })
  .patch('/bots/:bot_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: BotsModel.edit_edit_botParams,
    body: 'DataEditBot',
    response: { 200: 'BotWithUserResponse', default: 'Error' },
    detail: {
      tags: ['Bots'],
      summary: 'Edit Bot',
      description: 'Edit bot details by its id.',
      operationId: 'edit_edit_bot',
      security: [{ 'Session Token': [] }],
    },
  })
  .get('/bots/@me', () => { throw new Error('Not implemented') }, {
    response: { 200: 'OwnedBotsResponse', default: 'Error' },
    detail: {
      tags: ['Bots'],
      summary: 'Fetch Owned Bots',
      description: 'Fetch all of the bots that you have control over.',
      operationId: 'fetch_owned_fetch_owned_bots',
      security: [{ 'Session Token': [] }],
    },
  })
  .get('/bots/:bot_id/discover', ({ params }) => { throw new Error('Not implemented') }, {
    params: BotsModel.discover_discover_get_bot_discover_get_botParams,
    response: { 200: 'DiscoverRequest', default: 'Error' },
    detail: {
      tags: ['Discover'],
      summary: 'Get Discover request status',
      description:
        'Fetches the status of your Discover request. If it has been approved or denied, the reason will be provided (if applicable). This endpoint is ONLY USEFUL in production on stoat.chat/app .',
      operationId: 'discover_discover_get_bot_discover_get_bot',
      security: [{ 'Session Token': [] }],
    },
  })
  .put('/bots/:bot_id/discover', ({ params }) => { throw new Error('Not implemented') }, {
    params: BotsModel.discover_discover_add_bot_discover_add_botParams,
    response: { 204: t.Void(), default: 'Error' },
    detail: {
      tags: ['Discover'],
      summary: 'Add bot to Discover',
      description:
        'This puts your bot into the Discover request queue. This endpoint is ONLY USEFUL in production on stoat.chat/app .',
      operationId: 'discover_discover_add_bot_discover_add_bot',
      security: [{ 'Session Token': [] }],
    },
  })
  .delete('/bots/:bot_id/discover', ({ params }) => { throw new Error('Not implemented') }, {
    params: BotsModel.discover_discover_remove_bot_discover_remove_botParams,
    response: { 204: t.Void(), default: 'Error' },
    detail: {
      tags: ['Discover'],
      summary: 'Delete Discover request',
      description:
        'This cannot be used if your request is no longer in the queue (ie approved or rejected). If you wish to reapply after a rejection, submit another POST. This endpoint is ONLY USEFUL in production on stoat.chat/app .',
      operationId: 'discover_discover_remove_bot_discover_remove_bot',
      security: [{ 'Session Token': [] }],
    },
  })
