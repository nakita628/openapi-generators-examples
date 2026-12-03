import { Hono } from 'hono'
import { getV1p7beta1NameHandler, postV1p7beta1ParentExportAssetsHandler } from '../routes'

export const v1p7beta1Handler = new Hono()
  .get(
    '/v1p7beta1/:name',
    getV1p7beta1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1p7beta1/:parent:exportAssets',
    postV1p7beta1ParentExportAssetsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
