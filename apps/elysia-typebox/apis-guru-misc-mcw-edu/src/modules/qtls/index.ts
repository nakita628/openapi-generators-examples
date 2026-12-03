import { Elysia, t } from 'elysia'
import { QtlsModel } from './model'

export const qtls = new Elysia()
  .get('/qtls/mapped/:chr/:start/:stop/:mapKey', ({ params }) => { throw new Error('Not implemented') }, {
    params: QtlsModel.getMappedQTLByPositionUsingGETParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['QTL'],
      summary: 'Returns a list QTL for given position and assembly map',
      operationId: 'getMappedQTLByPositionUsingGET',
    },
  })
  .get('/qtls/:rgdId/:start/:stop/:mapKey', ({ params }) => { throw new Error('Not implemented') }, {
    params: QtlsModel.getQtlListByPositionUsingGETParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['QTL'],
      summary: 'Returns a list QTL for given position and assembly map',
      operationId: 'getQtlListByPositionUsingGET',
    },
  })
  .get('/qtls/:rgdId', ({ params }) => { throw new Error('Not implemented') }, {
    params: QtlsModel.getQTLByRgdIdUsingGETParams,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['QTL'],
      summary: 'Return a QTL for provided RGD ID',
      operationId: 'getQTLByRgdIdUsingGET',
    },
  })
