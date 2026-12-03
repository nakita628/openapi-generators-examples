import { Elysia } from 'elysia'
import { InteractModel } from './model'

export const interact = new Elysia()
  .get('/interact', ({ query }) => { throw new Error('Not implemented') }, {
    query: InteractModel.listBrowserSessionsQuery,
    response: {
      200: InteractModel.listBrowserSessionsResponse200,
      402: InteractModel.listBrowserSessionsResponse402,
    },
    detail: {
      tags: ['Interact'],
      summary: 'List interact sessions',
      operationId: 'listBrowserSessions',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/interact', ({ body }) => { throw new Error('Not implemented') }, {
    body: InteractModel.createBrowserSessionBody,
    response: {
      200: InteractModel.createBrowserSessionResponse200,
      402: InteractModel.createBrowserSessionResponse402,
    },
    detail: {
      tags: ['Interact'],
      summary: 'Create an interact session',
      operationId: 'createBrowserSession',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/interact/:sessionId/execute', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: InteractModel.executeBrowserCodeParams,
    body: InteractModel.executeBrowserCodeBody,
    response: {
      200: InteractModel.executeBrowserCodeResponse200,
      402: InteractModel.executeBrowserCodeResponse402,
    },
    detail: {
      tags: ['Interact'],
      summary: 'Execute code in an interact session',
      operationId: 'executeBrowserCode',
      security: [{ bearerAuth: [] }],
    },
  })
  .delete('/interact/:sessionId', ({ params }) => { throw new Error('Not implemented') }, {
    params: InteractModel.deleteBrowserSessionParams,
    response: {
      200: InteractModel.deleteBrowserSessionResponse200,
      402: InteractModel.deleteBrowserSessionResponse402,
    },
    detail: {
      tags: ['Interact'],
      summary: 'Delete an interact session',
      operationId: 'deleteBrowserSession',
      security: [{ bearerAuth: [] }],
    },
  })
