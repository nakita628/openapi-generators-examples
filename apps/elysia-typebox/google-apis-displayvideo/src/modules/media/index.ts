import { Elysia } from 'elysia'
import { GoogleBytestreamMediaSchema } from '../../components/schemas'
import { MediaModel } from './model'

export const media = new Elysia()
  .model({ GoogleBytestreamMedia: GoogleBytestreamMediaSchema })
  .post('/media/:resourceName', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: MediaModel.displayvideoMediaUploadParams,
    query: MediaModel.displayvideoMediaUploadQuery,
    body: 'GoogleBytestreamMedia',
    response: { 200: 'GoogleBytestreamMedia' },
    detail: {
      tags: ['media'],
      description:
        'Uploads media. Upload is supported on the URI `/upload/media/{resource_name=**}?upload_type=media.` **Note**: Upload requests will not be successful without including `upload_type=media` query string.',
      operationId: 'displayvideo.media.upload',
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
