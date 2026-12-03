import { Elysia, t } from 'elysia'
import {
  ActivitySchema,
  ActivityAndIdentitySchema,
  ActivityWithMemberSchema,
  IdentitySchema,
  MemberSchema,
  PostActivitySchema,
  PostActivityWithMemberSchema,
} from '../../components/schemas'
import { ActivitiesModel } from './model'

export const activities = new Elysia()
  .model({
    Activity: ActivitySchema,
    ActivityAndIdentity: ActivityAndIdentitySchema,
    ActivityWithMember: ActivityWithMemberSchema,
    Identity: IdentitySchema,
    Member: MemberSchema,
    PostActivity: PostActivitySchema,
    PostActivityWithMember: PostActivityWithMemberSchema,
  })
  .get('/:workspace_slug/activities', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ActivitiesModel.getByWorkspace_slugActivitiesParams,
    query: ActivitiesModel.getByWorkspace_slugActivitiesQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Activities'],
      summary: 'List activities for a workspace',
      operationId: 'getByWorkspace_slugActivities',
      security: [{ bearer: [] }],
    },
  })
  .post('/:workspace_slug/activities', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ActivitiesModel.postByWorkspace_slugActivitiesParams,
    body: 'ActivityAndIdentity',
    response: { 201: t.Void(), 403: t.Void(), 422: t.Void() },
    detail: {
      tags: ['Activities'],
      summary: 'Create a Custom or a Content activity for a new or existing member',
      description:
        'Use this method when you know an identity of the member (github, email, twitter, etc.) but not their Orbit ID. Pass fields in the member object to update the member in addition to creating the activity.',
      operationId: 'postByWorkspace_slugActivities',
      security: [{ bearer: [] }],
    },
  })
  .get('/:workspace_slug/activities/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ActivitiesModel.getByWorkspace_slugActivitiesByIdParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Activities'],
      summary: 'Get an activity in the workspace',
      operationId: 'getByWorkspace_slugActivitiesById',
      security: [{ bearer: [] }],
    },
  })
