import { t, type UnwrapSchema } from 'elysia'

export const UploadModel = {
  POST_uploadQuery: t.Object({ token: t.String() }),
  POST_uploadHeaders: t.Object({
    'content-range': t.Optional(t.String({ pattern: '^bytes [0-9]*-[0-9]*\\/[0-9]*$' })),
  }),
  POST_uploadBody: t.Form({
    file: t.File({
      example: 'path/to/video/video.mp4',
      description: 'The path to the video you want to upload.',
    }),
    videoId: t.Optional(
      t.String({
        description:
          'The video id returned by the first call to this endpoint in a large video upload scenario.',
      }),
    ),
  }),
} as const

export type UploadModel = { [k in keyof typeof UploadModel]: UnwrapSchema<(typeof UploadModel)[k]> }
