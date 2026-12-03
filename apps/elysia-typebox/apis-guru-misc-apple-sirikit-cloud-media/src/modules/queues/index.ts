import { Elysia, t } from 'elysia'
import {
  ConstraintsSchema,
  ContentSchema,
  ContentAttributesSchema,
  ContentIdentifierSchema,
  PlayMediaControlSchema,
  PlayMediaControlActivitySchema,
  PlayMediaControlCommandSetSchema,
  PlayMediaControlSchemeSchema,
  PlayMediaRequestSchema,
  PlayerContextSchema,
  QueueSchema,
  QueueActivityReportEventSchema,
  QueueControlMappingSchema,
  QueueIdentifierSchema,
  QueueInsertPointerSchema,
  QueuePlayPointerSchema,
  UpdateActivityRequestSchema,
  UpdateActivityResponseSchema,
  UserActivitySchema,
} from '../../components/schemas'
import { QueuesModel } from './model'

export const queues = new Elysia()
  .model({
    Constraints: ConstraintsSchema,
    Content: ContentSchema,
    ContentAttributes: ContentAttributesSchema,
    ContentIdentifier: ContentIdentifierSchema,
    PlayMediaControl: PlayMediaControlSchema,
    PlayMediaControlActivity: PlayMediaControlActivitySchema,
    PlayMediaControlCommandSet: PlayMediaControlCommandSetSchema,
    PlayMediaControlScheme: PlayMediaControlSchemeSchema,
    PlayMediaRequest: PlayMediaRequestSchema,
    PlayerContext: PlayerContextSchema,
    Queue: QueueSchema,
    QueueActivityReportEvent: QueueActivityReportEventSchema,
    QueueControlMapping: QueueControlMappingSchema,
    QueueIdentifier: QueueIdentifierSchema,
    QueueInsertPointer: QueueInsertPointerSchema,
    QueuePlayPointer: QueuePlayPointerSchema,
    UpdateActivityRequest: UpdateActivityRequestSchema,
    UpdateActivityResponse: UpdateActivityResponseSchema,
    UserActivity: UserActivitySchema,
  })
  .post('/queues/playMedia', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: QueuesModel.playMediaOnQueueHeaders,
    body: 'PlayMediaRequest',
    response: { 200: 'Queue', 204: t.Void(), 401: t.Void(), 410: t.Void() },
    detail: { tags: ['queues'], summary: 'playMedia', operationId: 'playMediaOnQueue' },
  })
  .post('/queues/updateActivity', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: QueuesModel.updateActivityOnQueueHeaders,
    body: 'UpdateActivityRequest',
    response: {
      200: 'UpdateActivityResponse',
      204: t.Void(),
      401: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: { tags: ['queues'], summary: 'updateActivity', operationId: 'updateActivityOnQueue' },
  })
