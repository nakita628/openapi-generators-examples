import { Elysia } from 'elysia'
import {
  CaseDocumentSchema,
  CaseDocumentOrderCallbackSchema,
  CaseDocumentOrderCallbackListResponseSchema,
  CaseDocumentOrderPacerOptionsSchema,
  CaseDocumentOrderRequestSchema,
  ExceptionSchema,
  ExportFileSchema,
  PreviewDocumentSchema,
} from '../../components/schemas'
import { CasedocumentorderModel } from './model'

export const casedocumentorder = new Elysia()
  .model({
    CaseDocument: CaseDocumentSchema,
    CaseDocumentOrderCallback: CaseDocumentOrderCallbackSchema,
    CaseDocumentOrderCallbackListResponse: CaseDocumentOrderCallbackListResponseSchema,
    CaseDocumentOrderPacerOptions: CaseDocumentOrderPacerOptionsSchema,
    CaseDocumentOrderRequest: CaseDocumentOrderRequestSchema,
    Exception: ExceptionSchema,
    ExportFile: ExportFileSchema,
    PreviewDocument: PreviewDocumentSchema,
  })
  .put('/caseDocumentOrder', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CaseDocumentOrderRequest',
    response: {
      200: 'CaseDocumentOrderCallback',
      400: 'Exception',
      402: 'Exception',
      500: 'Exception',
    },
    detail: {
      tags: ['Case Documents API'],
      summary: 'Add Case Document Order for requested Document Ids.',
      description: 'Add Case Document Order for requested Document Ids.',
      operationId: 'orderCaseDocument',
      callbacks: {
        CaseDocumentOrderCompletionWSS: {
          '<WSS liveCallbacks>': {
            post: {
              requestBody: {
                content: {
                  'application/json': {
                    examples: {
                      Request_Completed: {
                        $ref: '#/components/examples/CaseDocumentOrderCallbackSuccess',
                      },
                      Request_Failure_Document_Already_Downloaded: {
                        $ref: '#/components/examples/CaseDocumentOrderCallbackFailureDownloadedDocument',
                      },
                      Request_Failure_Document_Unavailable: {
                        $ref: '#/components/examples/CaseDocumentOrderCallbackFailureDocumentUnavailable',
                      },
                      Request_Failure_Preview_Already_Downloaded: {
                        $ref: '#/components/examples/CaseDocumentOrderCallbackFailurePreviewDownloaded',
                      },
                      Request_Failure_Preview_Not_Supported: {
                        $ref: '#/components/examples/CaseDocumentOrderCallbackFailurePreviewNotSupported',
                      },
                      Request_InProgress: {
                        $ref: '#/components/examples/CaseDocumentOrderCallbackInProgress',
                      },
                    },
                    schema: { $ref: '#/components/schemas/CaseDocumentOrderCallback' },
                  },
                },
                description:
                  'Case Document Order Callback completion notification. This will be for type=liveCallbacks and type=historicalCallbacks endpoints in WSS. Case Document Order Callback Completion will come via liveCallbacks and historicalCallbacks with the object as CaseDocumentOrderCallback. Refer <a href="https://docs.unicourt.com/knowledge-base/endpoints-supporting-websocket-protocol#case-documents-order-api">  Websocket Documentation </a>',
              },
              responses: {
                '200': {
                  content: {
                    'application/json': {
                      example: { message: 'success' },
                      schema: { $ref: '#/components/schemas/Success' },
                    },
                  },
                  description: 'OK',
                },
              },
            },
          },
        },
      },
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/caseDocumentOrder/callbacks', ({ query }) => { throw new Error('Not implemented') }, {
    query: CasedocumentorderModel.getCaseDocumentOrderCallbacksQuery,
    response: { 200: 'CaseDocumentOrderCallbackListResponse', 400: 'Exception', 500: 'Exception' },
    detail: {
      tags: ['Case Documents API'],
      summary: 'Get Case Document Order Callback list for a requested Date.',
      description: 'Get Case Document Order Callback list for a requested Date.',
      operationId: 'getCaseDocumentOrderCallbacks',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/caseDocumentOrder/callbacks/:caseDocumentOrderCallbackId', ({ params }) => { throw new Error('Not implemented') }, {
    params: CasedocumentorderModel.getCaseDocumentOrderCallbackByIdParams,
    response: {
      200: 'CaseDocumentOrderCallback',
      404: 'Exception',
      451: 'CaseDocumentOrderCallback',
      500: 'Exception',
    },
    detail: {
      tags: ['Case Documents API'],
      summary: 'Get Case Document Order Callback for a requested Case Document Order Callback Id.',
      description:
        'Get Case Document Order Callback for a requested Case Document Order Callback Id.',
      operationId: 'getCaseDocumentOrderCallbackById',
      security: [{ bearerAuth: [] }],
    },
  })
