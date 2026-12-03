import { Elysia, t } from 'elysia'
import {
  MediaInfoSchema,
  MediaRequestSchema,
  PageInfoSchema,
  UserSchema,
} from '../../components/schemas'
import { MediaModel } from './model'

export const media = new Elysia()
  .model({
    MediaInfo: MediaInfoSchema,
    MediaRequest: MediaRequestSchema,
    PageInfo: PageInfoSchema,
    User: UserSchema,
  })
  .get('/media', ({ query }) => { throw new Error('Not implemented') }, {
    query: MediaModel.getMediaQuery,
    response: { 200: MediaModel.getMediaResponse200 },
    detail: {
      tags: ['media'],
      summary: 'Get media',
      description: 'Returns all media (can be filtered and limited) in a JSON object.',
      operationId: 'getMedia',
    },
  })
  .delete('/media/:mediaId', ({ params }) => { throw new Error('Not implemented') }, {
    params: MediaModel.deleteMediaByMediaIdParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['media'],
      summary: 'Delete media item',
      description:
        'Removes a media item. The `MANAGE_REQUESTS` permission is required to perform this action.',
      operationId: 'deleteMediaByMediaId',
    },
  })
  .post('/media/:mediaId/:status', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MediaModel.postMediaByMediaIdByStatusParams,
    body: MediaModel.postMediaByMediaIdByStatusBody,
    response: { 200: 'MediaInfo' },
    detail: {
      tags: ['media'],
      summary: 'Update media status',
      description: "Updates a media item's status and returns the media in JSON format",
      operationId: 'postMediaByMediaIdByStatus',
    },
  })
  .get('/media/:mediaId/watch_data', ({ params }) => { throw new Error('Not implemented') }, {
    params: MediaModel.getMediaByMediaIdWatch_dataParams,
    response: { 200: MediaModel.getMediaByMediaIdWatch_dataResponse200 },
    detail: {
      tags: ['media'],
      summary: 'Get watch data',
      description:
        'Returns play count, play duration, and users who have watched the media.\n\nRequires the `ADMIN` permission.\n',
      operationId: 'getMediaByMediaIdWatch_data',
    },
  })
