import { Elysia, t } from 'elysia'
import { DigestAuthModel } from './model'

export const digestAuth = new Elysia()
  .get('/digest-auth/:qop/:user/:passwd', ({ params }) => { throw new Error('Not implemented') }, {
    params: DigestAuthModel.getDigestAuthByQopByUserByPasswdParams,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Auth'],
      summary: 'Prompts the user for authorization using Digest Auth.',
      operationId: 'getDigestAuthByQopByUserByPasswd',
    },
  })
  .get('/digest-auth/:qop/:user/:passwd/:algorithm', ({ params }) => { throw new Error('Not implemented') }, {
    params: DigestAuthModel.getDigestAuthByQopByUserByPasswdByAlgorithmParams,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Auth'],
      summary: 'Prompts the user for authorization using Digest Auth + Algorithm.',
      operationId: 'getDigestAuthByQopByUserByPasswdByAlgorithm',
    },
  })
  .get('/digest-auth/:qop/:user/:passwd/:algorithm/:stale_after', ({ params }) => { throw new Error('Not implemented') }, {
    params: DigestAuthModel.getDigestAuthByQopByUserByPasswdByAlgorithmByStale_afterParams,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Auth'],
      summary: 'Prompts the user for authorization using Digest Auth + Algorithm.',
      description: 'allow settings the stale_after argument.\n',
      operationId: 'getDigestAuthByQopByUserByPasswdByAlgorithmByStale_after',
    },
  })
