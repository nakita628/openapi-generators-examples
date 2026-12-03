import { Elysia } from 'elysia'
import { ScheduleModel } from './model'

export const schedule = new Elysia()
  .get('/schedule/:schedule-id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ScheduleModel.getScheduleByIdParams,
    response: {
      200: ScheduleModel.getScheduleByIdResponse200,
      default: ScheduleModel.getScheduleByIdResponsedefault,
    },
    detail: {
      tags: ['Schedule'],
      summary:
        'Get a schedule by ID. Available only on schedules associated with GitHub OAuth or Bitbucket Cloud pipeline definitions.',
      description:
        '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\nGet a schedule by id.',
      operationId: 'getScheduleById',
    },
  })
  .delete('/schedule/:schedule-id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ScheduleModel.deleteScheduleByIdParams,
    response: {
      200: ScheduleModel.deleteScheduleByIdResponse200,
      default: ScheduleModel.deleteScheduleByIdResponsedefault,
    },
    detail: {
      tags: ['Schedule'],
      summary: 'Delete a schedule',
      description:
        '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\nDeletes a schedule by ID. Available only on schedules associated with GitHub OAuth or Bitbucket Cloud pipeline definitions.',
      operationId: 'deleteScheduleById',
    },
  })
  .patch('/schedule/:schedule-id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ScheduleModel.updateScheduleParams,
    body: ScheduleModel.updateScheduleBody,
    response: {
      200: ScheduleModel.updateScheduleResponse200,
      default: ScheduleModel.updateScheduleResponsedefault,
    },
    detail: {
      tags: ['Schedule'],
      summary: 'Update a schedule',
      description:
        '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\nUpdates a schedule and returns the updated schedule. Available only on schedules associated with GitHub OAuth or Bitbucket Cloud pipeline definitions. To update schedule triggers for GitHub App pipeline definitions, use the [Update trigger](https://circleci.com/docs/api/v2/index.html#tag/Trigger/operation/updateTrigger) endpoint.',
      operationId: 'updateSchedule',
    },
  })
