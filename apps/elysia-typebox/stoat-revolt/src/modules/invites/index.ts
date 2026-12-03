import { Elysia, t } from 'elysia'
import {
  BotInformationSchema,
  CategorySchema,
  ChannelSchema,
  ErrorSchema,
  FileSchema,
  InviteJoinResponseSchema,
  InviteResponseSchema,
  MetadataSchema,
  OverrideFieldSchema,
  PresenceSchema,
  RelationshipSchema,
  RelationshipStatusSchema,
  RoleSchema,
  ServerSchema,
  SystemMessageChannelsSchema,
  UserSchema,
  UserStatusSchema,
  VoiceInformationSchema,
} from '../../components/schemas'
import { InvitesModel } from './model'

export const invites = new Elysia()
  .model({
    BotInformation: BotInformationSchema,
    Category: CategorySchema,
    Channel: ChannelSchema,
    Error: ErrorSchema,
    File: FileSchema,
    InviteJoinResponse: InviteJoinResponseSchema,
    InviteResponse: InviteResponseSchema,
    Metadata: MetadataSchema,
    OverrideField: OverrideFieldSchema,
    Presence: PresenceSchema,
    Relationship: RelationshipSchema,
    RelationshipStatus: RelationshipStatusSchema,
    Role: RoleSchema,
    Server: ServerSchema,
    SystemMessageChannels: SystemMessageChannelsSchema,
    User: UserSchema,
    UserStatus: UserStatusSchema,
    VoiceInformation: VoiceInformationSchema,
  })
  .get('/invites/:target', ({ params }) => { throw new Error('Not implemented') }, {
    params: InvitesModel.invite_fetch_fetchParams,
    response: { 200: 'InviteResponse', default: 'Error' },
    detail: {
      tags: ['Invites'],
      summary: 'Fetch Invite',
      description: 'Fetch an invite by its id.',
      operationId: 'invite_fetch_fetch',
    },
  })
  .post('/invites/:target', ({ params }) => { throw new Error('Not implemented') }, {
    params: InvitesModel.invite_join_joinParams,
    response: { 200: 'InviteJoinResponse', default: 'Error' },
    detail: {
      tags: ['Invites'],
      summary: 'Join Invite',
      description: 'Join an invite by its ID',
      operationId: 'invite_join_join',
      security: [{ 'Session Token': [] }],
    },
  })
  .delete('/invites/:target', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: InvitesModel.invite_delete_deleteParams,
    headers: InvitesModel.invite_delete_deleteHeaders,
    response: { 204: t.Void(), default: 'Error' },
    detail: {
      tags: ['Invites'],
      summary: 'Delete Invite',
      description: 'Delete an invite by its id.',
      operationId: 'invite_delete_delete',
      security: [{ 'Session Token': [] }],
    },
  })
