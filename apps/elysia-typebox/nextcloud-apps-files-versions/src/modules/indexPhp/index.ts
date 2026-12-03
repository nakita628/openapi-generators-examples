import { Elysia, t } from 'elysia'
import { IndexPhpModel } from './model'

export const indexPhp = new Elysia().get(
  '/index.php/apps/files_versions/preview',
  ({ query }) => { throw new Error('Not implemented') },
  {
    query: IndexPhpModel.previewGetPreviewQuery,
    response: {
      200: t.Void(),
      303: t.Void(),
      400: IndexPhpModel.previewGetPreviewResponse400,
      401: IndexPhpModel.previewGetPreviewResponse401,
      404: IndexPhpModel.previewGetPreviewResponse404,
    },
    detail: {
      tags: ['preview'],
      summary: 'Get the preview for a file version',
      operationId: 'preview-get-preview',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  },
)
