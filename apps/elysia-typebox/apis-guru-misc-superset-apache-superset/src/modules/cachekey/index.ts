import { Elysia, t } from 'elysia'
import { CacheInvalidationRequestSchemaSchema, DatasourceSchema } from '../../components/schemas'
import { CachekeyModel } from './model'

export const cachekey = new Elysia()
  .model({
    CacheInvalidationRequestSchema: CacheInvalidationRequestSchemaSchema,
    Datasource: DatasourceSchema,
  })
  .post('/cachekey/invalidate', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CacheInvalidationRequestSchema',
    response: {
      201: t.Void(),
      400: CachekeyModel.postCachekeyInvalidateResponse400,
      500: CachekeyModel.postCachekeyInvalidateResponse500,
    },
    detail: {
      tags: ['CacheRestApi'],
      description:
        'Takes a list of datasources, finds the associated cache records and invalidates them and removes the database records',
      operationId: 'postCachekeyInvalidate',
      security: [{ jwt: [] }],
    },
  })
