import { Elysia, t } from 'elysia'
import { RootModel } from './model'

export const root = new Elysia()
  .get('/:source_ids', ({ params }) => { throw new Error('Not implemented') }, {
    params: RootModel.get_source_infoParams,
    response: { 200: t.Void(), 404: t.Void() },
    detail: { tags: ['crate::srv'], operationId: 'get_source_info' },
  })
  .get('/:source_ids/:z/:x/:y', ({ params }) => { throw new Error('Not implemented') }, {
    params: RootModel.get_tileParams,
    response: { 200: t.Void(), 204: t.Void(), 304: t.Void(), 404: t.Void(), 406: t.Void() },
    detail: { tags: ['crate::srv'], operationId: 'get_tile' },
  })
