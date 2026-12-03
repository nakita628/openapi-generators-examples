import { Elysia, t } from 'elysia'
import { LegacyErrorSchema } from '../../components/schemas'
import { GroupsModel } from './model'

export const groups = new Elysia()
  .model({ LegacyError: LegacyErrorSchema })
  .get('/groups', ({ query }) => { throw new Error('Not implemented') }, {
    query: GroupsModel.get_groupsQuery,
    response: { 200: t.Void() },
    detail: { tags: ['Groups\\Essentials'], summary: 'Get all groups', operationId: 'get_groups' },
  })
  .post('/groups', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 400: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Groups\\Essentials'],
      summary: 'Create a group',
      operationId: 'create_group',
      security: [{ oauth2: ['create'] }],
    },
  })
  .get('/groups/:group_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.get_groupParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Groups\\Essentials'],
      summary: 'Get a specific group',
      operationId: 'get_group',
    },
  })
  .delete('/groups/:group_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.delete_groupParams,
    response: { 204: t.Void(), 403: 'LegacyError' },
    detail: {
      tags: ['Groups\\Essentials'],
      summary: 'Delete a group',
      operationId: 'delete_group',
      security: [{ oauth2: ['delete'] }],
    },
  })
  .get('/groups/:group_id/users', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.get_group_membersParams,
    query: GroupsModel.get_group_membersQuery,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Groups\\Users'],
      summary: 'Get all the members of a group',
      operationId: 'get_group_members',
    },
  })
  .get('/groups/:group_id/videos', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.get_group_videosParams,
    query: GroupsModel.get_group_videosQuery,
    response: { 200: t.Void(), 304: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Groups\\Videos'],
      summary: 'Get all the videos in a group',
      operationId: 'get_group_videos',
    },
  })
  .get('/groups/:group_id/videos/:video_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.get_group_videoParams,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Groups\\Videos'],
      summary: 'Get a specific video in a group',
      description: 'Check if a group has a video.',
      operationId: 'get_group_video',
    },
  })
  .put('/groups/:group_id/videos/:video_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.add_video_to_groupParams,
    response: { 200: t.Void(), 202: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Groups\\Videos'],
      summary: 'Add a video to a group',
      operationId: 'add_video_to_group',
      security: [{ oauth2: ['edit'] }],
    },
  })
  .delete('/groups/:group_id/videos/:video_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.delete_video_from_groupParams,
    response: { 204: t.Void(), 403: 'LegacyError' },
    detail: {
      tags: ['Groups\\Videos'],
      summary: 'Remove a video from a group',
      operationId: 'delete_video_from_group',
      security: [{ oauth2: ['edit'] }],
    },
  })
