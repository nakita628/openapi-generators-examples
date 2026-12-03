import { Elysia, t } from 'elysia'
import {
  ClearAtSchema,
  ClearAtTimeTypeSchema,
  OCSMetaSchema,
  PredefinedSchema,
  PrivateSchema,
  PublicSchema,
  TypeSchema,
} from '../../components/schemas'
import { OcsModel } from './model'

export const ocs = new Elysia()
  .model({
    ClearAt: ClearAtSchema,
    ClearAtTimeType: ClearAtTimeTypeSchema,
    OCSMeta: OCSMetaSchema,
    Predefined: PredefinedSchema,
    Private: PrivateSchema,
    Public: PublicSchema,
    Type: TypeSchema,
  })
  .put('/ocs/v2.php/apps/user_status/api/v1/heartbeat', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.heartbeatHeartbeatHeaders,
    body: OcsModel.heartbeatHeartbeatBody,
    response: {
      200: OcsModel.heartbeatHeartbeatResponse200,
      204: t.Void(),
      400: OcsModel.heartbeatHeartbeatResponse400,
      401: OcsModel.heartbeatHeartbeatResponse401,
      500: OcsModel.heartbeatHeartbeatResponse500,
    },
    detail: {
      tags: ['heartbeat'],
      summary: 'Keep the status alive',
      operationId: 'heartbeat-heartbeat',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/ocs/v2.php/apps/user_status/api/v1/predefined_statuses', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.predefinedStatusFindAllHeaders,
    response: {
      200: OcsModel.predefinedStatusFindAllResponse200,
      401: OcsModel.predefinedStatusFindAllResponse401,
    },
    detail: {
      tags: ['predefined_status'],
      summary: 'Get all predefined messages',
      operationId: 'predefined_status-find-all',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/ocs/v2.php/apps/user_status/api/v1/statuses', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: OcsModel.statusesFindAllQuery,
    headers: OcsModel.statusesFindAllHeaders,
    response: {
      200: OcsModel.statusesFindAllResponse200,
      401: OcsModel.statusesFindAllResponse401,
    },
    detail: {
      tags: ['statuses'],
      summary: 'Find statuses of users',
      description:
        'Prefer $lastId over $offset: it does not require the database to scan and discard every preceding row on every call.',
      operationId: 'statuses-find-all',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/ocs/v2.php/apps/user_status/api/v1/statuses/:userId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OcsModel.statusesFindParams,
    headers: OcsModel.statusesFindHeaders,
    response: {
      200: OcsModel.statusesFindResponse200,
      401: OcsModel.statusesFindResponse401,
      404: OcsModel.statusesFindResponse404,
    },
    detail: {
      tags: ['statuses'],
      summary: 'Find the status of a user',
      operationId: 'statuses-find',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/ocs/v2.php/apps/user_status/api/v1/user_status', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.userStatusGetStatusHeaders,
    response: {
      200: OcsModel.userStatusGetStatusResponse200,
      401: OcsModel.userStatusGetStatusResponse401,
      404: OcsModel.userStatusGetStatusResponse404,
    },
    detail: {
      tags: ['user_status'],
      summary: 'Get the status of the current user',
      operationId: 'user_status-get-status',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .put('/ocs/v2.php/apps/user_status/api/v1/user_status/status', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.userStatusSetStatusHeaders,
    body: OcsModel.userStatusSetStatusBody,
    response: {
      200: OcsModel.userStatusSetStatusResponse200,
      400: OcsModel.userStatusSetStatusResponse400,
      401: OcsModel.userStatusSetStatusResponse401,
    },
    detail: {
      tags: ['user_status'],
      summary: 'Update the status type of the current user',
      operationId: 'user_status-set-status',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .put(
    '/ocs/v2.php/apps/user_status/api/v1/user_status/message/predefined',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers: OcsModel.userStatusSetPredefinedMessageHeaders,
      body: OcsModel.userStatusSetPredefinedMessageBody,
      response: {
        200: OcsModel.userStatusSetPredefinedMessageResponse200,
        400: OcsModel.userStatusSetPredefinedMessageResponse400,
        401: OcsModel.userStatusSetPredefinedMessageResponse401,
      },
      detail: {
        tags: ['user_status'],
        summary: 'Set the message to a predefined message for the current user',
        operationId: 'user_status-set-predefined-message',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .put(
    '/ocs/v2.php/apps/user_status/api/v1/user_status/message/custom',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers: OcsModel.userStatusSetCustomMessageHeaders,
      body: OcsModel.userStatusSetCustomMessageBody,
      response: {
        200: OcsModel.userStatusSetCustomMessageResponse200,
        400: OcsModel.userStatusSetCustomMessageResponse400,
        401: OcsModel.userStatusSetCustomMessageResponse401,
        404: OcsModel.userStatusSetCustomMessageResponse404,
      },
      detail: {
        tags: ['user_status'],
        summary: 'Set the message to a custom message for the current user',
        operationId: 'user_status-set-custom-message',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .delete('/ocs/v2.php/apps/user_status/api/v1/user_status/message', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.userStatusClearMessageHeaders,
    response: {
      200: OcsModel.userStatusClearMessageResponse200,
      401: OcsModel.userStatusClearMessageResponse401,
    },
    detail: {
      tags: ['user_status'],
      summary: 'Clear the message of the current user',
      operationId: 'user_status-clear-message',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .delete(
    '/ocs/v2.php/apps/user_status/api/v1/user_status/revert/:messageId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.userStatusRevertStatusParams,
      headers: OcsModel.userStatusRevertStatusHeaders,
      response: {
        200: OcsModel.userStatusRevertStatusResponse200,
        401: OcsModel.userStatusRevertStatusResponse401,
      },
      detail: {
        tags: ['user_status'],
        summary: 'Revert the status to the previous status',
        operationId: 'user_status-revert-status',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
