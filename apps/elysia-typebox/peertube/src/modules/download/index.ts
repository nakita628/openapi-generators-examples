import { Elysia, t } from 'elysia'
import { DownloadModel } from './model'

export const download = new Elysia().get(
  '/download/videos/generate/:videoIdOrUUID',
  ({ params, query }) => { throw new Error('Not implemented') },
  {
    params: DownloadModel.downloadVideoFileParams,
    query: DownloadModel.downloadVideoFileQuery,
    response: { 200: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Video Download'],
      summary: 'Download video file',
      description:
        'Generate a mp4 container that contains at most 1 video stream and at most 1 audio stream. Mainly used to merge the HLS audio only video file and the HLS video only resolution file.',
      operationId: 'downloadVideoFile',
    },
  },
)
