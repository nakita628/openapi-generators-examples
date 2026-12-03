import { Elysia } from 'elysia'
import { OCSMetaSchema } from '../../components/schemas'
import { OcsModel } from './model'

export const ocs = new Elysia()
  .model({ OCSMeta: OCSMetaSchema })
  .get('/ocs/v2.php/apps/files_reminders/api/v:version/:fileId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OcsModel.apiGetParams,
    headers: OcsModel.apiGetHeaders,
    response: { 200: OcsModel.apiGetResponse200, 401: OcsModel.apiGetResponse401 },
    detail: {
      tags: ['api'],
      summary: 'Get a reminder',
      operationId: 'api-get',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .put(
    '/ocs/v2.php/apps/files_reminders/api/v:version/:fileId',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.apiSetParams,
      headers: OcsModel.apiSetHeaders,
      body: OcsModel.apiSetBody,
      response: {
        200: OcsModel.apiSetResponse200,
        201: OcsModel.apiSetResponse201,
        400: OcsModel.apiSetResponse400,
        401: OcsModel.apiSetResponse401,
        404: OcsModel.apiSetResponse404,
      },
      detail: {
        tags: ['api'],
        summary: 'Set a reminder',
        operationId: 'api-set',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .delete('/ocs/v2.php/apps/files_reminders/api/v:version/:fileId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OcsModel.apiRemoveParams,
    headers: OcsModel.apiRemoveHeaders,
    response: {
      200: OcsModel.apiRemoveResponse200,
      401: OcsModel.apiRemoveResponse401,
      404: OcsModel.apiRemoveResponse404,
    },
    detail: {
      tags: ['api'],
      summary: 'Remove a reminder',
      operationId: 'api-remove',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
