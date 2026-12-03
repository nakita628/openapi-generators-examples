import { Hono } from 'hono'
import {
  get20181031LayersLayerNameVersionsVersionNumberPolicyHandler,
  post20181031LayersLayerNameVersionsVersionNumberPolicyHandler,
  get20181031LayersLayerNameVersionsVersionNumberHandler,
  delete20181031LayersLayerNameVersionsVersionNumberHandler,
  get20181031LayersFindLayerVersionArnHandler,
  get20181031LayersLayerNameVersionsHandler,
  post20181031LayersLayerNameVersionsHandler,
  get20181031LayersHandler,
  delete20181031LayersLayerNameVersionsVersionNumberPolicyStatementIdHandler,
} from '../routes'

export const _20181031Handler = new Hono()
  .get(
    '/2018-10-31/layers/:LayerName/versions/:VersionNumber/policy',
    get20181031LayersLayerNameVersionsVersionNumberPolicyHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/2018-10-31/layers/:LayerName/versions/:VersionNumber/policy',
    post20181031LayersLayerNameVersionsVersionNumberPolicyHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/2018-10-31/layers/:LayerName/versions/:VersionNumber',
    get20181031LayersLayerNameVersionsVersionNumberHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/2018-10-31/layers/:LayerName/versions/:VersionNumber',
    delete20181031LayersLayerNameVersionsVersionNumberHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2018-10-31/layers#find=LayerVersion&Arn',
    get20181031LayersFindLayerVersionArnHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2018-10-31/layers/:LayerName/versions',
    get20181031LayersLayerNameVersionsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/2018-10-31/layers/:LayerName/versions',
    post20181031LayersLayerNameVersionsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/2018-10-31/layers',
    get20181031LayersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/2018-10-31/layers/:LayerName/versions/:VersionNumber/policy/:StatementId',
    delete20181031LayersLayerNameVersionsVersionNumberPolicyStatementIdHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
