import { Elysia } from 'elysia'
import {
  CaseExportCallbackSchema,
  CaseExportCallbackListResponseSchema,
  ExceptionSchema,
  ExportFileSchema,
} from '../../components/schemas'
import { CaseexportModel } from './model'

export const caseexport = new Elysia()
  .model({
    CaseExportCallback: CaseExportCallbackSchema,
    CaseExportCallbackListResponse: CaseExportCallbackListResponseSchema,
    Exception: ExceptionSchema,
    ExportFile: ExportFileSchema,
  })
  .get('/caseExport/callbacks', ({ query }) => { throw new Error('Not implemented') }, {
    query: CaseexportModel.getCaseExportCallbacksQuery,
    response: { 200: 'CaseExportCallbackListResponse', 400: 'Exception', 500: 'Exception' },
    detail: {
      tags: ['Case Export API'],
      summary: 'Get Case Export Callback list for a requested Date.',
      description: 'Retrieve callbacks according to the specified criteria.',
      operationId: 'getCaseExportCallbacks',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/caseExport/callbacks/:caseExportCallbackId', ({ params }) => { throw new Error('Not implemented') }, {
    params: CaseexportModel.getCaseExportCallbackByIdParams,
    response: {
      200: 'CaseExportCallback',
      404: 'Exception',
      451: 'CaseExportCallback',
      500: 'Exception',
    },
    detail: {
      tags: ['Case Export API'],
      summary: 'Get Case Export Callback for a requested Case Export Callback Id.',
      description: 'Retrieve the specified case export callback object.',
      operationId: 'getCaseExportCallbackById',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/caseExport/:caseId', ({ params }) => { throw new Error('Not implemented') }, {
    params: CaseexportModel.exportCaseParams,
    response: { 200: 'CaseExportCallback', 404: 'Exception', 500: 'Exception' },
    detail: {
      tags: ['Case Export API'],
      summary: 'Gets case exported for a requested Case ID.',
      description: 'Retrieve information about the specified case export.',
      operationId: 'exportCase',
      callbacks: {
        CaseExportCompletionWSS: {
          '<WSS liveCallbacks>': {
            post: {
              requestBody: {
                content: {
                  'application/json': {
                    examples: {
                      Callback_Complete: {
                        $ref: '#/components/examples/CaseExportCallbackSuccess',
                      },
                      Callback_Failure: { $ref: '#/components/examples/CaseExportCallbackFailure' },
                      Callback_In_Progress: {
                        $ref: '#/components/examples/CaseExportCallbackInProgress',
                      },
                    },
                    schema: { $ref: '#/components/schemas/CaseExportCallback' },
                  },
                },
                description:
                  'The response of Case Export API will be posted to your callback url which was provided in the application settings. Case Export Callback completion notification. This will be for type=liveCallbacks and type=historicalCallbacks endpoints in WSS. Case Export  Callback Completion will come via liveCallbacks and historicalCallbacks with the object as CaseExportCallback. Refer <a href="https://docs.staging.unicourt.com/knowledge-base/endpoints-supporting-websocket-protocol">  Websocket Documentation </a>',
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
