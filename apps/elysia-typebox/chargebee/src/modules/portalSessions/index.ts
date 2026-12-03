import { Elysia } from 'elysia'
import {
  _400Schema,
  _401Schema,
  _403Schema,
  _404Schema,
  _405Schema,
  _409Schema,
  _422Schema,
  _429Schema,
  _500Schema,
  _503Schema,
  PortalSessionSchema,
} from '../../components/schemas'
import { PortalSessionsModel } from './model'

export const portalSessions = new Elysia()
  .model({
    _400: _400Schema,
    _401: _401Schema,
    _403: _403Schema,
    _404: _404Schema,
    _405: _405Schema,
    _409: _409Schema,
    _422: _422Schema,
    _429: _429Schema,
    _500: _500Schema,
    _503: _503Schema,
    PortalSession: PortalSessionSchema,
  })
  .post('/portal_sessions', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: PortalSessionsModel.create_a_portal_sessionHeaders,
    body: PortalSessionsModel.create_a_portal_sessionBody,
    response: {
      200: PortalSessionsModel.create_a_portal_sessionResponse200,
      400: '_400',
      401: '_401',
      403: '_403',
      404: '_404',
      405: '_405',
      409: '_409',
      422: '_422',
      429: '_429',
      500: '_500',
      503: '_503',
    },
    detail: {
      tags: ['portal_sessions'],
      summary: 'Create a portal session',
      description:
        'Creates a portal session for a customer. The session resource in the response contains the access URL. Forward the customer to that access URL. If you would like to logout the customer later via API call, you need to store the id of the portal session resource returned by this API. While creating a session, you also need to pass the redirect URL to which your customers will be sent to upon logout from the portal UI.\n',
      operationId: 'create_a_portal_session',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/portal_sessions/:portal-session-id/activate', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: PortalSessionsModel.activate_a_portal_sessionParams,
    headers: PortalSessionsModel.activate_a_portal_sessionHeaders,
    body: PortalSessionsModel.activate_a_portal_sessionBody,
    response: {
      200: PortalSessionsModel.activate_a_portal_sessionResponse200,
      400: '_400',
      401: '_401',
      403: '_403',
      404: '_404',
      405: '_405',
      409: '_409',
      422: '_422',
      429: '_429',
      500: '_500',
      503: '_503',
    },
    detail: {
      tags: ['portal_sessions'],
      summary: 'Activate a portal session',
      description:
        'When an user is sent back to your return URL with session details, you should validate that information by calling this API. The details passed to the **return_url** should be sent as below:\n\n* **auth_session_id** - this should be sent as part of the endpoint.\n* **auth_session_token** - this should be sent as value for the input parameter **token**.\n\n**Note:** This API is not applicable for [in-app](https://www.chargebee.com/docs/v3-self-serve-portal.html) portal.\n',
      operationId: 'activate_a_portal_session',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/portal_sessions/:portal-session-id/logout', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: PortalSessionsModel.logout_a_portal_sessionParams,
    headers: PortalSessionsModel.logout_a_portal_sessionHeaders,
    response: {
      200: PortalSessionsModel.logout_a_portal_sessionResponse200,
      400: '_400',
      401: '_401',
      403: '_403',
      404: '_404',
      405: '_405',
      409: '_409',
      422: '_422',
      429: '_429',
      500: '_500',
      503: '_503',
    },
    detail: {
      tags: ['portal_sessions'],
      summary: 'Logout a portal session',
      description:
        'Logs out the portal session. Typically this should be called when customers logout of your application.\n\nIf this API is called for a Portal Session that currently is in :\n\n* "created" status, the session status will be marked as "logged_out" and the access URL will become invalid.\n* "logged_in" status, the session status will be marked as "logged_out" and customer will not be able to use that session.\n* "logged_out" status, this will return normally without changing any attribute of this resource.\n',
      operationId: 'logout_a_portal_session',
      security: [{ BasicAuth: [] }],
    },
  })
  .get('/portal_sessions/:portal-session-id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: PortalSessionsModel.retrieve_a_portal_sessionParams,
    headers: PortalSessionsModel.retrieve_a_portal_sessionHeaders,
    response: {
      200: PortalSessionsModel.retrieve_a_portal_sessionResponse200,
      400: '_400',
      401: '_401',
      403: '_403',
      404: '_404',
      405: '_405',
      409: '_409',
      422: '_422',
      429: '_429',
      500: '_500',
      503: '_503',
    },
    detail: {
      tags: ['portal_sessions'],
      summary: 'Retrieve a portal session',
      description:
        'This API retrieves a portal session using `portal_session_id`\nas a path parameter.\n',
      operationId: 'retrieve_a_portal_session',
      security: [{ BasicAuth: [] }],
    },
  })
