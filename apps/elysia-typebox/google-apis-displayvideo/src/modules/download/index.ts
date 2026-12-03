import { Elysia } from 'elysia'
import { GoogleBytestreamMediaSchema } from '../../components/schemas'
import { DownloadModel } from './model'

export const download = new Elysia()
  .model({ GoogleBytestreamMedia: GoogleBytestreamMediaSchema })
  .get('/download/:resourceName', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DownloadModel.displayvideoMediaDownloadParams,
    query: DownloadModel.displayvideoMediaDownloadQuery,
    response: { 200: 'GoogleBytestreamMedia' },
    detail: {
      tags: ['media'],
      description:
        'Downloads media. Download is supported on the URI `/download/{resource_name=**}?alt=media.` **Note**: Download requests will not be successful without including `alt=media` query string.',
      operationId: 'displayvideo.media.download',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/display-video'],
          Oauth2c: ['https://www.googleapis.com/auth/display-video'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/doubleclickbidmanager'],
          Oauth2c: ['https://www.googleapis.com/auth/doubleclickbidmanager'],
        },
      ],
    },
  })
