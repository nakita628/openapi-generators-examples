import { Elysia, t } from 'elysia'
import {
  ClientErrorSchema,
  ShuttleAgentCredentialsSchema,
  ShuttleSystemSchema,
  ShuttleSystemCreateRequestSchema,
  ShuttleSystemUpdateRequestSchema,
  ShuttleSystemsSchema,
} from '../../components/schemas'
import { ShuttleSystemsModel } from './model'

export const shuttleSystems = new Elysia()
  .model({
    ClientError: ClientErrorSchema,
    ShuttleAgentCredentials: ShuttleAgentCredentialsSchema,
    ShuttleSystem: ShuttleSystemSchema,
    ShuttleSystemCreateRequest: ShuttleSystemCreateRequestSchema,
    ShuttleSystemUpdateRequest: ShuttleSystemUpdateRequestSchema,
    ShuttleSystems: ShuttleSystemsSchema,
  })
  .get('/shuttle_systems', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ShuttleSystemsModel.getShuttleSystemsV20260Query,
    headers: ShuttleSystemsModel.getShuttleSystemsV20260Headers,
    response: {
      200: 'ShuttleSystems',
      400: 'ClientError',
      401: 'ClientError',
      403: 'ClientError',
      429: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Shuttle'],
      summary: 'List shuttle systems',
      description:
        'Returns a paginated list of shuttle systems accessible to the\nauthenticated user.',
      operationId: 'get_shuttle_systems_v2026.0',
    },
  })
  .post('/shuttle_systems', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ShuttleSystemsModel.postShuttleSystemsV20260Headers,
    body: 'ShuttleSystemCreateRequest',
    response: {
      201: 'ShuttleSystem',
      400: 'ClientError',
      401: 'ClientError',
      403: 'ClientError',
      429: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Shuttle'],
      summary: 'Create shuttle system',
      description:
        'Creates a new shuttle system. Only Windows agent systems can be created\nthrough the public API; other system types must be configured through the\nShuttle application.',
      operationId: 'post_shuttle_systems_v2026.0',
    },
  })
  .get('/shuttle_systems/:shuttle_system_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ShuttleSystemsModel.getShuttleSystemsIdV20260Params,
    headers: ShuttleSystemsModel.getShuttleSystemsIdV20260Headers,
    response: {
      200: 'ShuttleSystem',
      401: 'ClientError',
      403: 'ClientError',
      404: 'ClientError',
      429: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Shuttle'],
      summary: 'Get shuttle system by ID',
      description:
        'Returns details for a single shuttle system identified by its ID,\nincluding its type and connection state.',
      operationId: 'get_shuttle_systems_id_v2026.0',
    },
  })
  .put('/shuttle_systems/:shuttle_system_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ShuttleSystemsModel.putShuttleSystemsIdV20260Params,
    headers: ShuttleSystemsModel.putShuttleSystemsIdV20260Headers,
    body: 'ShuttleSystemUpdateRequest',
    response: {
      200: 'ShuttleSystem',
      400: 'ClientError',
      401: 'ClientError',
      403: 'ClientError',
      404: 'ClientError',
      429: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Shuttle'],
      summary: 'Update shuttle system',
      description:
        'Updates the mutable properties of an existing shuttle system identified by\nits ID. Only the fields supplied in the request body are changed.',
      operationId: 'put_shuttle_systems_id_v2026.0',
    },
  })
  .delete('/shuttle_systems/:shuttle_system_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ShuttleSystemsModel.deleteShuttleSystemsIdV20260Params,
    headers: ShuttleSystemsModel.deleteShuttleSystemsIdV20260Headers,
    response: {
      204: t.Void(),
      401: 'ClientError',
      403: 'ClientError',
      404: 'ClientError',
      429: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Shuttle'],
      summary: 'Delete shuttle system',
      description:
        'Permanently deletes the shuttle system identified by its ID. This does not\naffect content that has already been migrated.',
      operationId: 'delete_shuttle_systems_id_v2026.0',
    },
  })
  .post(
    '/shuttle_systems/:shuttle_system_id/issue_registration_token',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ShuttleSystemsModel.postShuttleSystemsIdIssueRegistrationTokenV20260Params,
      headers: ShuttleSystemsModel.postShuttleSystemsIdIssueRegistrationTokenV20260Headers,
      response: {
        200: 'ShuttleAgentCredentials',
        401: 'ClientError',
        403: 'ClientError',
        404: 'ClientError',
        429: 'ClientError',
        default: 'ClientError',
      },
      detail: {
        tags: ['Shuttle'],
        summary: 'Issue registration token for Windows system',
        description:
          'Issues a new installation token for the Windows shuttle system identified\nby its ID. Paste the returned token into the Windows agent installer to\nregister the agent with this system.',
        operationId: 'post_shuttle_systems_id_issue_registration_token_v2026.0',
      },
    },
  )
