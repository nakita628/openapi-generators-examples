import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const anythingHandler = new Hono()
  .post(
    '/anything/and',
    describeRoute({
      summary: 'Multiple forms of auth are required (&&)',
      responses: { '401': { description: 'Unauthorized' } },
      security: [{ apiKey_header: [], basic: [], oauth2: ['write:things'] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/or',
    describeRoute({
      summary: 'Two forms of auth can be used, only one is required (||)',
      responses: { '401': { description: 'Unauthorized' } },
      security: [{ oauth2: ['write:things'] }, { apiKey_header: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/and-or',
    describeRoute({
      summary:
        'Two security flows are present, one of which has multiple forms of required auth (&& ||)',
      responses: { '401': { description: 'Unauthorized' } },
      security: [
        { oauth2: ['write:things'], apiKey_header: [] },
        { oauth2_alternate: ['write:things'] },
      ],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/anything/many-and-or',
    describeRoute({
      summary: 'Many security flows are present, each with multiple forms of required auth (&& ||)',
      responses: { '401': { description: 'Unauthorized' } },
      security: [
        { oauth2: [], basic: [] },
        { bearer: [], bearer_jwt: [] },
        { bearer_jwt: [] },
        { basic: [] },
        { basic: [], bearer: [] },
        { apiKey_cookie: [], apiKey_header: [], apiKey_query: [] },
      ],
    }),
    (c) => { throw new Error('Not implemented') },
  )
