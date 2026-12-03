import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  GenericResponseSchema,
  ReviewActivityMotionResponseSchema,
  ReviewSegmentResponseSchema,
  ReviewSummaryResponseSchema,
  SeverityEnumSchema,
} from '../components'

const t = initTRPC.create()

export const reviewRouter = t.router({
  getReview: t.procedure
    .input(
      type({
        'cameras?': 'string',
        'labels?': 'string',
        'zones?': 'string',
        'reviewed?': 'number.integer',
        'limit?': 'number.integer',
        'severity?': SeverityEnumSchema,
        'before?': 'number',
        'after?': 'number',
        'sort?': 'string',
      }),
    )
    .output(type(ReviewSegmentResponseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReviewSummary: t.procedure
    .input(
      type({
        'cameras?': 'string',
        'labels?': 'string',
        'zones?': 'string',
        'timezone?': 'string',
      }),
    )
    .output(ReviewSummaryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReviewActivityMotion: t.procedure
    .input(
      type({
        'cameras?': 'string',
        'before?': 'number',
        'after?': 'number',
        'scale?': 'number.integer',
      }),
    )
    .output(type(ReviewActivityMotionResponseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReviewEventEventId: t.procedure
    .input(type({ event_id: 'string' }))
    .output(ReviewSegmentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReviewReviewId: t.procedure
    .input(type({ review_id: 'string' }))
    .output(ReviewSegmentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putReviewReviewIdRegenerateDescription: t.procedure
    .input(type({ review_id: 'string' }))
    .output(GenericResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReviewReviewIdViewed: t.procedure
    .input(type({ review_id: 'string' }))
    .output(GenericResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReviewSummarizeStartStartTsEndEndTs: t.procedure
    .input(type({ start_ts: 'number', end_ts: 'number' }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReviewReviewIdClipMp4: t.procedure
    .input(
      type({
        review_id: 'string',
        'padding?': type('number.integer').describe('Padding to apply to clip.'),
      }),
    )
    .output(type('unknown'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReviewEventIdPreview: t.procedure
    .input(type({ event_id: 'string', 'format?': "'gif' | 'mp4'" }))
    .output(type('unknown'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
