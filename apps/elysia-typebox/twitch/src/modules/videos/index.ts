import { Elysia, t } from 'elysia'
import {
  CreateClipFromVODResponseSchema,
  DeleteVideosResponseSchema,
  GetVideosResponseSchema,
  VideoSchema,
} from '../../components/schemas'
import { VideosModel } from './model'

export const videos = new Elysia()
  .model({
    CreateClipFromVODResponse: CreateClipFromVODResponseSchema,
    DeleteVideosResponse: DeleteVideosResponseSchema,
    GetVideosResponse: GetVideosResponseSchema,
    Video: VideoSchema,
  })
  .post('/videos/clips', ({ query }) => { throw new Error('Not implemented') }, {
    query: VideosModel.createClipFromVodQuery,
    response: {
      202: 'CreateClipFromVODResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Clips'],
      summary: 'NEW Creates a clip from the broadcaster’s VOD.',
      description:
        'NEW Creates a clip from a broadcaster’s VOD on behalf of the broadcaster or an editor of the channel. Since a live stream is actively creating a VOD, this endpoint can also be used to create a clip from earlier in the current stream.\n\nThe duration of a clip can be from 5 seconds to 60 seconds in length, with a default of 30 seconds if not specified.\n\n`vod_offset` indicates where the clip will end. In other words, the clip will start at (`vod_offset` \\- `duration`) and end at `vod_offset`. This means that the value of `vod_offset` must greater than or equal to the value of `duration`.\n\nThe URL in the response’s `edit_url` field allows you to edit the clip’s title, feature the clip, create a portrait version of the clip, download the clip media, and share the clip directly to social platforms.\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **editor:manage:clips** or **channel:manage:clips** scope.',
      operationId: 'create-clip-from-vod',
      security: [{ twitch_auth: ['editor:manage:clips', 'channel:manage:clips'] }],
    },
  })
  .get('/videos', ({ query }) => { throw new Error('Not implemented') }, {
    query: VideosModel.getVideosQuery,
    response: { 200: 'GetVideosResponse', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Videos'],
      summary: 'Gets information about one or more published videos.',
      description:
        'Gets information about one or more published videos. You may get videos by ID, by user, or by game/category.\n\nYou may apply several filters to get a subset of the videos. The filters are applied as an AND operation to each video. For example, if _language_ is set to ‘de’ and _game\\_id_ is set to 21779, the response includes only videos that show playing League of Legends by users that stream in German. The filters apply only if you get videos by user ID or game ID.\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens).',
      operationId: 'get-videos',
      security: [{ twitch_auth: [] }],
    },
  })
  .delete('/videos', ({ query }) => { throw new Error('Not implemented') }, {
    query: VideosModel.deleteVideosQuery,
    response: { 200: 'DeleteVideosResponse', 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Videos'],
      summary: 'Deletes one or more videos.',
      description:
        'Deletes one or more videos. You may delete past broadcasts, highlights, or uploads.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:manage:videos** scope.',
      operationId: 'delete-videos',
      security: [{ twitch_auth: ['channel:manage:videos'] }],
    },
  })
