import { Elysia, t } from 'elysia'
import { IndexPhpModel } from './model'

export const indexPhp = new Elysia().get(
  '/index.php/apps/files/api/v1/thumbnail/:x/:y/:file',
  ({ params }) => { throw new Error('Not implemented') },
  {
    params: IndexPhpModel.apiGetThumbnailParams,
    response: {
      200: t.Void(),
      400: IndexPhpModel.apiGetThumbnailResponse400,
      401: IndexPhpModel.apiGetThumbnailResponse401,
      404: IndexPhpModel.apiGetThumbnailResponse404,
    },
    detail: {
      tags: ['api'],
      summary: 'Gets a thumbnail of the specified file',
      operationId: 'api-get-thumbnail',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  },
)
