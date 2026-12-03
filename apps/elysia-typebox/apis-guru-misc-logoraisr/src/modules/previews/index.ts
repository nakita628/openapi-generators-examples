import { Elysia, t } from 'elysia'
import { PreviewResponseSchema } from '../../components/schemas'
import { PreviewsModel } from './model'

export const previews = new Elysia()
  .model({ PreviewResponse: PreviewResponseSchema })
  .get('/previews/:file_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: PreviewsModel.previews_readParams,
    response: { 200: 'PreviewResponse', 400: t.Void(), 403: t.Void() },
    detail: {
      tags: ['previews'],
      summary: 'Get preview image of uploaded file',
      description:
        'This GET-Method returns the URL where the preview image of uploaded file can downloaded from.',
      operationId: 'previews_read',
    },
  })
