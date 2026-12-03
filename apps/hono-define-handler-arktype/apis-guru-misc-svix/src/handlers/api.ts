import { Hono } from 'hono'
import {
  getApiV1AppIndexHandler,
  postApiV1AppIndexHandler,
  getApiV1AppAppIdIndexHandler,
  putApiV1AppAppIdIndexHandler,
  deleteApiV1AppAppIdIndexHandler,
  getApiV1AppAppIdAttemptEndpointEndpointIdIndexHandler,
  getApiV1AppAppIdAttemptMsgMsgIdIndexHandler,
  getApiV1AppAppIdEndpointIndexHandler,
  postApiV1AppAppIdEndpointIndexHandler,
  getApiV1AppAppIdEndpointEndpointIdIndexHandler,
  putApiV1AppAppIdEndpointEndpointIdIndexHandler,
  deleteApiV1AppAppIdEndpointEndpointIdIndexHandler,
  getApiV1AppAppIdEndpointEndpointIdHeadersIndexHandler,
  putApiV1AppAppIdEndpointEndpointIdHeadersIndexHandler,
  patchApiV1AppAppIdEndpointEndpointIdHeadersIndexHandler,
  getApiV1AppAppIdEndpointEndpointIdMsgIndexHandler,
  postApiV1AppAppIdEndpointEndpointIdRecoverIndexHandler,
  postApiV1AppAppIdEndpointEndpointIdReplayMissingIndexHandler,
  getApiV1AppAppIdEndpointEndpointIdSecretIndexHandler,
  postApiV1AppAppIdEndpointEndpointIdSecretRotateIndexHandler,
  getApiV1AppAppIdEndpointEndpointIdStatsIndexHandler,
  getApiV1AppAppIdEndpointEndpointIdTransformationIndexHandler,
  patchApiV1AppAppIdEndpointEndpointIdTransformationIndexHandler,
  getApiV1AppAppIdIntegrationIndexHandler,
  postApiV1AppAppIdIntegrationIndexHandler,
  getApiV1AppAppIdIntegrationIntegIdIndexHandler,
  putApiV1AppAppIdIntegrationIntegIdIndexHandler,
  deleteApiV1AppAppIdIntegrationIntegIdIndexHandler,
  getApiV1AppAppIdIntegrationIntegIdKeyIndexHandler,
  postApiV1AppAppIdIntegrationIntegIdKeyRotateIndexHandler,
  getApiV1AppAppIdMsgIndexHandler,
  postApiV1AppAppIdMsgIndexHandler,
  getApiV1AppAppIdMsgMsgIdIndexHandler,
  getApiV1AppAppIdMsgMsgIdAttemptIndexHandler,
  getApiV1AppAppIdMsgMsgIdAttemptAttemptIdIndexHandler,
  deleteApiV1AppAppIdMsgMsgIdAttemptAttemptIdContentIndexHandler,
  deleteApiV1AppAppIdMsgMsgIdContentIndexHandler,
  getApiV1AppAppIdMsgMsgIdEndpointIndexHandler,
  getApiV1AppAppIdMsgMsgIdEndpointEndpointIdAttemptIndexHandler,
  postApiV1AppAppIdMsgMsgIdEndpointEndpointIdResendIndexHandler,
  postApiV1AuthAppPortalAccessAppIdIndexHandler,
  postApiV1AuthAppAppIdExpireAllIndexHandler,
  postApiV1AuthDashboardAccessAppIdIndexHandler,
  postApiV1AuthLogoutIndexHandler,
  getApiV1BackgroundTaskIndexHandler,
  getApiV1BackgroundTaskTaskIdIndexHandler,
  getApiV1EventTypeIndexHandler,
  postApiV1EventTypeIndexHandler,
  getApiV1EventTypeEventTypeNameIndexHandler,
  putApiV1EventTypeEventTypeNameIndexHandler,
  deleteApiV1EventTypeEventTypeNameIndexHandler,
  getApiV1HealthIndexHandler,
} from '../routes'

