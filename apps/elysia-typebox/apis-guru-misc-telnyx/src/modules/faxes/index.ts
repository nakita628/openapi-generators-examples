import { Elysia, t } from 'elysia'
import {
  ErrorSchema,
  ErrorsSchema,
  FaxSchema,
  SendFaxRequestSchema,
} from '../../components/schemas'
import { FaxesModel } from './model'

export const faxes = new Elysia()
  .model({
    Error: ErrorSchema,
    Errors: ErrorsSchema,
    Fax: FaxSchema,
    SendFaxRequest: SendFaxRequestSchema,
  })
  .get('/faxes', ({ query }) => { throw new Error('Not implemented') }, {
    query: FaxesModel.ListFaxesQuery,
    response: { 200: FaxesModel.ListFaxesResponse200, default: 'Errors' },
    detail: {
      tags: ['Programmable Fax Commands'],
      summary: 'View a list of faxes',
      operationId: 'ListFaxes',
    },
  })
  .post('/faxes', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SendFaxRequest',
    response: { 202: FaxesModel.SendFaxResponse202, default: 'Errors' },
    detail: {
      tags: ['Programmable Fax Commands'],
      summary: 'Send a fax',
      operationId: 'SendFax',
      callbacks: {
        'fax.delivered': {
          '{$response.body#/data/webhook_url}': {
            post: {
              requestBody: {
                content: {
                  'application/json': { schema: { $ref: '#/components/schemas/FaxDelivered' } },
                },
                required: true,
              },
              responses: {
                '200': {
                  description:
                    'The server must return an HTTP 200, otherwise we will reattempt delivery at the failover webhook URL.',
                },
              },
            },
          },
        },
        'fax.failed': {
          '{$response.body#/data/webhook_url}': {
            post: {
              requestBody: {
                content: {
                  'application/json': { schema: { $ref: '#/components/schemas/FaxFailed' } },
                },
                required: true,
              },
              responses: {
                '200': {
                  description:
                    'The server must return an HTTP 200, otherwise we will reattempt delivery at the failover webhook URL.',
                },
              },
            },
          },
        },
        'fax.media.processed': {
          '{$response.body#/data/webhook_url}': {
            post: {
              requestBody: {
                content: {
                  'application/json': {
                    schema: { $ref: '#/components/schemas/FaxMediaProcessed' },
                  },
                },
                required: true,
              },
              responses: {
                '200': {
                  description:
                    'The server must return an HTTP 200, otherwise we will reattempt delivery at the failover webhook URL.',
                },
              },
            },
          },
        },
        'fax.queued': {
          '{$response.body#/data/webhook_url}': {
            post: {
              requestBody: {
                content: {
                  'application/json': { schema: { $ref: '#/components/schemas/FaxQueued' } },
                },
                required: true,
              },
              responses: {
                '200': {
                  description:
                    'The server must return an HTTP 200, otherwise we will reattempt delivery at the failover webhook URL.',
                },
              },
            },
          },
        },
        'fax.sending.started': {
          '{$response.body#/data/webhook_url}': {
            post: {
              requestBody: {
                content: {
                  'application/json': {
                    schema: { $ref: '#/components/schemas/FaxSendingStarted' },
                  },
                },
                required: true,
              },
              responses: {
                '200': {
                  description:
                    'The server must return an HTTP 200, otherwise we will reattempt delivery at the failover webhook URL.',
                },
              },
            },
          },
        },
      },
    },
  })
  .get('/faxes/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: FaxesModel.ViewFaxParams,
    response: { 200: FaxesModel.ViewFaxResponse200, default: 'Errors' },
    detail: { tags: ['Programmable Fax Commands'], summary: 'View a fax', operationId: 'ViewFax' },
  })
  .delete('/faxes/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: FaxesModel.DeleteFaxParams,
    response: { 204: t.Void(), default: 'Errors' },
    detail: {
      tags: ['Programmable Fax Commands'],
      summary: 'Delete a fax',
      operationId: 'DeleteFax',
    },
  })
  .post('/faxes/:id/actions/refresh', ({ params }) => { throw new Error('Not implemented') }, {
    params: FaxesModel.RefreshFaxParams,
    response: { 200: FaxesModel.RefreshFaxResponse200, 404: t.Void(), default: 'Errors' },
    detail: {
      tags: ['Programmable Fax Commands'],
      summary: 'Refresh a fax',
      description: "Refreshes the inbound fax's media_url when it has expired",
      operationId: 'RefreshFax',
    },
  })
