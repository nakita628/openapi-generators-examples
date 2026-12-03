import { Elysia, t } from 'elysia'
import {
  ActivitySchema,
  CustomOrPostActivitySchema,
  IdentitySchema,
  MemberSchema,
  MemberAndIdentitySchema,
  NoteSchema,
  PostActivitySchema,
} from '../../components/schemas'
import { MembersModel } from './model'

export const members = new Elysia()
  .model({
    Activity: ActivitySchema,
    CustomOrPostActivity: CustomOrPostActivitySchema,
    Identity: IdentitySchema,
    Member: MemberSchema,
    MemberAndIdentity: MemberAndIdentitySchema,
    Note: NoteSchema,
    PostActivity: PostActivitySchema,
  })
  .get('/:workspace_slug/members', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MembersModel.getByWorkspace_slugMembersParams,
    query: MembersModel.getByWorkspace_slugMembersQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Members'],
      summary: 'List members in a workspace',
      operationId: 'getByWorkspace_slugMembers',
      security: [{ bearer: [] }],
    },
  })
  .post('/:workspace_slug/members', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MembersModel.postByWorkspace_slugMembersParams,
    body: 'MemberAndIdentity',
    response: { 200: t.Void(), 201: t.Void(), 403: t.Void(), 422: t.Void() },
    detail: {
      tags: ['Members'],
      summary: 'Create or update a member',
      description:
        "This method is useful when you know a member's identity in another system and want to create or update the corresponding Orbit member. Identities can be specified in the identity object or member attributes like member.github. If no member exists, a new member will be created and linked to any provided identities.",
      operationId: 'postByWorkspace_slugMembers',
      security: [{ bearer: [] }],
    },
  })
  .get('/:workspace_slug/members/find', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MembersModel.getByWorkspace_slugMembersFindParams,
    query: MembersModel.getByWorkspace_slugMembersFindQuery,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Members'],
      summary: 'Find a member by an identity',
      description:
        'Provide a source and one of username/uid/email params to return a member with that identity, if one exists. Common values for source include github, twitter, and email.',
      operationId: 'getByWorkspace_slugMembersFind',
      security: [{ bearer: [] }],
    },
  })
  .get('/:workspace_slug/members/:member_slug', ({ params }) => { throw new Error('Not implemented') }, {
    params: MembersModel.getByWorkspace_slugMembersByMember_slugParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Members'],
      summary: 'Get a member',
      operationId: 'getByWorkspace_slugMembersByMember_slug',
      security: [{ bearer: [] }],
    },
  })
  .put('/:workspace_slug/members/:member_slug', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MembersModel.putByWorkspace_slugMembersByMember_slugParams,
    body: 'Member',
    response: { 204: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Members'],
      summary: 'Update a member',
      operationId: 'putByWorkspace_slugMembersByMember_slug',
      security: [{ bearer: [] }],
    },
  })
  .delete('/:workspace_slug/members/:member_slug', ({ params }) => { throw new Error('Not implemented') }, {
    params: MembersModel.deleteByWorkspace_slugMembersByMember_slugParams,
    response: { 204: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Members'],
      summary: 'Delete a member',
      operationId: 'deleteByWorkspace_slugMembersByMember_slug',
      security: [{ bearer: [] }],
    },
  })
  .get('/:workspace_slug/members/:member_slug/activities', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MembersModel.getByWorkspace_slugMembersByMember_slugActivitiesParams,
    query: MembersModel.getByWorkspace_slugMembersByMember_slugActivitiesQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Activities'],
      summary: 'List activities for a member',
      operationId: 'getByWorkspace_slugMembersByMember_slugActivities',
      security: [{ bearer: [] }],
    },
  })
  .post('/:workspace_slug/members/:member_slug/activities', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MembersModel.postByWorkspace_slugMembersByMember_slugActivitiesParams,
    body: 'CustomOrPostActivity',
    response: { 201: t.Void(), 403: t.Void(), 422: t.Void() },
    detail: {
      tags: ['Activities'],
      summary: 'Create a Custom or a Content activity for a member',
      operationId: 'postByWorkspace_slugMembersByMember_slugActivities',
      security: [{ bearer: [] }],
    },
  })
  .put('/:workspace_slug/members/:member_slug/activities/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MembersModel.putByWorkspace_slugMembersByMember_slugActivitiesByIdParams,
    body: 'Activity',
    response: { 204: t.Void(), 403: t.Void(), 422: t.Void() },
    detail: {
      tags: ['Activities'],
      summary: 'Update a custom activity for a member',
      operationId: 'putByWorkspace_slugMembersByMember_slugActivitiesById',
      security: [{ bearer: [] }],
    },
  })
  .delete('/:workspace_slug/members/:member_slug/activities/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: MembersModel.deleteByWorkspace_slugMembersByMember_slugActivitiesByIdParams,
    response: { 204: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Activities'],
      summary: 'Delete a post activity',
      operationId: 'deleteByWorkspace_slugMembersByMember_slugActivitiesById',
      security: [{ bearer: [] }],
    },
  })
  .post('/:workspace_slug/members/:member_slug/identities', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MembersModel.postByWorkspace_slugMembersByMember_slugIdentitiesParams,
    body: 'Identity',
    response: { 201: t.Void(), 403: t.Void(), 422: t.Void() },
    detail: {
      tags: ['Members'],
      summary: 'Add identity to a member',
      operationId: 'postByWorkspace_slugMembersByMember_slugIdentities',
      security: [{ bearer: [] }],
    },
  })
  .delete('/:workspace_slug/members/:member_slug/identities', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MembersModel.deleteByWorkspace_slugMembersByMember_slugIdentitiesParams,
    body: 'Identity',
    response: { 204: t.Void(), 403: t.Void(), 422: t.Void() },
    detail: {
      tags: ['Members'],
      summary: 'Remove identity from a member',
      operationId: 'deleteByWorkspace_slugMembersByMember_slugIdentities',
      security: [{ bearer: [] }],
    },
  })
  .get('/:workspace_slug/members/:member_slug/notes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MembersModel.getByWorkspace_slugMembersByMember_slugNotesParams,
    query: MembersModel.getByWorkspace_slugMembersByMember_slugNotesQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Notes'],
      summary: "Get the member's notes",
      operationId: 'getByWorkspace_slugMembersByMember_slugNotes',
      security: [{ bearer: [] }],
    },
  })
  .post('/:workspace_slug/members/:member_slug/notes', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MembersModel.postByWorkspace_slugMembersByMember_slugNotesParams,
    body: 'Note',
    response: { 201: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Notes'],
      summary: 'Create a note',
      operationId: 'postByWorkspace_slugMembersByMember_slugNotes',
      security: [{ bearer: [] }],
    },
  })
  .put('/:workspace_slug/members/:member_slug/notes/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MembersModel.putByWorkspace_slugMembersByMember_slugNotesByIdParams,
    body: 'Note',
    response: { 204: t.Void() },
    detail: {
      tags: ['Notes'],
      summary: 'Update a note',
      operationId: 'putByWorkspace_slugMembersByMember_slugNotesById',
      security: [{ bearer: [] }],
    },
  })
