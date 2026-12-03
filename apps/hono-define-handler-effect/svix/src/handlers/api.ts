import { Hono } from 'hono'
import {
  getApiV1HealthPingHandler,
  headApiV1HealthPingHandler,
  getApiV1HealthHandler,
  headApiV1HealthHandler,
  postApiV1AuthLogoutHandler,
  postApiV1AuthAppPortalAccessAppIdHandler,
  getApiV1AppHandler,
  postApiV1AppHandler,
  getApiV1AppAppIdHandler,
  putApiV1AppAppIdHandler,
  deleteApiV1AppAppIdHandler,
  patchApiV1AppAppIdHandler,
  getApiV1AppAppIdEndpointHandler,
  postApiV1AppAppIdEndpointHandler,
  getApiV1AppAppIdEndpointEndpointIdHandler,
  putApiV1AppAppIdEndpointEndpointIdHandler,
  deleteApiV1AppAppIdEndpointEndpointIdHandler,
  patchApiV1AppAppIdEndpointEndpointIdHandler,
  getApiV1AppAppIdEndpointEndpointIdSecretHandler,
  postApiV1AppAppIdEndpointEndpointIdSecretRotateHandler,
  getApiV1AppAppIdEndpointEndpointIdStatsHandler,
  postApiV1AppAppIdEndpointEndpointIdSendExampleHandler,
  postApiV1AppAppIdEndpointEndpointIdRecoverHandler,
  getApiV1AppAppIdEndpointEndpointIdHeadersHandler,
  putApiV1AppAppIdEndpointEndpointIdHeadersHandler,
  patchApiV1AppAppIdEndpointEndpointIdHeadersHandler,
  getApiV1EventTypeHandler,
  postApiV1EventTypeHandler,
  getApiV1EventTypeEventTypeNameHandler,
  putApiV1EventTypeEventTypeNameHandler,
  deleteApiV1EventTypeEventTypeNameHandler,
  patchApiV1EventTypeEventTypeNameHandler,
  getApiV1AppAppIdMsgHandler,
  postApiV1AppAppIdMsgHandler,
  getApiV1AppAppIdMsgMsgIdHandler,
  deleteApiV1AppAppIdMsgMsgIdContentHandler,
  postApiV1AppAppIdMsgBulkExpungeHandler,
  getApiV1AppAppIdMsgMsgIdAttemptAttemptIdHandler,
  deleteApiV1AppAppIdMsgMsgIdAttemptAttemptIdContentHandler,
  getApiV1AppAppIdMsgMsgIdEndpointHandler,
  postApiV1AppAppIdMsgMsgIdEndpointEndpointIdResendHandler,
  getApiV1AppAppIdEndpointEndpointIdMsgHandler,
  getApiV1AppAppIdAttemptEndpointEndpointIdHandler,
  getApiV1AppAppIdAttemptMsgMsgIdHandler,
} from '../routes'

export const apiHandler = new Hono()
  .get(
    '/api/v1/health/ping',
    getApiV1HealthPingHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .on(
    'HEAD',
    '/api/v1/health/ping',
    headApiV1HealthPingHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/health',
    getApiV1HealthHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .on(
    'HEAD',
    '/api/v1/health',
    headApiV1HealthHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/auth/logout',
    postApiV1AuthLogoutHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/auth/app-portal-access/:app_id',
    postApiV1AuthAppPortalAccessAppIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/app',
    getApiV1AppHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/app',
    postApiV1AppHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/app/:app_id',
    getApiV1AppAppIdHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/app/:app_id',
    putApiV1AppAppIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/app/:app_id',
    deleteApiV1AppAppIdHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v1/app/:app_id',
    patchApiV1AppAppIdHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/app/:app_id/endpoint',
    getApiV1AppAppIdEndpointHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/app/:app_id/endpoint',
    postApiV1AppAppIdEndpointHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/app/:app_id/endpoint/:endpoint_id',
    getApiV1AppAppIdEndpointEndpointIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/app/:app_id/endpoint/:endpoint_id',
    putApiV1AppAppIdEndpointEndpointIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/app/:app_id/endpoint/:endpoint_id',
    deleteApiV1AppAppIdEndpointEndpointIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v1/app/:app_id/endpoint/:endpoint_id',
    patchApiV1AppAppIdEndpointEndpointIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/secret',
    getApiV1AppAppIdEndpointEndpointIdSecretHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/secret/rotate',
    postApiV1AppAppIdEndpointEndpointIdSecretRotateHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/stats',
    getApiV1AppAppIdEndpointEndpointIdStatsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/send-example',
    postApiV1AppAppIdEndpointEndpointIdSendExampleHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/recover',
    postApiV1AppAppIdEndpointEndpointIdRecoverHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/headers',
    getApiV1AppAppIdEndpointEndpointIdHeadersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/headers',
    putApiV1AppAppIdEndpointEndpointIdHeadersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/headers',
    patchApiV1AppAppIdEndpointEndpointIdHeadersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/event-type',
    getApiV1EventTypeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/event-type',
    postApiV1EventTypeHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/event-type/:event_type_name',
    getApiV1EventTypeEventTypeNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/event-type/:event_type_name',
    putApiV1EventTypeEventTypeNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/event-type/:event_type_name',
    deleteApiV1EventTypeEventTypeNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v1/event-type/:event_type_name',
    patchApiV1EventTypeEventTypeNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/app/:app_id/msg',
    getApiV1AppAppIdMsgHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/app/:app_id/msg',
    postApiV1AppAppIdMsgHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/app/:app_id/msg/:msg_id',
    getApiV1AppAppIdMsgMsgIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/app/:app_id/msg/:msg_id/content',
    deleteApiV1AppAppIdMsgMsgIdContentHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/app/:app_id/msg/bulk-expunge',
    postApiV1AppAppIdMsgBulkExpungeHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/app/:app_id/msg/:msg_id/attempt/:attempt_id',
    getApiV1AppAppIdMsgMsgIdAttemptAttemptIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/app/:app_id/msg/:msg_id/attempt/:attempt_id/content',
    deleteApiV1AppAppIdMsgMsgIdAttemptAttemptIdContentHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/app/:app_id/msg/:msg_id/endpoint',
    getApiV1AppAppIdMsgMsgIdEndpointHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/app/:app_id/msg/:msg_id/endpoint/:endpoint_id/resend',
    postApiV1AppAppIdMsgMsgIdEndpointEndpointIdResendHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/msg',
    getApiV1AppAppIdEndpointEndpointIdMsgHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/app/:app_id/attempt/endpoint/:endpoint_id',
    getApiV1AppAppIdAttemptEndpointEndpointIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/app/:app_id/attempt/msg/:msg_id',
    getApiV1AppAppIdAttemptMsgMsgIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
