import { Elysia } from 'elysia'
import {
  MediaSchema,
  MediaUploadSchema,
  MediaUploadCreateRequestSchema,
  MediaUploadParametersSchema,
  MediaUploadStatusSchema,
  MediaUploadTypeSchema,
  PinterestLibErrorSchema,
} from '../../components/schemas'
import { MediaModel } from './model'

export const media = new Elysia()
  .model({
    Media: MediaSchema,
    MediaUpload: MediaUploadSchema,
    MediaUploadCreateRequest: MediaUploadCreateRequestSchema,
    MediaUploadParameters: MediaUploadParametersSchema,
    MediaUploadStatus: MediaUploadStatusSchema,
    MediaUploadType: MediaUploadTypeSchema,
    PinterestLibError: PinterestLibErrorSchema,
  })
  .get('/media', ({ query }) => { throw new Error('Not implemented') }, {
    query: MediaModel.mediaListQuery,
    response: {
      200: MediaModel.mediaListResponse200,
      400: 'PinterestLibError',
      401: 'PinterestLibError',
      403: 'PinterestLibError',
      404: 'PinterestLibError',
      429: 'PinterestLibError',
      default: 'PinterestLibError',
    },
    detail: {
      tags: ['media'],
      summary: 'List media uploads',
      description:
        'List media uploads filtered by given parameters.\n\n**[Learn more](/docs/api-features/creating-boards-and-pins/#creating-video-pins)** about video Pin creation.',
      operationId: 'media/list',
      security: [{ pinterest_oauth2: ['pins:read'] }],
    },
  })
  .post('/media', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'MediaUploadCreateRequest',
    response: {
      200: 'MediaUpload',
      201: 'MediaUpload',
      400: 'PinterestLibError',
      401: 'PinterestLibError',
      403: 'PinterestLibError',
      404: 'PinterestLibError',
      429: 'PinterestLibError',
      default: 'PinterestLibError',
    },
    detail: {
      tags: ['media'],
      summary: 'Register media upload',
      description:
        "Register your intent to upload media.\n\nThe response includes all of the information needed to upload the media to Pinterest.\n\nTo upload the media, make an HTTP POST request (using `curl`, for example) to `upload_url` using the `Content-Type` header value. Send the media file's contents as the request's `file` parameter and also include all of the parameters from `upload_parameters`.\n\n**[Learn more](/docs/api-features/creating-boards-and-pins/#creating-video-pins)** about video Pin creation.",
      operationId: 'media/create',
      security: [{ pinterest_oauth2: ['pins:read', 'pins:write'] }],
    },
  })
  .get('/media/:media_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: MediaModel.mediaGetParams,
    response: {
      200: 'Media',
      400: 'PinterestLibError',
      401: 'PinterestLibError',
      403: 'PinterestLibError',
      404: 'PinterestLibError',
      429: 'PinterestLibError',
      default: 'PinterestLibError',
    },
    detail: {
      tags: ['media'],
      summary: 'Get media upload details',
      description:
        'Get details for a registered media upload, including its current status.\n\n**[Learn more](/docs/api-features/creating-boards-and-pins/#creating-video-pins)** about video Pin creation.',
      operationId: 'media/get',
      security: [{ pinterest_oauth2: ['pins:read'] }],
    },
  })
