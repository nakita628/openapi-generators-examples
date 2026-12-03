import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateStreamMarkerBodySchema,
  CreateStreamMarkerResponseSchema,
  GetFollowedStreamsResponseSchema,
  GetStreamKeyResponseSchema,
  GetStreamMarkersResponseSchema,
  GetStreamTagsResponseSchema,
  GetStreamsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const streamsRouter = t.router({
  getStreamsKey: t.procedure
    .input(type({ broadcaster_id: 'string' }))
    .output(GetStreamKeyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStreams: t.procedure
    .input(
      type({
        'user_id?': 'string[]',
        'user_login?': 'string[]',
        'game_id?': 'string[]',
        'type?': "'all' | 'live'",
        'language?': 'string[]',
        'first?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'before?': 'string',
        'after?': 'string',
      }),
    )
    .output(GetStreamsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStreamsFollowed: t.procedure
    .input(
      type({
        user_id: 'string',
        'first?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'after?': 'string',
      }),
    )
    .output(GetFollowedStreamsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStreamsMarkers: t.procedure
    .input(
      type({
        'user_id?': 'string',
        'video_id?': 'string',
        'first?': 'string',
        'before?': 'string',
        'after?': 'string',
      }),
    )
    .output(GetStreamMarkersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStreamsMarkers: t.procedure
    .input(CreateStreamMarkerBodySchema)
    .output(CreateStreamMarkerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStreamsTags: t.procedure
    .input(type({ broadcaster_id: 'string' }))
    .output(GetStreamTagsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
