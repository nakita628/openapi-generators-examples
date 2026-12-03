import { Elysia } from 'elysia'
import {
  PartialSkinInfoSchema,
  SkinDataSchema,
  SkinInfoSchema,
  TextureInfoSchema,
} from '../../components/schemas'
import { GetModel } from './model'

export const get = new Elysia()
  .model({
    PartialSkinInfo: PartialSkinInfoSchema,
    SkinData: SkinDataSchema,
    SkinInfo: SkinInfoSchema,
    TextureInfo: TextureInfoSchema,
  })
  .get('/get/delay', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: GetModel.getGetDelayHeaders,
    response: { 200: GetModel.getGetDelayResponse200 },
    detail: {
      tags: ['get'],
      operationId: 'getGetDelay',
      security: [{ apiKey: [], bearerAuth: [] }],
    },
  })
  .get('/get/id/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: GetModel.getGetIdByIdParams,
    headers: GetModel.getGetIdByIdHeaders,
    response: { 200: 'SkinInfo' },
    detail: {
      tags: ['get'],
      description: 'Deprecated. Use /get/uuid instead.',
      operationId: 'getGetIdById',
    },
  })
  .get('/get/list/:page', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: GetModel.getGetListByPageParams,
    headers: GetModel.getGetListByPageHeaders,
    response: { 200: GetModel.getGetListByPageResponse200 },
    detail: { tags: ['get'], operationId: 'getGetListByPage' },
  })
  .get('/get/uuid/:uuid', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: GetModel.getGetUuidByUuidParams,
    headers: GetModel.getGetUuidByUuidHeaders,
    response: { 200: 'SkinInfo' },
    detail: { tags: ['get'], operationId: 'getGetUuidByUuid' },
  })
