import { Elysia } from 'elysia'
import { ConsoleModel } from './model'

export const console = new Elysia().get('/console/:id', ({ params }) => { throw new Error('Not implemented') }, {
  params: ConsoleModel.getConsoleProxyUrlParams,
  response: { 200: ConsoleModel.getConsoleProxyUrlResponse200 },
  detail: {
    tags: ['instance'],
    summary:
      'Retrieve signed url valid for 60 seconds to connect via console-proxy websocket to VM VNC console.',
    operationId: 'get-console-proxy-url',
  },
})
