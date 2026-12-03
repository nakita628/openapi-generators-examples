import { Elysia, t } from 'elysia'
import { StatusModel } from './model'

export const status = new Elysia().get('/status', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: {
    tags: ['Status'],
    summary: 'Check if Rudder is alive',
    description:
      "An unauthenticated API to check if Rudder web application is up and running. Be careful: this API does not follow other Rudder's API convention: \n- it is not versioned, so the path is just `/api/status`;\n- it returns a plain text message.",
    operationId: 'none',
  },
})
