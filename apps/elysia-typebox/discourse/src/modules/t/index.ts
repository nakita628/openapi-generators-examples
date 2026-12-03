import { Elysia, t } from 'elysia'
import { TModel } from './model'

export const t = new Elysia()
  .get('/t/:id/posts.json', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: TModel.getSpecificPostsFromTopicParams,
    headers: TModel.getSpecificPostsFromTopicHeaders,
    body: TModel.getSpecificPostsFromTopicBody,
    response: { 200: TModel.getSpecificPostsFromTopicResponse200 },
    detail: {
      tags: ['Topics'],
      summary: 'Get specific posts from a topic',
      operationId: 'getSpecificPostsFromTopic',
    },
  })
  .post('/t/:id/invite.json', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: TModel.inviteToTopicParams,
    headers: TModel.inviteToTopicHeaders,
    body: TModel.inviteToTopicBody,
    response: { 200: TModel.inviteToTopicResponse200 },
    detail: {
      tags: ['Topics', 'Invites'],
      summary: 'Invite to topic',
      operationId: 'inviteToTopic',
    },
  })
  .post('/t/:id/invite-group.json', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: TModel.inviteGroupToTopicParams,
    headers: TModel.inviteGroupToTopicHeaders,
    body: TModel.inviteGroupToTopicBody,
    response: { 200: TModel.inviteGroupToTopicResponse200 },
    detail: {
      tags: ['Topics', 'Invites'],
      summary: 'Invite group to topic',
      operationId: 'inviteGroupToTopic',
    },
  })
  .put('/t/:id/bookmark.json', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TModel.bookmarkTopicParams,
    headers: TModel.bookmarkTopicHeaders,
    response: { 200: t.Void() },
    detail: { tags: ['Topics'], summary: 'Bookmark topic', operationId: 'bookmarkTopic' },
  })
  .put('/t/:id/status.json', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: TModel.updateTopicStatusParams,
    headers: TModel.updateTopicStatusHeaders,
    body: TModel.updateTopicStatusBody,
    response: { 200: TModel.updateTopicStatusResponse200 },
    detail: {
      tags: ['Topics'],
      summary: 'Update the status of a topic',
      operationId: 'updateTopicStatus',
    },
  })
  .post('/t/:id/notifications.json', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: TModel.setNotificationLevelParams,
    headers: TModel.setNotificationLevelHeaders,
    body: TModel.setNotificationLevelBody,
    response: { 200: TModel.setNotificationLevelResponse200 },
    detail: {
      tags: ['Topics'],
      summary: 'Set notification level',
      operationId: 'setNotificationLevel',
    },
  })
  .put('/t/:id/change-timestamp.json', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: TModel.updateTopicTimestampParams,
    headers: TModel.updateTopicTimestampHeaders,
    body: TModel.updateTopicTimestampBody,
    response: { 200: TModel.updateTopicTimestampResponse200 },
    detail: {
      tags: ['Topics'],
      summary: 'Update topic timestamp',
      operationId: 'updateTopicTimestamp',
    },
  })
  .post('/t/:id/timer.json', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: TModel.createTopicTimerParams,
    headers: TModel.createTopicTimerHeaders,
    body: TModel.createTopicTimerBody,
    response: { 200: TModel.createTopicTimerResponse200 },
    detail: { tags: ['Topics'], summary: 'Create topic timer', operationId: 'createTopicTimer' },
  })
