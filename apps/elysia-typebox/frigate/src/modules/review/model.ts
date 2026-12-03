import { t, type UnwrapSchema } from 'elysia'
import {
  ReviewActivityMotionResponseSchema,
  ReviewSegmentResponseSchema,
} from '../../components/schemas'

export const ReviewModel = {
  review_review_getQuery: t.Object({
    cameras: t.Optional(t.String({ title: 'Cameras', default: 'all' })),
    labels: t.Optional(t.String({ title: 'Labels', default: 'all' })),
    zones: t.Optional(t.String({ title: 'Zones', default: 'all' })),
    reviewed: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Reviewed' })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Limit' })),
    severity: t.Optional(
      t.UnionEnum(['alert', 'detection'], { title: 'SeverityEnum', default: undefined }),
    ),
    before: t.Optional(t.Number({ title: 'Before' })),
    after: t.Optional(t.Number({ title: 'After' })),
    sort: t.Optional(t.String({ title: 'Sort' })),
  }),
  review_review_getResponse200: t.Array(ReviewSegmentResponseSchema, {
    title: 'Response Review Review Get',
  }),
  review_summary_review_summary_getQuery: t.Object({
    cameras: t.Optional(t.String({ title: 'Cameras', default: 'all' })),
    labels: t.Optional(t.String({ title: 'Labels', default: 'all' })),
    zones: t.Optional(t.String({ title: 'Zones', default: 'all' })),
    timezone: t.Optional(t.String({ title: 'Timezone', default: 'UTC' })),
  }),
  motion_activity_review_activity_motion_getQuery: t.Object({
    cameras: t.Optional(t.String({ title: 'Cameras', default: 'all' })),
    before: t.Optional(t.Number({ title: 'Before' })),
    after: t.Optional(t.Number({ title: 'After' })),
    scale: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Scale', default: 30 })),
  }),
  motion_activity_review_activity_motion_getResponse200: t.Array(
    ReviewActivityMotionResponseSchema,
    { title: 'Response Motion Activity Review Activity Motion Get' },
  ),
  get_review_from_event_review_event__event_id__getParams: t.Object({
    event_id: t.String({ title: 'Event Id' }),
  }),
  get_review_review__review_id__getParams: t.Object({
    review_id: t.String({ title: 'Review Id' }),
  }),
  regenerate_review_description_review__review_id__regenerate_description_putParams: t.Object({
    review_id: t.String({ title: 'Review Id' }),
  }),
  set_not_reviewed_review__review_id__viewed_deleteParams: t.Object({
    review_id: t.String({ title: 'Review Id' }),
  }),
  generate_review_summary_review_summarize_start__start_ts__end__end_ts__postParams: t.Object({
    start_ts: t.Number({ title: 'Start Ts' }),
    end_ts: t.Number({ title: 'End Ts' }),
  }),
  generate_review_summary_review_summarize_start__start_ts__end__end_ts__postResponse200:
    t.Unknown(),
  review_clip_review__review_id__clip_mp4_getParams: t.Object({
    review_id: t.String({ title: 'Review Id' }),
  }),
  review_clip_review__review_id__clip_mp4_getQuery: t.Object({
    padding: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Padding',
        description: 'Padding to apply to clip.',
        default: 0,
      }),
    ),
  }),
  review_clip_review__review_id__clip_mp4_getResponse200: t.Unknown(),
  review_preview_review__event_id__preview_getParams: t.Object({
    review_id: t.String({ title: 'Event Id' }),
  }),
  review_preview_review__event_id__preview_getQuery: t.Object({
    format: t.Optional(t.UnionEnum(['gif', 'mp4'], { title: 'Format', default: 'gif' })),
  }),
  review_preview_review__event_id__preview_getResponse200: t.Unknown(),
} as const

export type ReviewModel = { [k in keyof typeof ReviewModel]: UnwrapSchema<(typeof ReviewModel)[k]> }
