import { Hono } from 'hono'
import {
  getMetricsClientFeedbackHandler,
  getMetricsClientFeedbackFeedbackIdHandler,
  getMetricsClientSatisfactionHandler,
  getMetricsCrcHandler,
  getMetricsImHandler,
  getMetricsIssuesZoomroomsHandler,
  getMetricsIssuesZoomroomsZoomroomIdHandler,
  getMetricsMeetingsHandler,
  getMetricsMeetingsMeetingIdHandler,
  getMetricsMeetingsMeetingIdParticipantsHandler,
  getMetricsMeetingsMeetingIdParticipantsQosHandler,
  getMetricsMeetingsMeetingIdParticipantsSatisfactionHandler,
  getMetricsMeetingsMeetingIdParticipantsSharingHandler,
  getMetricsMeetingsMeetingIdParticipantsParticipantIdQosHandler,
  getMetricsWebinarsHandler,
  getMetricsWebinarsWebinarIdHandler,
  getMetricsWebinarsWebinarIdParticipantsHandler,
  getMetricsWebinarsWebinarIdParticipantsQosHandler,
  getMetricsWebinarsWebinarIdParticipantsSatisfactionHandler,
  getMetricsWebinarsWebinarIdParticipantsSharingHandler,
  getMetricsWebinarsWebinarIdParticipantsParticipantIdQosHandler,
  getMetricsZoomroomsHandler,
  getMetricsZoomroomsIssuesHandler,
  getMetricsZoomroomsZoomroomIdHandler,
} from '../routes'

export const metricsHandler = new Hono()
  .get(
    '/metrics/client/feedback',
    getMetricsClientFeedbackHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/metrics/client/feedback/:feedbackId',
    getMetricsClientFeedbackFeedbackIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/metrics/client/satisfaction',
    getMetricsClientSatisfactionHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/metrics/crc',
    getMetricsCrcHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/metrics/im',
    getMetricsImHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/metrics/issues/zoomrooms',
    getMetricsIssuesZoomroomsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/metrics/issues/zoomrooms/:zoomroomId',
    getMetricsIssuesZoomroomsZoomroomIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/metrics/meetings',
    getMetricsMeetingsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/metrics/meetings/:meetingId',
    getMetricsMeetingsMeetingIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/metrics/meetings/:meetingId/participants',
    getMetricsMeetingsMeetingIdParticipantsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/metrics/meetings/:meetingId/participants/qos',
    getMetricsMeetingsMeetingIdParticipantsQosHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/metrics/meetings/:meetingId/participants/satisfaction',
    getMetricsMeetingsMeetingIdParticipantsSatisfactionHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/metrics/meetings/:meetingId/participants/sharing',
    getMetricsMeetingsMeetingIdParticipantsSharingHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/metrics/meetings/:meetingId/participants/:participantId/qos',
    getMetricsMeetingsMeetingIdParticipantsParticipantIdQosHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/metrics/webinars',
    getMetricsWebinarsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/metrics/webinars/:webinarId',
    getMetricsWebinarsWebinarIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/metrics/webinars/:webinarId/participants',
    getMetricsWebinarsWebinarIdParticipantsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/metrics/webinars/:webinarId/participants/qos',
    getMetricsWebinarsWebinarIdParticipantsQosHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/metrics/webinars/:webinarId/participants/satisfaction',
    getMetricsWebinarsWebinarIdParticipantsSatisfactionHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/metrics/webinars/:webinarId/participants/sharing',
    getMetricsWebinarsWebinarIdParticipantsSharingHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/metrics/webinars/:webinarId/participants/:participantId/qos',
    getMetricsWebinarsWebinarIdParticipantsParticipantIdQosHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/metrics/zoomrooms',
    getMetricsZoomroomsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/metrics/zoomrooms/issues',
    getMetricsZoomroomsIssuesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/metrics/zoomrooms/:zoomroomId',
    getMetricsZoomroomsZoomroomIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
