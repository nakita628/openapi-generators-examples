import { Elysia, t } from 'elysia'
import { ProjectsModel } from './model'

export const projects = new Elysia()
  .post('/projects/:idOrName/transfer-request', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.createProjectTransferRequestParams,
    query: ProjectsModel.createProjectTransferRequestQuery,
    body: ProjectsModel.createProjectTransferRequestBody,
    response: {
      200: ProjectsModel.createProjectTransferRequestResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      410: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['projects'],
      summary: 'Create project transfer request',
      description:
        'Initiates a project transfer request from one team to another. <br/> Returns a `code` that remains valid for 24 hours and can be used to accept the transfer request by another team using the `PUT /projects/transfer-request/:code` endpoint. <br/> Users can also accept the project transfer request using the claim URL: `https://vercel.com/claim-deployment?code=<code>&returnUrl=<returnUrl>`. <br/> The `code` parameter specifies the project transfer request code generated using this endpoint. <br/> The `returnUrl` parameter redirects users to a specific page of the application if the claim URL is invalid or expired.',
      operationId: 'createProjectTransferRequest',
      security: [{ bearerToken: [] }],
    },
  })
  .put('/projects/transfer-request/:code', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.acceptProjectTransferRequestParams,
    query: ProjectsModel.acceptProjectTransferRequestQuery,
    body: ProjectsModel.acceptProjectTransferRequestBody,
    response: {
      202: ProjectsModel.acceptProjectTransferRequestResponse202,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      410: t.Void(),
      422: t.Void(),
    },
    detail: {
      tags: ['projects'],
      summary: 'Accept project transfer request',
      description:
        'Accept a project transfer request initated by another team. <br/> The `code` is generated using the `POST /projects/:idOrName/transfer-request` endpoint.',
      operationId: 'acceptProjectTransferRequest',
      security: [{ bearerToken: [] }],
    },
  })