export const apiHandler = new Hono()
  .get(
    '/api/v1/app/',
    getApiV1AppIndexHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/app/',
    postApiV1AppIndexHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/app/:app_id/',
    getApiV1AppAppIdIndexHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/app/:app_id/',
    putApiV1AppAppIdIndexHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/app/:app_id/',
    deleteApiV1AppAppIdIndexHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/app/:app_id/attempt/endpoint/:endpoint_id/',
    getApiV1AppAppIdAttemptEndpointEndpointIdIndexHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v1/app/:app_id/attempt/msg/:msg_id/',
    getApiV1AppAppIdAttemptMsgMsgIdIndexHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/app/:app_id/endpoint/',
    getApiV1AppAppIdEndpointIndexHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/app/:app_id/endpoint/',
    postApiV1AppAppIdEndpointIndexHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/',
    getApiV1AppAppIdEndpointEndpointIdIndexHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/',
    putApiV1AppAppIdEndpointEndpointIdIndexHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/',
    deleteApiV1AppAppIdEndpointEndpointIdIndexHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/headers/',
    getApiV1AppAppIdEndpointEndpointIdHeadersIndexHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/headers/',
    putApiV1AppAppIdEndpointEndpointIdHeadersIndexHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/headers/',
    patchApiV1AppAppIdEndpointEndpointIdHeadersIndexHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/msg/',
    getApiV1AppAppIdEndpointEndpointIdMsgIndexHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/recover/',
    postApiV1AppAppIdEndpointEndpointIdRecoverIndexHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/replay-missing/',
    postApiV1AppAppIdEndpointEndpointIdReplayMissingIndexHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/secret/',
    getApiV1AppAppIdEndpointEndpointIdSecretIndexHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/secret/rotate/',
    postApiV1AppAppIdEndpointEndpointIdSecretRotateIndexHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/stats/',
    getApiV1AppAppIdEndpointEndpointIdStatsIndexHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/transformation/',
    getApiV1AppAppIdEndpointEndpointIdTransformationIndexHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/transformation/',
    patchApiV1AppAppIdEndpointEndpointIdTransformationIndexHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v1/app/:app_id/integration/',
    getApiV1AppAppIdIntegrationIndexHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/app/:app_id/integration/',
    postApiV1AppAppIdIntegrationIndexHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/app/:app_id/integration/:integ_id/',
    getApiV1AppAppIdIntegrationIntegIdIndexHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/app/:app_id/integration/:integ_id/',
    putApiV1AppAppIdIntegrationIntegIdIndexHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/app/:app_id/integration/:integ_id/',
    deleteApiV1AppAppIdIntegrationIntegIdIndexHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/app/:app_id/integration/:integ_id/key/',
    getApiV1AppAppIdIntegrationIntegIdKeyIndexHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/app/:app_id/integration/:integ_id/key/rotate/',
    postApiV1AppAppIdIntegrationIntegIdKeyRotateIndexHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/app/:app_id/msg/',
    getApiV1AppAppIdMsgIndexHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/app/:app_id/msg/',
    postApiV1AppAppIdMsgIndexHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/app/:app_id/msg/:msg_id/',
    getApiV1AppAppIdMsgMsgIdIndexHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/app/:app_id/msg/:msg_id/attempt/',
    getApiV1AppAppIdMsgMsgIdAttemptIndexHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/app/:app_id/msg/:msg_id/attempt/:attempt_id/',
    getApiV1AppAppIdMsgMsgIdAttemptAttemptIdIndexHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/app/:app_id/msg/:msg_id/attempt/:attempt_id/content/',
    deleteApiV1AppAppIdMsgMsgIdAttemptAttemptIdContentIndexHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/api/v1/app/:app_id/msg/:msg_id/content/',
    deleteApiV1AppAppIdMsgMsgIdContentIndexHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/app/:app_id/msg/:msg_id/endpoint/',
    getApiV1AppAppIdMsgMsgIdEndpointIndexHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/app/:app_id/msg/:msg_id/endpoint/:endpoint_id/attempt/',
    getApiV1AppAppIdMsgMsgIdEndpointEndpointIdAttemptIndexHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v1/app/:app_id/msg/:msg_id/endpoint/:endpoint_id/resend/',
    postApiV1AppAppIdMsgMsgIdEndpointEndpointIdResendIndexHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v1/auth/app-portal-access/:app_id/',
    postApiV1AuthAppPortalAccessAppIdIndexHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/auth/app/:app_id/expire-all/',
    postApiV1AuthAppAppIdExpireAllIndexHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/auth/dashboard-access/:app_id/',
    postApiV1AuthDashboardAccessAppIdIndexHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/auth/logout/',
    postApiV1AuthLogoutIndexHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/background-task/',
    getApiV1BackgroundTaskIndexHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/background-task/:task_id/',
    getApiV1BackgroundTaskTaskIdIndexHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/event-type/',
    getApiV1EventTypeIndexHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/event-type/',
    postApiV1EventTypeIndexHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/event-type/:event_type_name/',
    getApiV1EventTypeEventTypeNameIndexHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/event-type/:event_type_name/',
    putApiV1EventTypeEventTypeNameIndexHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/event-type/:event_type_name/',
    deleteApiV1EventTypeEventTypeNameIndexHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/health/',
    getApiV1HealthIndexHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
