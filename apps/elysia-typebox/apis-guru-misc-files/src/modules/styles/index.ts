import { Elysia, t } from 'elysia'
import { ImageEntitySchema, StyleEntitySchema } from '../../components/schemas'
import { StylesModel } from './model'

export const styles = new Elysia()
  .model({ ImageEntity: ImageEntitySchema, StyleEntity: StyleEntitySchema })
  .get('/styles/:path', ({ params }) => { throw new Error('Not implemented') }, {
    params: StylesModel.GetStylesPathParams,
    response: {
      200: 'StyleEntity',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['styles'],
      summary: 'Show Style',
      description: 'Show Style',
      operationId: 'GetStylesPath',
    },
  })
  .delete('/styles/:path', ({ params }) => { throw new Error('Not implemented') }, {
    params: StylesModel.DeleteStylesPathParams,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['styles'],
      summary: 'Delete Style',
      description: 'Delete Style',
      operationId: 'DeleteStylesPath',
    },
  })
  .patch('/styles/:path', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: StylesModel.PatchStylesPathParams,
    body: StylesModel.PatchStylesPathBody,
    response: {
      200: 'StyleEntity',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['styles'],
      summary: 'Update Style',
      description: 'Update Style',
      operationId: 'PatchStylesPath',
    },
  })
