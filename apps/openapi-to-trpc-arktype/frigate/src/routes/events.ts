import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  EventCreateResponseSchema,
  EventMultiDeleteResponseSchema,
  EventResponseSchema,
  EventUploadPlusResponseSchema,
  EventsDeleteBodySchema,
  ExtensionSchema,
  GenericResponseSchema,
  RegenerateDescriptionEnumSchema,
} from '../components'

const t = initTRPC.create()

export const eventsRouter = t.router({
  getEvents: t.procedure
    .input(
      type({
        'camera?': 'string | null',
        'cameras?': 'string | null',
        'label?': 'string | null',
        'labels?': 'string | null',
        'sub_label?': 'string | null',
        'sub_labels?': 'string | null',
        'attributes?': 'string | null',
        'zone?': 'string | null',
        'zones?': 'string | null',
        'limit?': 'number.integer | null',
        'offset?': 'number.integer >= 0 | null',
        'after?': 'number | null',
        'before?': 'number | null',
        'time_range?': 'string | null',
        'has_clip?': 'number.integer | null',
        'has_snapshot?': 'number.integer | null',
        'in_progress?': 'number.integer | null',
        'include_thumbnails?': 'number.integer | null',
        'min_score?': 'number | null',
        'max_score?': 'number | null',
        'min_speed?': 'number | null',
        'max_speed?': 'number | null',
        'recognized_license_plate?': 'string | null',
        'is_submitted?': 'number.integer | null',
        'min_length?': 'number | null',
        'max_length?': 'number | null',
        'event_id?': 'string | null',
        'sort?': 'string | null',
        'timezone?': 'string | null',
      }),
    )
    .output(type(EventResponseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsExplore: t.procedure
    .input(type({ 'limit?': 'number.integer' }))
    .output(type(EventResponseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsSearch: t.procedure
    .input(
      type({
        'query?': 'string | null',
        'event_id?': 'string | null',
        'search_type?': 'string | null',
        'include_thumbnails?': 'number.integer | null',
        'limit?': 'number.integer | null',
        'offset?': 'number.integer >= 0 | null',
        'cameras?': 'string | null',
        'labels?': 'string | null',
        'sub_labels?': 'string | null',
        'attributes?': 'string | null',
        'zones?': 'string | null',
        'after?': 'number | null',
        'before?': 'number | null',
        'time_range?': 'string | null',
        'has_clip?': 'boolean | null',
        'has_snapshot?': 'boolean | null',
        'is_submitted?': 'boolean | null',
        'timezone?': 'string | null',
        'min_score?': 'number | null',
        'max_score?': 'number | null',
        'min_speed?': 'number | null',
        'max_speed?': 'number | null',
        'recognized_license_plate?': 'string | null',
        'sort?': 'string | null',
      }),
    )
    .output(type('unknown'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsSummary: t.procedure
    .input(
      type({
        'timezone?': 'string | null',
        'has_clip?': 'number.integer | null',
        'has_snapshot?': 'number.integer | null',
      }),
    )
    .output(type('unknown'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsEventId: t.procedure
    .input(type({ event_id: 'string' }))
    .output(EventResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEventsEventId: t.procedure
    .input(type({ event_id: 'string' }))
    .output(GenericResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventsEventIdPlus: t.procedure
    .input(type({ event_id: 'string', 'include_annotation?': 'number.integer' }))
    .output(EventUploadPlusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEventsEventIdFalsePositive: t.procedure
    .input(type({ event_id: 'string' }))
    .output(EventUploadPlusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventsEventIdSubLabel: t.procedure
    .input(
      type({
        event_id: 'string',
        subLabel: type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        'subLabelScore?': 'number > 0 & number <= 1 | null',
        'camera?': 'string | null',
      }),
    )
    .output(GenericResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventsEventIdRecognizedLicensePlate: t.procedure
    .input(
      type({
        event_id: 'string',
        recognizedLicensePlate: type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        'recognizedLicensePlateScore?': 'number > 0 & number <= 1 | null',
      }),
    )
    .output(GenericResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventsEventIdAttributes: t.procedure
    .input(type({ event_id: 'string', 'attributes?': 'string[]' }))
    .output(GenericResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventsEventIdDescription: t.procedure
    .input(type({ event_id: 'string', description: 'string | null' }))
    .output(GenericResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEventsEventIdDescriptionRegenerate: t.procedure
    .input(
      type({
        event_id: 'string',
        'source?': type(RegenerateDescriptionEnumSchema).or('null'),
        'force?': 'boolean | null',
      }),
    )
    .output(GenericResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEvents: t.procedure
    .input(EventsDeleteBodySchema)
    .output(EventMultiDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventsCameraNameLabelCreate: t.procedure
    .input(
      type({
        camera_name: 'string',
        label: 'string',
        'sub_label?': 'string | null',
        'score?': 'number | null',
        'duration?': 'number.integer | null',
        'include_recording?': 'boolean | null',
        'draw?': 'unknown | null',
        'pre_capture?': 'number.integer | null',
      }),
    )
    .output(EventCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEventsEventIdEnd: t.procedure
    .input(type({ event_id: 'string', 'end_time?': 'number | null' }))
    .output(GenericResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsEventIdSnapshotJpg: t.procedure
    .input(
      type({
        event_id: 'string',
        'download?': 'boolean | null',
        'timestamp?': 'number.integer | null',
        'bbox?': 'number.integer | null',
        'crop?': 'number.integer | null',
        'height?': 'number.integer | null',
        'quality?': 'number.integer | null',
      }),
    )
    .output(type('unknown'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsEventIdThumbnailExtension: t.procedure
    .input(
      type({
        event_id: 'string',
        extension: ExtensionSchema,
        'max_cache_age?': type('number.integer').describe(
          'Max cache age in seconds. Default 30 days in seconds.',
        ),
        'format?': "'ios' | 'android'",
      }),
    )
    .output(type('unknown'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsEventIdSnapshotCleanWebp: t.procedure
    .input(type({ event_id: 'string', 'download?': 'boolean' }))
    .output(type('unknown'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsEventIdClipMp4: t.procedure
    .input(
      type({
        event_id: 'string',
        'padding?': type('number.integer').describe('Padding to apply to clip.'),
      }),
    )
    .output(type('unknown'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsEventIdPreviewGif: t.procedure
    .input(type({ event_id: 'string' }))
    .output(type('unknown'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
