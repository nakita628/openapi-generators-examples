import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  LiveStreamCreatePayloadSchema,
  LiveStreamThumbnailUploadPayloadSchema,
  LiveStreamUpdatePayloadSchema,
} from '../components'

export const liveStreamsHandler = new Hono()
  .get(
    '/live-streams',
    tbValidator(
      'query',
      Type.Object({
        streamKey: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        sortBy: Type.Optional(Type.String()),
        sortOrder: Type.Optional(Type.Union([Type.Literal('asc'), Type.Literal('desc')])),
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
  .post('/live-streams', tbValidator('json', LiveStreamCreatePayloadSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/live-streams/:liveStreamId',
    tbValidator('param', Type.Object({ liveStreamId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/live-streams/:liveStreamId',
    tbValidator('param', Type.Object({ liveStreamId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/live-streams/:liveStreamId',
    tbValidator('param', Type.Object({ liveStreamId: Type.String() })),
    tbValidator('json', LiveStreamUpdatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/live-streams/:liveStreamId/thumbnail',
    tbValidator('param', Type.Object({ liveStreamId: Type.String() })),
    tbValidator('form', LiveStreamThumbnailUploadPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/live-streams/:liveStreamId/thumbnail',
    tbValidator('param', Type.Object({ liveStreamId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
