import { Elysia, t } from 'elysia'
import {
  ChannelStreamScheduleSegmentSchema,
  CreateChannelStreamScheduleSegmentBodySchema,
  CreateChannelStreamScheduleSegmentResponseSchema,
  GetChannelStreamScheduleResponseSchema,
  UpdateChannelStreamScheduleSegmentBodySchema,
  UpdateChannelStreamScheduleSegmentResponseSchema,
} from '../../components/schemas'
import { ScheduleModel } from './model'

export const schedule = new Elysia()
  .model({
    ChannelStreamScheduleSegment: ChannelStreamScheduleSegmentSchema,
    CreateChannelStreamScheduleSegmentBody: CreateChannelStreamScheduleSegmentBodySchema,
    CreateChannelStreamScheduleSegmentResponse: CreateChannelStreamScheduleSegmentResponseSchema,
    GetChannelStreamScheduleResponse: GetChannelStreamScheduleResponseSchema,
    UpdateChannelStreamScheduleSegmentBody: UpdateChannelStreamScheduleSegmentBodySchema,
    UpdateChannelStreamScheduleSegmentResponse: UpdateChannelStreamScheduleSegmentResponseSchema,
  })
  .get('/schedule', ({ query }) => { throw new Error('Not implemented') }, {
    query: ScheduleModel.getChannelStreamScheduleQuery,
    response: {
      200: 'GetChannelStreamScheduleResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Schedule'],
      summary: 'Gets the broadcaster’s streaming schedule.',
      description:
        'Gets the broadcaster’s streaming schedule. You can get the entire schedule or specific segments of the schedule. [Learn More](https://help.twitch.tv/s/article/channel-page-setup#Schedule)\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens).',
      operationId: 'get-channel-stream-schedule',
      security: [{ twitch_auth: [] }],
    },
  })
  .get('/schedule/icalendar', ({ query }) => { throw new Error('Not implemented') }, {
    query: ScheduleModel.getChannelIcalendarQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Schedule'],
      summary: 'Gets the broadcaster’s streaming schedule as an iCalendar.',
      description:
        'Gets the broadcaster’s streaming schedule as an [iCalendar](https://datatracker.ietf.org/doc/html/rfc5545).\n\n__Authorization:__\n\nThe Client-Id and Authorization headers are not required.\n\n__Response Body:__\n\nThe response body contains the iCalendar data (see [RFC5545](https://datatracker.ietf.org/doc/html/rfc5545)).\n\nThe Content-Type response header is set to `text/calendar`.',
      operationId: 'get-channel-icalendar',
    },
  })
  .patch('/schedule/settings', ({ query }) => { throw new Error('Not implemented') }, {
    query: ScheduleModel.updateChannelStreamScheduleQuery,
    response: { 204: t.Void(), 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Schedule'],
      summary: 'Updates the broadcaster’s schedule settings, such as scheduling a vacation.',
      description:
        'Updates the broadcaster’s schedule settings, such as scheduling a vacation.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:manage:schedule** scope.',
      operationId: 'update-channel-stream-schedule',
      security: [{ twitch_auth: ['channel:manage:schedule'] }],
    },
  })
  .post('/schedule/segment', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ScheduleModel.createChannelStreamScheduleSegmentQuery,
    body: 'CreateChannelStreamScheduleSegmentBody',
    response: {
      200: 'CreateChannelStreamScheduleSegmentResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
    },
    detail: {
      tags: ['Schedule'],
      summary: 'Adds a single or recurring broadcast to the broadcaster’s streaming schedule.',
      description:
        'Adds a single or recurring broadcast to the broadcaster’s streaming schedule. For information about scheduling broadcasts, see [Stream Schedule](https://help.twitch.tv/s/article/channel-page-setup#Schedule).\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:manage:schedule** scope.',
      operationId: 'create-channel-stream-schedule-segment',
      security: [{ twitch_auth: ['channel:manage:schedule'] }],
    },
  })
  .delete('/schedule/segment', ({ query }) => { throw new Error('Not implemented') }, {
    query: ScheduleModel.deleteChannelStreamScheduleSegmentQuery,
    response: { 204: t.Void(), 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Schedule'],
      summary: 'Deletes a broadcast from the broadcaster’s streaming schedule.',
      description:
        'Removes a broadcast segment from the broadcaster’s streaming schedule.\n\n**NOTE**: For recurring segments, removing a segment removes all segments in the recurring schedule.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:manage:schedule** scope.',
      operationId: 'delete-channel-stream-schedule-segment',
      security: [{ twitch_auth: ['channel:manage:schedule'] }],
    },
  })
  .patch('/schedule/segment', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ScheduleModel.updateChannelStreamScheduleSegmentQuery,
    body: 'UpdateChannelStreamScheduleSegmentBody',
    response: {
      200: 'UpdateChannelStreamScheduleSegmentResponse',
      400: t.Void(),
      401: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Schedule'],
      summary: 'Updates a scheduled broadcast segment.',
      description:
        'Updates a scheduled broadcast segment.\n\nFor recurring segments, updating a segment’s title, category, duration, and timezone, changes all segments in the recurring schedule, not just the specified segment.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:manage:schedule** scope.',
      operationId: 'update-channel-stream-schedule-segment',
      security: [{ twitch_auth: ['channel:manage:schedule'] }],
    },
  })
