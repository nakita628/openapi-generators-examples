import { Elysia, t } from 'elysia'
import { AviationModel } from './model'

export const aviation = new Elysia()
  .get('/aviation/cwsus/:cwsuId', ({ params }) => { throw new Error('Not implemented') }, {
    params: AviationModel.cwsuParams,
    response: { 200: t.Void(), default: t.Void() },
    detail: {
      tags: [],
      description: 'Returns metadata about a Center Weather Service Unit',
      operationId: 'cwsu',
    },
  })
  .get('/aviation/cwsus/:cwsuId/cwas', ({ params }) => { throw new Error('Not implemented') }, {
    params: AviationModel.cwasParams,
    response: { 200: t.Void(), default: t.Void() },
    detail: {
      tags: [],
      description: 'Returns a list of Center Weather Advisories from a CWSU',
      operationId: 'cwas',
    },
  })
  .get('/aviation/cwsus/:cwsuId/cwas/:date/:sequence', ({ params }) => { throw new Error('Not implemented') }, {
    params: AviationModel.cwaParams,
    response: { 200: t.Void(), default: t.Void() },
    detail: {
      tags: [],
      description: 'Returns a list of Center Weather Advisories from a CWSU',
      operationId: 'cwa',
    },
  })
  .get('/aviation/sigmets', ({ query }) => { throw new Error('Not implemented') }, {
    query: AviationModel.sigmetQueryQuery,
    response: { 200: t.Void(), default: t.Void() },
    detail: {
      tags: [],
      description: 'Returns a list of SIGMET/AIRMETs',
      operationId: 'sigmetQuery',
    },
  })
  .get('/aviation/sigmets/:atsu', ({ params }) => { throw new Error('Not implemented') }, {
    params: AviationModel.sigmetsByATSUParams,
    response: { 200: t.Void(), default: t.Void() },
    detail: {
      tags: [],
      description: 'Returns a list of SIGMET/AIRMETs for the specified ATSU',
      operationId: 'sigmetsByATSU',
    },
  })
  .get('/aviation/sigmets/:atsu/:date', ({ params }) => { throw new Error('Not implemented') }, {
    params: AviationModel.sigmetsByATSUByDateParams,
    response: { 200: t.Void(), default: t.Void() },
    detail: {
      tags: [],
      description: 'Returns a list of SIGMET/AIRMETs for the specified ATSU for the specified date',
      operationId: 'sigmetsByATSUByDate',
    },
  })
  .get('/aviation/sigmets/:atsu/:date/:time', ({ params }) => { throw new Error('Not implemented') }, {
    params: AviationModel.sigmetParams,
    response: { 200: t.Void(), default: t.Void() },
    detail: { tags: [], description: 'Returns a specific SIGMET/AIRMET', operationId: 'sigmet' },
  })
