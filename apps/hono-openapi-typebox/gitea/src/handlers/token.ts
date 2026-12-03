import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'
import { CurrentAccessTokenResponse } from '../components'

export const tokenHandler = new Hono()
  .get(
    '/token',
    describeRoute({
      operationId: 'getCurrentToken',
      responses: { '200': CurrentAccessTokenResponse },
      summary: 'Get the currently authenticated token',
      tags: ['miscellaneous'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/token',
    describeRoute({
      operationId: 'deleteCurrentToken',
      responses: { '204': { description: 'token deleted' } },
      summary: 'Delete the currently authenticated token',
      tags: ['miscellaneous'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
