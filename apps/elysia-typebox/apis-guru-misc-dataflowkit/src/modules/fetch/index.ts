import { Elysia, t } from 'elysia'
import { ActionSchema, FetchrequestSchema, InitialCookieSchema } from '../../components/schemas'
import { FetchModel } from './model'

export const fetch = new Elysia()
  .model({
    Action: ActionSchema,
    Fetchrequest: FetchrequestSchema,
    InitialCookie: InitialCookieSchema,
  })
  .post('/fetch', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Fetchrequest',
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 500: t.Void() },
    detail: {
      tags: ['fetch'],
      summary: 'Download web page content',
      description: 'Use fetch endpoint to download web pages.',
      operationId: 'fetch',
    },
  })
