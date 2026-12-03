import { Elysia, t } from 'elysia'
import { LookupModel } from './model'

export const lookup = new Elysia()
  .post('/lookup', ({ query }) => { throw new Error('Not implemented') }, {
    query: LookupModel.LookupQuery,
    response: { 200: t.Void() },
    detail: { tags: ['lookup'], operationId: 'Lookup' },
  })
  .post('/lookup/cnam', ({ query }) => { throw new Error('Not implemented') }, {
    query: LookupModel.LookupCnamQuery,
    response: { 200: t.Void() },
    detail: { tags: ['lookup'], operationId: 'LookupCnam' },
  })
  .post('/lookup/format', ({ query }) => { throw new Error('Not implemented') }, {
    query: LookupModel.LookupFormatQuery,
    response: { 200: t.Void() },
    detail: { tags: ['lookup'], operationId: 'LookupFormat' },
  })
  .post('/lookup/hlr', ({ query }) => { throw new Error('Not implemented') }, {
    query: LookupModel.LookupHlrQuery,
    response: { 200: t.Void() },
    detail: { tags: ['lookup'], operationId: 'LookupHlr' },
  })
  .post('/lookup/mnp', ({ query }) => { throw new Error('Not implemented') }, {
    query: LookupModel.LookupMnpQuery,
    response: { 200: t.Void() },
    detail: { tags: ['lookup'], operationId: 'LookupMnp' },
  })
