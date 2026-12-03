import { Elysia, t } from 'elysia'
import { V7Model } from './model'

export const v7 = new Elysia()
  .put('/v7/certs', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V7Model.uploadCertQuery,
    body: V7Model.uploadCertBody,
    response: { 200: V7Model.uploadCertResponse200, 400: t.Void(), 402: t.Void(), 403: t.Void() },
    detail: {
      tags: ['certs'],
      summary: 'Upload a cert',
      description: 'Upload a cert',
      operationId: 'uploadCert',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v7/certs', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V7Model.issueCertQuery,
    body: V7Model.issueCertBody,
    response: {
      200: V7Model.issueCertResponse200,
      400: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
      449: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['certs'],
      summary: 'Issue a new cert',
      description: 'Issue a new cert',
      operationId: 'issueCert',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v7/certs/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V7Model.getCertByIdParams,
    query: V7Model.getCertByIdQuery,
    response: { 200: V7Model.getCertByIdResponse200, 400: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['certs'],
      summary: 'Get cert by id',
      description: 'Get cert by id',
      operationId: 'getCertById',
      security: [{ bearerToken: [] }],
    },
  })
  .delete('/v7/certs/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V7Model.removeCertParams,
    query: V7Model.removeCertQuery,
    response: { 200: V7Model.removeCertResponse200, 400: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['certs'],
      summary: 'Remove cert',
      description: 'Remove cert',
      operationId: 'removeCert',
      security: [{ bearerToken: [] }],
    },
  })
