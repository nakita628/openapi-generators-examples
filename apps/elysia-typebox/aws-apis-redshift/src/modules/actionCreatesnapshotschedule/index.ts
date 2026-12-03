import { Elysia, t } from 'elysia'
import { StringSchema, TagSchema } from '../../components/schemas'
import { ActionCreatesnapshotscheduleModel } from './model'

export const actionCreatesnapshotschedule = new Elysia()
  .model({ String: StringSchema, Tag: TagSchema })
  .get('/#Action=CreateSnapshotSchedule', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatesnapshotscheduleModel.GET_CreateSnapshotScheduleQuery,
    headers: ActionCreatesnapshotscheduleModel.GET_CreateSnapshotScheduleHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Create a snapshot schedule that can be associated to a cluster and which overrides the default system backup schedule. ',
      operationId: 'GET_CreateSnapshotSchedule',
    },
  })
  .post('/#Action=CreateSnapshotSchedule', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatesnapshotscheduleModel.POST_CreateSnapshotScheduleQuery,
    headers: ActionCreatesnapshotscheduleModel.POST_CreateSnapshotScheduleHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Create a snapshot schedule that can be associated to a cluster and which overrides the default system backup schedule. ',
      operationId: 'POST_CreateSnapshotSchedule',
    },
  })
