import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  CaptionsUpdatePayloadSchema,
  CaptionsUploadPayloadSchema,
  ChaptersUpdatePayloadSchema,
  VideoCreatePayloadSchema,
  VideoThumbnailPickPayloadSchema,
  VideoThumbnailUploadPayloadSchema,
  VideoUpdatePayloadSchema,
  VideoUploadPayloadSchema,
} from '../components'

export const videosHandler = new Hono()
  .get(
    '/videos',
    tbValidator(
      'query',
      Type.Object({
        title: Type.Optional(Type.String()),
        tags: Type.Optional(Type.Array(Type.String())),
        metadata: Type.Optional(Type.Array(Type.String())),
        description: Type.Optional(Type.String()),
        liveStreamId: Type.Optional(Type.String()),
        sortBy: Type.Optional(Type.String()),
        sortOrder: Type.Optional(Type.String()),
        currentPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/videos', tbValidator('json', VideoCreatePayloadSchema), (c) => { throw new Error('Not implemented') })
  .get('/videos/:videoId', tbValidator('param', Type.Object({ videoId: Type.String() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/videos/:videoId',
    tbValidator('param', Type.Object({ videoId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/videos/:videoId',
    tbValidator('param', Type.Object({ videoId: Type.String() })),
    tbValidator('json', VideoUpdatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/videos/:videoId/captions',
    tbValidator('param', Type.Object({ videoId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        currentPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/videos/:videoId/captions/:language',
    tbValidator('param', Type.Object({ videoId: Type.String(), language: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/videos/:videoId/captions/:language',
    tbValidator('param', Type.Object({ videoId: Type.String(), language: Type.String() })),
    tbValidator('form', CaptionsUploadPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/videos/:videoId/captions/:language',
    tbValidator('param', Type.Object({ videoId: Type.String(), language: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/videos/:videoId/captions/:language',
    tbValidator('param', Type.Object({ videoId: Type.String(), language: Type.String() })),
    tbValidator('json', CaptionsUpdatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/videos/:videoId/chapters',
    tbValidator('param', Type.Object({ videoId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        currentPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/videos/:videoId/chapters/:language',
    tbValidator('param', Type.Object({ videoId: Type.String(), language: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/videos/:videoId/chapters/:language',
    tbValidator('param', Type.Object({ videoId: Type.String(), language: Type.String() })),
    tbValidator('form', ChaptersUpdatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/videos/:videoId/chapters/:language',
    tbValidator('param', Type.Object({ videoId: Type.String(), language: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/videos/:videoId/source',
    tbValidator('param', Type.Object({ videoId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'content-range': Type.Optional(Type.String({ pattern: '^bytes [0-9]*-[0-9]*\\/[0-9]*$' })),
      }),
    ),
    tbValidator('form', VideoUploadPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/videos/:videoId/status',
    tbValidator('param', Type.Object({ videoId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/videos/:videoId/thumbnail',
    tbValidator('param', Type.Object({ videoId: Type.String() })),
    tbValidator('form', VideoThumbnailUploadPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/videos/:videoId/thumbnail',
    tbValidator('param', Type.Object({ videoId: Type.String() })),
    tbValidator('json', VideoThumbnailPickPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
