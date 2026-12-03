import { Elysia, t } from 'elysia'
import { LookupModel } from './model'

export const lookup = new Elysia()
  .get('/lookup/md5/:md5', ({ params }) => { throw new Error('Not implemented') }, {
    params: LookupModel.get_lookup_md5Params,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: { tags: ['default'], description: 'Lookup MD5.', operationId: 'get_lookup_md5' },
  })
  .get('/lookup/sha1/:sha1', ({ params }) => { throw new Error('Not implemented') }, {
    params: LookupModel.get_lookup_sha1Params,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: { tags: ['default'], description: 'Lookup SHA-1.', operationId: 'get_lookup_sha1' },
  })
  .get('/lookup/sha256/:sha256', ({ params }) => { throw new Error('Not implemented') }, {
    params: LookupModel.get_lookup_sha256Params,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: { tags: ['default'], description: 'Lookup SHA-256.', operationId: 'get_lookup_sha256' },
  })
