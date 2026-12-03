import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { OpenLiveStreamDtoSchema } from '../components'

export const liveStreamsHandler = new Hono()
  .post(
    '/LiveStreams/Close',
    sValidator('query', z.object({ liveStreamId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/LiveStreams/Open',
    sValidator(
      'query',
      z.object({
        openToken: z.string().exactOptional(),
        userId: z.uuid().exactOptional(),
        playSessionId: z.string().exactOptional(),
        maxStreamingBitrate: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        startTimeTicks: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        audioStreamIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        subtitleStreamIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        maxAudioChannels: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        itemId: z.uuid().exactOptional(),
        enableDirectPlay: z.stringbool().exactOptional(),
        enableDirectStream: z.stringbool().exactOptional(),
        alwaysBurnInSubtitleWhenTranscoding: z.stringbool().exactOptional(),
      }),
    ),
    sValidator('json', OpenLiveStreamDtoSchema.meta({ description: 'Open live stream dto.' })),
    (c) => { throw new Error('Not implemented') },
  )
