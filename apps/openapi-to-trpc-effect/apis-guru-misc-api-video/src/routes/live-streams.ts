import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  LiveStreamCreatePayloadSchema,
  LiveStreamListResponseSchema,
  LiveStreamSchema,
} from '../components'

const t = initTRPC.create()

export const liveStreamsRouter = t.router({
  getLiveStreams: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          streamKey: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          sortBy: Schema.optionalKey(Schema.String),
          sortOrder: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
          currentPage: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          pageSize: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(25)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LiveStreamListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLiveStreams: t.procedure
    .input(Schema.toStandardSchemaV1(LiveStreamCreatePayloadSchema))
    .output(Schema.toStandardSchemaV1(LiveStreamSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLiveStreamsLiveStreamId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ liveStreamId: Schema.String })))
    .output(Schema.toStandardSchemaV1(LiveStreamSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLiveStreamsLiveStreamId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ liveStreamId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchLiveStreamsLiveStreamId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          liveStreamId: Schema.String,
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name you want to use for your live stream.',
              jsonSchemaExamples: ['My Live Stream Video'],
            }),
          ),
          playerId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The unique ID for the player associated with a live stream that you want to update.',
              jsonSchemaExamples: ['pl45KFKdlddgk654dspkze'],
            }),
          ),
          public: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'BETA FEATURE Please limit all public = false ("private") livestreams to 3,000 users. Whether your video can be viewed by everyone, or requires authentication to see it. A setting of false will require a unique token for each view.',
            }),
          ),
          record: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Use this to indicate whether you want the recording on or off. On is true, off is false.',
              jsonSchemaExamples: [true],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LiveStreamSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLiveStreamsLiveStreamIdThumbnail: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ liveStreamId: Schema.String })))
    .output(Schema.toStandardSchemaV1(LiveStreamSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLiveStreamsLiveStreamIdThumbnail: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ liveStreamId: Schema.String })))
    .output(Schema.toStandardSchemaV1(LiveStreamSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
