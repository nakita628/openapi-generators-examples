import { Hono } from 'hono'
import {
  getV1beta1AcatsHandler,
  getV1beta1AcatsAccountIdHandler,
  postV1beta1AcatsAccountIdHandler,
  getV1beta1AcatsAccountIdAcatsIdHandler,
  getV1beta1AcatsAccountIdAcatsIdAssetsHandler,
  getV1beta1AcatsContrabrokersHandler,
  getV1beta1LogosSymbolHandler,
} from '../routes'

export const v1beta1Handler = new Hono()
  .get(
    '/v1beta1/acats',
    getV1beta1AcatsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/acats/:account_id',
    getV1beta1AcatsAccountIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/acats/:account_id',
    postV1beta1AcatsAccountIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/acats/:account_id/:acats_id',
    getV1beta1AcatsAccountIdAcatsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/acats/:account_id/:acats_id/assets',
    getV1beta1AcatsAccountIdAcatsIdAssetsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/acats/contrabrokers',
    getV1beta1AcatsContrabrokersHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/logos/:symbol',
    getV1beta1LogosSymbolHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
