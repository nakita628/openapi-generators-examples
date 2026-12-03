import { Elysia, t } from 'elysia'
import {
  BadRequestSchema,
  BytesRangeSchema,
  CaptionsListResponseSchema,
  CaptionsUpdatePayloadSchema,
  ChapterSchema,
  ChaptersListResponseSchema,
  MetadataSchema,
  NotFoundSchema,
  PaginationSchema,
  PaginationLinkSchema,
  QualitySchema,
  SubtitleSchema,
  VideoSchema,
  VideoCreatePayloadSchema,
  VideoThumbnailPickPayloadSchema,
  VideoUpdatePayloadSchema,
  VideoAssetsSchema,
  VideoSourceSchema,
  VideoSourceLiveStreamSchema,
  VideoSourceLiveStreamLinkSchema,
  VideosListResponseSchema,
  VideostatusSchema,
  VideostatusEncodingSchema,
  VideostatusEncodingMetadataSchema,
  VideostatusIngestSchema,
} from '../../components/schemas'
import { VideosModel } from './model'

export const videos = new Elysia()
  .model({
    BadRequest: BadRequestSchema,
    BytesRange: BytesRangeSchema,
    CaptionsListResponse: CaptionsListResponseSchema,
    CaptionsUpdatePayload: CaptionsUpdatePayloadSchema,
    Chapter: ChapterSchema,
    ChaptersListResponse: ChaptersListResponseSchema,
    Metadata: MetadataSchema,
    NotFound: NotFoundSchema,
    Pagination: PaginationSchema,
    PaginationLink: PaginationLinkSchema,
    Quality: QualitySchema,
    Subtitle: SubtitleSchema,
    Video: VideoSchema,
    VideoCreatePayload: VideoCreatePayloadSchema,
    VideoThumbnailPickPayload: VideoThumbnailPickPayloadSchema,
    VideoUpdatePayload: VideoUpdatePayloadSchema,
    VideoAssets: VideoAssetsSchema,
    VideoSource: VideoSourceSchema,
    VideoSourceLiveStream: VideoSourceLiveStreamSchema,
    VideoSourceLiveStreamLink: VideoSourceLiveStreamLinkSchema,
    VideosListResponse: VideosListResponseSchema,
    Videostatus: VideostatusSchema,
    VideostatusEncoding: VideostatusEncodingSchema,
    VideostatusEncodingMetadata: VideostatusEncodingMetadataSchema,
    VideostatusIngest: VideostatusIngestSchema,
  })
  .get('/videos', ({ query }) => { throw new Error('Not implemented') }, {
    query: VideosModel.LISTVideosQuery,
    response: { 200: 'VideosListResponse', 400: 'BadRequest' },
    detail: {
      tags: ['Videos'],
      summary: 'List all videos',
      description:
        'Requests to this endpoint return a list of your videos (with all their details). With no parameters added to this query, the API returns all videos. You can filter what videos the API returns using the parameters described below.  We have [several tutorials](https://api.video/blog/endpoints/video-list) that demonstrate this endpoint.',
      operationId: 'LIST-videos',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/videos', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'VideoCreatePayload',
    response: { 201: 'Video', 202: 'Video', 400: 'BadRequest' },
    detail: {
      tags: ['Videos'],
      summary: 'Create a video',
      description:
        'To create a video, you create its container&parameters first, before adding the video file (exception - when using an existing HTTP source).\n* Videos are public by default. [Learn about Private videos](https://api.video/blog/tutorials/tutorial-private-videos)\n* Up to 6 responsive video streams will be created (from 240p to 4k)\n* Mp4 encoded versions are created at the highest quality (max 1080p) by default.\n* Panoramic videos are for videos recorded in 360 degrees.  You can toggle this after your 360 video upload.\n* Searchable parameters: title, description, tags and metadata\n\n ```shell\n$ curl https://ws.api.video/videos \\ -H \'Authorization: Bearer {access_token} \\ -d \'{"title":"My video", \n     "description":"so many details",\n     "mp4Support":true\n}\'\n```  \n\n## add an URL to upload on creation\nYou can also create a video directly from a video hosted on a third-party server by giving its URI in `source` parameter:\n```shell\n$ curl https://ws.api.video/videos \\\n-H \'Authorization: Bearer {access_token} \\\n-d \'{"source":"http://uri/to/video.mp4", "title":"My video"}\'\n```\n\nIn this case, the service will respond `202 Accepted` and ingest the video asynchronously.\n## Track users with Dynamic Metadata\nMetadata values can be a key:value where the values are predefined, but Dynamic metadata allows you to enter *any* value for a defined key.  To defined a dynamic metadata pair use:\n``` "metadata":[{"dynamicKey": "__dynamicKey__"}] ```\n\nThe double underscore on both sides of the value allows any variable to be added for a given video session. Added the the url you might have:\n``` <iframe type="text/html" src="https://embed.api.video/vod/vi6QvU9dhYCzW3BpPvPsZUa8?metadata[classUserName]=Doug" width="960" height="320" frameborder="0" scrollling="no"></iframe> ```\n\n\nThis video session will be tagged as watched by Doug - allowing for in-depth analysis on how each viewer interacts with the videos.\n### We have tutorials on:\n* [Creating and uploading videos](https://api.video/blog/tutorials/video-upload-tutorial)\n* [Uploading large videos](https://api.video/blog/tutorials/video-upload-tutorial-large-videos)\n\n\n* [Using tags with videos](https://api.video/blog/tutorials/video-tagging-best-practices)\n* [Private videos](https://api.video/blog/tutorials/tutorial-private-videos)\n* [Using Dynamic Metadata](https://api.video/blog/tutorials/dynamic-metadata)\n\n* Full list of [tutorials](https://api.video/blog/endpoints/video-create) that demonstrate this endpoint.\n',
      operationId: 'POST-video',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/videos/:videoId', ({ params }) => { throw new Error('Not implemented') }, {
    params: VideosModel.GETVideoParams,
    response: { 200: 'Video', 404: 'NotFound' },
    detail: {
      tags: ['Videos'],
      summary: 'Show a video',
      description:
        'This call provides the same JSON information provided on video creation. For private videos, it will generate a unique token url. Use this to retrieve any details you need about a video, or set up a private viewing URL. Tutorials using [video GET](https://api.video/blog/endpoints/video-get).',
      operationId: 'GET-video',
      security: [{ bearerAuth: [] }],
    },
  })
  .delete('/videos/:videoId', ({ params }) => { throw new Error('Not implemented') }, {
    params: VideosModel.DELETEVideoParams,
    response: { 204: t.Void(), 404: 'NotFound' },
    detail: {
      tags: ['Videos'],
      summary: 'Delete a video',
      description:
        'If you do not need a video any longer, you can send a request to delete it. All you need is the videoId. Tutorials using [video deletion](https://api.video/blog/endpoints/video-delete).',
      operationId: 'DELETE-video',
      security: [{ bearerAuth: [] }],
    },
  })
  .patch('/videos/:videoId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: VideosModel.PATCHVideoParams,
    body: 'VideoUpdatePayload',
    response: { 200: 'Video', 400: 'BadRequest', 404: 'NotFound' },
    detail: {
      tags: ['Videos'],
      summary: 'Update a video',
      description:
        'Use this endpoint to update the parameters associated with your video. The video you are updating is determined by the video ID you provide in the path. For each parameter you want to update, include the update in the request body. NOTE: If you are updating an array, you must provide the entire array as what you provide here overwrites what is in the system rather than appending to it. Tutorials using [video update](https://api.video/blog/endpoints/video-update).',
      operationId: 'PATCH-video',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/videos/:videoId/captions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: VideosModel.GETVideosVideoIdCaptionsParams,
    query: VideosModel.GETVideosVideoIdCaptionsQuery,
    response: { 200: 'CaptionsListResponse', 404: 'NotFound' },
    detail: {
      tags: ['Captions'],
      summary: 'List video captions',
      description: 'Retrieve a list of available captions for the videoId you provide.',
      operationId: 'GET_videos-videoId-captions',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/videos/:videoId/captions/:language', ({ params }) => { throw new Error('Not implemented') }, {
    params: VideosModel.GETVideosVideoIdCaptionsLanguageParams,
    response: { 200: 'Subtitle', 404: 'NotFound' },
    detail: {
      tags: ['Captions'],
      summary: 'Show a caption',
      description:
        'Display a caption for a video in a specific language. If the language is available, the caption is returned. Otherwise, you will get a response indicating the caption was not found.\nTutorials that use the [captions endpoint](https://api.video/blog/endpoints/captions).',
      operationId: 'GET_videos-videoId-captions-language',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/videos/:videoId/captions/:language', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: VideosModel.POSTVideosVideoIdCaptionsLanguageParams,
    body: VideosModel.POSTVideosVideoIdCaptionsLanguageBody,
    response: { 200: 'Subtitle', 400: 'BadRequest', 404: 'NotFound' },
    detail: {
      tags: ['Captions'],
      summary: 'Upload a caption',
      description:
        'Upload a VTT file to add captions to your video.\n Read our [captioning tutorial](https://api.video/blog/tutorials/adding-captions) for more details.',
      operationId: 'POST_videos-videoId-captions-language',
      security: [{ bearerAuth: [] }],
    },
  })
  .delete('/videos/:videoId/captions/:language', ({ params }) => { throw new Error('Not implemented') }, {
    params: VideosModel.DELETEVideosVideoIdCaptionsLanguageParams,
    response: { 204: t.Void(), 404: 'NotFound' },
    detail: {
      tags: ['Captions'],
      summary: 'Delete a caption',
      description:
        'Delete a caption in a specific language by providing the video ID for the video you want to delete the caption from and the language the caption is in.',
      operationId: 'DELETE_videos-videoId-captions-language',
      security: [{ bearerAuth: [] }],
    },
  })
  .patch('/videos/:videoId/captions/:language', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: VideosModel.PATCHVideosVideoIdCaptionsLanguageParams,
    body: 'CaptionsUpdatePayload',
    response: { 200: 'Subtitle', 400: 'BadRequest', 404: 'NotFound' },
    detail: {
      tags: ['Captions'],
      summary: 'Update caption',
      description: 'To have the captions on automatically, use this PATCH to set default: true.',
      operationId: 'PATCH_videos-videoId-captions-language',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/videos/:videoId/chapters', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: VideosModel.GETVideosVideoIdChaptersParams,
    query: VideosModel.GETVideosVideoIdChaptersQuery,
    response: { 200: 'ChaptersListResponse', 404: 'NotFound' },
    detail: {
      tags: ['Chapters'],
      summary: 'List video chapters',
      description: 'Retrieve a list of all chapters for a specified video.',
      operationId: 'GET_videos-videoId-chapters',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/videos/:videoId/chapters/:language', ({ params }) => { throw new Error('Not implemented') }, {
    params: VideosModel.GETVideosVideoIdChaptersLanguageParams,
    response: { 200: 'Chapter', 404: 'NotFound' },
    detail: {
      tags: ['Chapters'],
      summary: 'Show a chapter',
      description:
        'Chapters help your viewers find the sections of the video they are most interested in viewing. Tutorials that use the [chapters endpoint](https://api.video/blog/endpoints/chapters).',
      operationId: 'GET_videos-videoId-chapters-language',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/videos/:videoId/chapters/:language', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: VideosModel.POSTVideosVideoIdChaptersLanguageParams,
    body: VideosModel.POSTVideosVideoIdChaptersLanguageBody,
    response: { 200: 'Chapter', 400: 'BadRequest', 404: 'NotFound' },
    detail: {
      tags: ['Chapters'],
      summary: 'Upload a chapter',
      description:
        'Chapters help break the video into sections. Read our [tutorial](https://api.video/blog/tutorials/adding-chapters-to-your-videos) for more details.',
      operationId: 'POST_videos-videoId-chapters-language',
      security: [{ bearerAuth: [] }],
    },
  })
  .delete('/videos/:videoId/chapters/:language', ({ params }) => { throw new Error('Not implemented') }, {
    params: VideosModel.DELETEVideosVideoIdChaptersLanguageParams,
    response: { 204: t.Void(), 404: 'NotFound' },
    detail: {
      tags: ['Chapters'],
      summary: 'Delete a chapter',
      operationId: 'DELETE_videos-videoId-chapters-language',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/videos/:videoId/source', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: VideosModel.POSTVideosVideoIdSourceParams,
    headers: VideosModel.POSTVideosVideoIdSourceHeaders,
    body: VideosModel.POSTVideosVideoIdSourceBody,
    response: { 201: 'Video', 400: 'BadRequest', 404: 'NotFound' },
    detail: {
      tags: ['Videos'],
      summary: 'Upload a video',
      description:
        "To upload a video to the videoId you created. Replace {videoId} with the id you'd like to use, {access_token} with your token, and /path/to/video.mp4 with the path to the video you'd like to upload. You can only upload your video to the videoId once.\n```bash\ncurl https://ws.api.video/videos/{videoId}/source \\\n  -H 'Authorization: Bearer {access_token}' \\\n  -F file=@/path/to/video.mp4\n\n  ```\nTutorials using [video upload](https://api.video/blog/endpoints/video-upload).",
      operationId: 'POST_videos-videoId-source',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/videos/:videoId/status', ({ params }) => { throw new Error('Not implemented') }, {
    params: VideosModel.GETVideoStatusParams,
    response: { 200: 'Videostatus', 404: 'NotFound' },
    detail: {
      tags: ['Videos'],
      summary: 'Show video status',
      description:
        'This API provides upload status & encoding status to determine when the video is uploaded or ready to playback. Once encoding is completed, the response also lists the available stream qualities. Tutorials using [video status](https://api.video/blog/endpoints/video-status).',
      operationId: 'GET-video-status',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/videos/:videoId/thumbnail', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: VideosModel.POSTVideosVideoIdThumbnailParams,
    body: VideosModel.POSTVideosVideoIdThumbnailBody,
    response: { 200: 'Video', 400: 'BadRequest', 404: 'NotFound' },
    detail: {
      tags: ['Videos'],
      summary: 'Upload a thumbnail',
      description:
        'The thumbnail is the poster that appears in the player window before video playback begins.\nThis endpoint allows you to upload an image for the thumbnail.\nTo select a still frame from the video using a time stamp, use [Pick a Thumbnail](https://docs.api.video/reference#patch_videos-videoid-thumbnail) to pick a time in the video. \nNote: There may be a short delay before the new thumbnail is delivered to our CDN.\nTutorials using [Thumbnail upload](https://api.video/blog/endpoints/videos-upload-a-thumbnail).',
      operationId: 'POST_videos-videoId-thumbnail',
      security: [{ bearerAuth: [] }],
    },
  })
  .patch('/videos/:videoId/thumbnail', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: VideosModel.PATCHVideosVideoIdThumbnailParams,
    body: 'VideoThumbnailPickPayload',
    response: { 200: 'Video', 404: 'NotFound' },
    detail: {
      tags: ['Videos'],
      summary: 'Pick a thumbnail',
      description:
        "Pick a thumbnail from the given time code. If you'd like to upload an image for your thumbnail, use the [Upload a Thumbnail](https://docs.api.video/reference#post_videos-videoid-thumbnail) endpoint. There may be a short delay for the thumbnail to update.\nTutorials using [Thumbnail picking](https://api.video/blog/endpoints/video-pick-a-thumbnail).",
      operationId: 'PATCH_videos-videoId-thumbnail',
      security: [{ bearerAuth: [] }],
    },
  })
