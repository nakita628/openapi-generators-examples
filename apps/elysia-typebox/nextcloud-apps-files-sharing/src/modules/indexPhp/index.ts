import { Elysia, t } from 'elysia'
import { ShareInfoSchema } from '../../components/schemas'
import { IndexPhpModel } from './model'

export const indexPhp = new Elysia()
  .model({ ShareInfo: ShareInfoSchema })
  .get('/index.php/s/:token/preview', ({ params }) => { throw new Error('Not implemented') }, {
    params: IndexPhpModel.publicPreviewDirectLinkParams,
    response: {
      200: t.Void(),
      400: IndexPhpModel.publicPreviewDirectLinkResponse400,
      403: IndexPhpModel.publicPreviewDirectLinkResponse403,
      404: IndexPhpModel.publicPreviewDirectLinkResponse404,
    },
    detail: {
      tags: ['public_preview'],
      summary: 'Get a direct link preview for a shared file',
      operationId: 'public_preview-direct-link',
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/index.php/apps/files_sharing/publicpreview/:token', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: IndexPhpModel.publicPreviewGetPreviewParams,
    query: IndexPhpModel.publicPreviewGetPreviewQuery,
    headers: IndexPhpModel.publicPreviewGetPreviewHeaders,
    response: {
      200: t.Void(),
      303: t.Void(),
      400: IndexPhpModel.publicPreviewGetPreviewResponse400,
      403: IndexPhpModel.publicPreviewGetPreviewResponse403,
      404: IndexPhpModel.publicPreviewGetPreviewResponse404,
    },
    detail: {
      tags: ['public_preview'],
      summary: 'Get a preview for a public share',
      description:
        'For shares pointing to a single file, the file parameter is ignored. For folder shares, file must be the relative path to a file inside the shared folder.',
      operationId: 'public_preview-get-preview',
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .post('/index.php/apps/files_sharing/shareinfo', ({ body }) => { throw new Error('Not implemented') }, {
    body: IndexPhpModel.shareInfoInfoBody,
    response: {
      200: 'ShareInfo',
      403: IndexPhpModel.shareInfoInfoResponse403,
      404: IndexPhpModel.shareInfoInfoResponse404,
    },
    detail: {
      tags: ['share_info'],
      summary: 'Get the info about a share',
      operationId: 'share_info-info',
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
    },
  })
