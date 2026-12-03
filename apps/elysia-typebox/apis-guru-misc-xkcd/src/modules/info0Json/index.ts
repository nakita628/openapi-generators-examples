import { Elysia, t } from 'elysia'
import { Info0JsonModel } from './model'

export const info0Json = new Elysia()
  .get('/info.0.json', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Fetch current comic and metadata.\n',
      operationId: 'getInfo.0.json',
    },
  })
  .get('/:comicId/info.0.json', ({ params }) => { throw new Error('Not implemented') }, {
    params: Info0JsonModel.getByComicIdInfo0JsonParams,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Fetch comics and metadata  by comic id.\n',
      operationId: 'getByComicIdInfo.0.json',
    },
  })
