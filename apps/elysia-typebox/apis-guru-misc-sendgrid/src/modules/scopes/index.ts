import { Elysia, t } from 'elysia'
import { GlobalErrorResponseSchemaSchema } from '../../components/schemas'
import { ScopesModel } from './model'

export const scopes = new Elysia()
  .model({ GlobalErrorResponseSchema: GlobalErrorResponseSchemaSchema })
  .get('/scopes', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ScopesModel.GET_scopesHeaders,
    response: {
      200: ScopesModel.GET_scopesResponse200,
      401: ScopesModel.GET_scopesResponse401,
      403: 'GlobalErrorResponseSchema',
      404: 'GlobalErrorResponseSchema',
      500: ScopesModel.GET_scopesResponse500,
    },
    detail: {
      tags: ['API Key Permissions'],
      summary: 'Retrieve a list of scopes for which this user has access.',
      description:
        '**This endpoint returns a list of all scopes that this user has access to.**\n\nAPI Keys are used to authenticate with [SendGrid\'s v3 API](https://sendgrid.api-docs.io/v3.0/how-to-use-the-sendgrid-v3-api/api-authorization).\n\nAPI Keys may be assigned certain permissions, or scopes, that limit which API endpoints they are able to access.\n\nThis endpoint returns all the scopes assigned to the key you use to authenticate with it. To retrieve the scopes assigned to another key, you can pass an API key ID to the "Retrieve an existing API key" endpoint.\n\nFor a more detailed explanation of how you can use API Key permissions, please visit our [API Keys documentation](https://sendgrid.com/docs/ui/account-and-settings/api-keys/).',
      operationId: 'GET_scopes',
      security: [{ Authorization: [] }],
    },
  })
  .get('/scopes/requests', ({ query }) => { throw new Error('Not implemented') }, {
    query: ScopesModel.GETV3ScopesRequestsQuery,
    response: { 200: ScopesModel.GETV3ScopesRequestsResponse200 },
    detail: {
      tags: ['Teammates'],
      summary: 'Retrieve access requests',
      description:
        "**This endpoint allows you to retrieve a list of all recent access requests.**\n\nThe Response Header's `link` parameter will include pagination info.",
      operationId: 'GET_v3-scopes-requests',
      security: [{ Authorization: [] }],
    },
  })
  .delete('/scopes/requests/:request_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ScopesModel.DELETEV3ScopesRequestsRequestIdParams,
    response: {
      204: t.Void(),
      401: t.Void(),
      404: ScopesModel.DELETEV3ScopesRequestsRequestIdResponse404,
    },
    detail: {
      tags: ['Teammates'],
      summary: 'Deny access request',
      description:
        "**This endpoint allows you to deny an attempt to access your account.**\n\n**Note:** Only teammate admins may delete a teammate's access request.",
      operationId: 'DELETE_v3-scopes-requests-request_id',
      security: [{ Authorization: [] }],
    },
  })
  .patch('/scopes/requests/:request_id/approve', ({ params }) => { throw new Error('Not implemented') }, {
    params: ScopesModel.PATCHV3ScopesRequestsApproveIdParams,
    response: {
      200: ScopesModel.PATCHV3ScopesRequestsApproveIdResponse200,
      401: ScopesModel.PATCHV3ScopesRequestsApproveIdResponse401,
      404: ScopesModel.PATCHV3ScopesRequestsApproveIdResponse404,
    },
    detail: {
      tags: ['Teammates'],
      summary: 'Approve access request',
      description:
        '**This endpoint allows you to approve an access attempt.**\n\n**Note:** Only teammate admins may approve another teammate’s access request.',
      operationId: 'PATCH_v3-scopes-requests-approve-id',
      security: [{ Authorization: [] }],
    },
  })
