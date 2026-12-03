import { Elysia, t } from 'elysia'
import { AnythingModel } from './model'

export const anything = new Elysia()
  .post('/anything/and', () => { throw new Error('Not implemented') }, {
    response: { 401: t.Void() },
    detail: {
      tags: [],
      summary: 'Multiple forms of auth are required (&&)',
      operationId: 'postAnythingAnd',
      security: [{ apiKey_header: [], basic: [], oauth2: ['write:things'] }],
    },
  })
  .post('/anything/or', () => { throw new Error('Not implemented') }, {
    response: { 401: t.Void() },
    detail: {
      tags: [],
      summary: 'Two forms of auth can be used, only one is required (||)',
      operationId: 'postAnythingOr',
      security: [{ oauth2: ['write:things'] }, { apiKey_header: [] }],
    },
  })
  .post('/anything/and-or', () => { throw new Error('Not implemented') }, {
    response: { 401: t.Void() },
    detail: {
      tags: [],
      summary:
        'Two security flows are present, one of which has multiple forms of required auth (&& ||)',
      operationId: 'postAnythingAndOr',
      security: [
        { oauth2: ['write:things'], apiKey_header: [] },
        { oauth2_alternate: ['write:things'] },
      ],
    },
  })
  .post('/anything/many-and-or', () => { throw new Error('Not implemented') }, {
    response: { 401: t.Void() },
    detail: {
      tags: [],
      summary: 'Many security flows are present, each with multiple forms of required auth (&& ||)',
      operationId: 'postAnythingManyAndOr',
      security: [
        { oauth2: [], basic: [] },
        { bearer: [], bearer_jwt: [] },
        { bearer_jwt: [] },
        { basic: [] },
        { basic: [], bearer: [] },
        { apiKey_cookie: [], apiKey_header: [], apiKey_query: [] },
      ],
    },
  })
