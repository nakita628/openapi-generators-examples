import { Elysia, t } from 'elysia'
import {
  AttachmentSchema,
  CommandSchema,
  ContactSchema,
  LocationSchema,
  MenuItemSchema,
  MenuValueSchema,
  NotificationConfigSchema,
  TimelineItemSchema,
} from '../../components/schemas'
import { TimelineModel } from './model'

export const timeline = new Elysia()
  .model({
    Attachment: AttachmentSchema,
    Command: CommandSchema,
    Contact: ContactSchema,
    Location: LocationSchema,
    MenuItem: MenuItemSchema,
    MenuValue: MenuValueSchema,
    NotificationConfig: NotificationConfigSchema,
    TimelineItem: TimelineItemSchema,
  })
  .get('/timeline', ({ query }) => { throw new Error('Not implemented') }, {
    query: TimelineModel.mirrorTimelineListQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['timeline'],
      description: 'Retrieves a list of timeline items for the authenticated user.',
      operationId: 'mirror.timeline.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/glass.location'],
          Oauth2c: ['https://www.googleapis.com/auth/glass.location'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/glass.timeline'],
          Oauth2c: ['https://www.googleapis.com/auth/glass.timeline'],
        },
      ],
    },
  })
  .post('/timeline', ({ query }) => { throw new Error('Not implemented') }, {
    query: TimelineModel.mirrorTimelineInsertQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['timeline'],
      description: 'Inserts a new item into the timeline.',
      operationId: 'mirror.timeline.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/glass.location'],
          Oauth2c: ['https://www.googleapis.com/auth/glass.location'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/glass.timeline'],
          Oauth2c: ['https://www.googleapis.com/auth/glass.timeline'],
        },
      ],
    },
  })
  .get('/timeline/:itemId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TimelineModel.mirrorTimelineGetParams,
    query: TimelineModel.mirrorTimelineGetQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['timeline'],
      description: 'Gets a single timeline item by ID.',
      operationId: 'mirror.timeline.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/glass.location'],
          Oauth2c: ['https://www.googleapis.com/auth/glass.location'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/glass.timeline'],
          Oauth2c: ['https://www.googleapis.com/auth/glass.timeline'],
        },
      ],
    },
  })
  .put('/timeline/:itemId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TimelineModel.mirrorTimelineUpdateParams,
    query: TimelineModel.mirrorTimelineUpdateQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['timeline'],
      description: 'Updates a timeline item in place.',
      operationId: 'mirror.timeline.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/glass.location'],
          Oauth2c: ['https://www.googleapis.com/auth/glass.location'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/glass.timeline'],
          Oauth2c: ['https://www.googleapis.com/auth/glass.timeline'],
        },
      ],
    },
  })
  .delete('/timeline/:itemId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TimelineModel.mirrorTimelineDeleteParams,
    query: TimelineModel.mirrorTimelineDeleteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['timeline'],
      description: 'Deletes a timeline item.',
      operationId: 'mirror.timeline.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/glass.location'],
          Oauth2c: ['https://www.googleapis.com/auth/glass.location'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/glass.timeline'],
          Oauth2c: ['https://www.googleapis.com/auth/glass.timeline'],
        },
      ],
    },
  })
  .patch('/timeline/:itemId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: TimelineModel.mirrorTimelinePatchParams,
    query: TimelineModel.mirrorTimelinePatchQuery,
    body: 'TimelineItem',
    response: { 200: t.Void() },
    detail: {
      tags: ['timeline'],
      description: 'Updates a timeline item in place. This method supports patch semantics.',
      operationId: 'mirror.timeline.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/glass.location'],
          Oauth2c: ['https://www.googleapis.com/auth/glass.location'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/glass.timeline'],
          Oauth2c: ['https://www.googleapis.com/auth/glass.timeline'],
        },
      ],
    },
  })
  .get('/timeline/:itemId/attachments', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TimelineModel.mirrorTimelineAttachmentsListParams,
    query: TimelineModel.mirrorTimelineAttachmentsListQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['timeline'],
      description: 'Returns a list of attachments for a timeline item.',
      operationId: 'mirror.timeline.attachments.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/glass.timeline'],
          Oauth2c: ['https://www.googleapis.com/auth/glass.timeline'],
        },
      ],
    },
  })
  .post('/timeline/:itemId/attachments', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TimelineModel.mirrorTimelineAttachmentsInsertParams,
    query: TimelineModel.mirrorTimelineAttachmentsInsertQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['timeline'],
      description: 'Adds a new attachment to a timeline item.',
      operationId: 'mirror.timeline.attachments.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/glass.timeline'],
          Oauth2c: ['https://www.googleapis.com/auth/glass.timeline'],
        },
      ],
    },
  })
  .get('/timeline/:itemId/attachments/:attachmentId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TimelineModel.mirrorTimelineAttachmentsGetParams,
    query: TimelineModel.mirrorTimelineAttachmentsGetQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['timeline'],
      description: 'Retrieves an attachment on a timeline item by item ID and attachment ID.',
      operationId: 'mirror.timeline.attachments.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/glass.timeline'],
          Oauth2c: ['https://www.googleapis.com/auth/glass.timeline'],
        },
      ],
    },
  })
  .delete('/timeline/:itemId/attachments/:attachmentId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TimelineModel.mirrorTimelineAttachmentsDeleteParams,
    query: TimelineModel.mirrorTimelineAttachmentsDeleteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['timeline'],
      description: 'Deletes an attachment from a timeline item.',
      operationId: 'mirror.timeline.attachments.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/glass.timeline'],
          Oauth2c: ['https://www.googleapis.com/auth/glass.timeline'],
        },
      ],
    },
  })
