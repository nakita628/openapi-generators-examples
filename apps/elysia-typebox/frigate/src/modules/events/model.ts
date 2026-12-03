import { t, type UnwrapSchema } from 'elysia'
import { EventResponseSchema } from '../../components/schemas'

export const EventsModel = {
  events_events_getQuery: t.Object({
    camera: t.Optional(t.Union([t.String(), t.Null()], { title: 'Camera', default: 'all' })),
    cameras: t.Optional(t.Union([t.String(), t.Null()], { title: 'Cameras', default: 'all' })),
    label: t.Optional(t.Union([t.String(), t.Null()], { title: 'Label', default: 'all' })),
    labels: t.Optional(t.Union([t.String(), t.Null()], { title: 'Labels', default: 'all' })),
    sub_label: t.Optional(t.Union([t.String(), t.Null()], { title: 'Sub Label', default: 'all' })),
    sub_labels: t.Optional(
      t.Union([t.String(), t.Null()], { title: 'Sub Labels', default: 'all' }),
    ),
    attributes: t.Optional(
      t.Union([t.String(), t.Null()], { title: 'Attributes', default: 'all' }),
    ),
    zone: t.Optional(t.Union([t.String(), t.Null()], { title: 'Zone', default: 'all' })),
    zones: t.Optional(t.Union([t.String(), t.Null()], { title: 'Zones', default: 'all' })),
    limit: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        title: 'Limit',
        default: 100,
      }),
    ),
    offset: t.Optional(
      t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991 }), t.Null()], {
        title: 'Offset',
        default: 0,
      }),
    ),
    after: t.Optional(t.Union([t.Number(), t.Null()], { title: 'After' })),
    before: t.Optional(t.Union([t.Number(), t.Null()], { title: 'Before' })),
    time_range: t.Optional(
      t.Union([t.String(), t.Null()], { title: 'Time Range', default: '00:00,24:00' }),
    ),
    has_clip: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], { title: 'Has Clip' }),
    ),
    has_snapshot: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], { title: 'Has Snapshot' }),
    ),
    in_progress: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], { title: 'In Progress' }),
    ),
    include_thumbnails: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        title: 'Include Thumbnails',
        default: 1,
      }),
    ),
    min_score: t.Optional(t.Union([t.Number(), t.Null()], { title: 'Min Score' })),
    max_score: t.Optional(t.Union([t.Number(), t.Null()], { title: 'Max Score' })),
    min_speed: t.Optional(t.Union([t.Number(), t.Null()], { title: 'Min Speed' })),
    max_speed: t.Optional(t.Union([t.Number(), t.Null()], { title: 'Max Speed' })),
    recognized_license_plate: t.Optional(
      t.Union([t.String(), t.Null()], { title: 'Recognized License Plate', default: 'all' }),
    ),
    is_submitted: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], { title: 'Is Submitted' }),
    ),
    min_length: t.Optional(t.Union([t.Number(), t.Null()], { title: 'Min Length' })),
    max_length: t.Optional(t.Union([t.Number(), t.Null()], { title: 'Max Length' })),
    event_id: t.Optional(t.Union([t.String(), t.Null()], { title: 'Event Id' })),
    sort: t.Optional(t.Union([t.String(), t.Null()], { title: 'Sort' })),
    timezone: t.Optional(t.Union([t.String(), t.Null()], { title: 'Timezone', default: 'UTC' })),
  }),
  events_events_getResponse200: t.Array(EventResponseSchema, {
    title: 'Response Events Events Get',
  }),
  events_explore_events_explore_getQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Limit', default: 10 })),
  }),
  events_explore_events_explore_getResponse200: t.Array(EventResponseSchema, {
    title: 'Response Events Explore Events Explore Get',
  }),
  events_search_events_search_getQuery: t.Object({
    query: t.Optional(t.Union([t.String(), t.Null()], { title: 'Query' })),
    event_id: t.Optional(t.Union([t.String(), t.Null()], { title: 'Event Id' })),
    search_type: t.Optional(
      t.Union([t.String(), t.Null()], { title: 'Search Type', default: 'thumbnail' }),
    ),
    include_thumbnails: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        title: 'Include Thumbnails',
        default: 1,
      }),
    ),
    limit: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], {
        title: 'Limit',
        default: 50,
      }),
    ),
    offset: t.Optional(
      t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991 }), t.Null()], {
        title: 'Offset',
        default: 0,
      }),
    ),
    cameras: t.Optional(t.Union([t.String(), t.Null()], { title: 'Cameras', default: 'all' })),
    labels: t.Optional(t.Union([t.String(), t.Null()], { title: 'Labels', default: 'all' })),
    sub_labels: t.Optional(
      t.Union([t.String(), t.Null()], { title: 'Sub Labels', default: 'all' }),
    ),
    attributes: t.Optional(
      t.Union([t.String(), t.Null()], { title: 'Attributes', default: 'all' }),
    ),
    zones: t.Optional(t.Union([t.String(), t.Null()], { title: 'Zones', default: 'all' })),
    after: t.Optional(t.Union([t.Number(), t.Null()], { title: 'After' })),
    before: t.Optional(t.Union([t.Number(), t.Null()], { title: 'Before' })),
    time_range: t.Optional(
      t.Union([t.String(), t.Null()], { title: 'Time Range', default: '00:00,24:00' }),
    ),
    has_clip: t.Optional(t.Union([t.Boolean(), t.Null()], { title: 'Has Clip' })),
    has_snapshot: t.Optional(t.Union([t.Boolean(), t.Null()], { title: 'Has Snapshot' })),
    is_submitted: t.Optional(t.Union([t.Boolean(), t.Null()], { title: 'Is Submitted' })),
    timezone: t.Optional(t.Union([t.String(), t.Null()], { title: 'Timezone', default: 'UTC' })),
    min_score: t.Optional(t.Union([t.Number(), t.Null()], { title: 'Min Score' })),
    max_score: t.Optional(t.Union([t.Number(), t.Null()], { title: 'Max Score' })),
    min_speed: t.Optional(t.Union([t.Number(), t.Null()], { title: 'Min Speed' })),
    max_speed: t.Optional(t.Union([t.Number(), t.Null()], { title: 'Max Speed' })),
    recognized_license_plate: t.Optional(
      t.Union([t.String(), t.Null()], { title: 'Recognized License Plate', default: 'all' }),
    ),
    sort: t.Optional(t.Union([t.String(), t.Null()], { title: 'Sort' })),
  }),
  events_search_events_search_getResponse200: t.Unknown(),
  events_summary_events_summary_getQuery: t.Object({
    timezone: t.Optional(t.Union([t.String(), t.Null()], { title: 'Timezone', default: 'UTC' })),
    has_clip: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], { title: 'Has Clip' }),
    ),
    has_snapshot: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], { title: 'Has Snapshot' }),
    ),
  }),
  events_summary_events_summary_getResponse200: t.Unknown(),
  event_events__event_id__getParams: t.Object({ camera_name: t.String({ title: 'Event Id' }) }),
  delete_event_events__event_id__deleteParams: t.Object({
    camera_name: t.String({ title: 'Event Id' }),
  }),
  send_to_plus_events__event_id__plus_postParams: t.Object({
    camera_name: t.String({ title: 'Event Id' }),
  }),
  false_positive_events__event_id__false_positive_putParams: t.Object({
    camera_name: t.String({ title: 'Event Id' }),
  }),
  set_sub_label_events__event_id__sub_label_postParams: t.Object({
    camera_name: t.String({ title: 'Event Id' }),
  }),
  set_plate_events__event_id__recognized_license_plate_postParams: t.Object({
    camera_name: t.String({ title: 'Event Id' }),
  }),
  set_attributes_events__event_id__attributes_postParams: t.Object({
    camera_name: t.String({ title: 'Event Id' }),
  }),
  set_description_events__event_id__description_postParams: t.Object({
    camera_name: t.String({ title: 'Event Id' }),
  }),
  regenerate_description_events__event_id__description_regenerate_putParams: t.Object({
    camera_name: t.String({ title: 'Event Id' }),
  }),
  regenerate_description_events__event_id__description_regenerate_putQuery: t.Object({
    source: t.Optional(
      t.Union(
        [
          t.UnionEnum(['thumbnails', 'snapshot'], {
            title: 'RegenerateDescriptionEnum',
            default: undefined,
          }),
          t.Null(),
        ],
        { title: 'Source', default: 'thumbnails' },
      ),
    ),
    force: t.Optional(t.Union([t.Boolean(), t.Null()], { title: 'Force', default: false })),
  }),
  create_event_events__camera_name___label__create_postParams: t.Object({
    camera_name: t.String({ title: 'Camera Name' }),
    label: t.String({ title: 'Label' }),
  }),
  end_event_events__event_id__end_putParams: t.Object({
    camera_name: t.String({ title: 'Event Id' }),
  }),
  event_snapshot_events__event_id__snapshot_jpg_getParams: t.Object({
    camera_name: t.String({ title: 'Event Id' }),
  }),
  event_snapshot_events__event_id__snapshot_jpg_getQuery: t.Object({
    download: t.Optional(t.Union([t.Boolean(), t.Null()], { title: 'Download', default: false })),
    timestamp: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], { title: 'Timestamp' }),
    ),
    bbox: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], { title: 'Bbox' }),
    ),
    crop: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], { title: 'Crop' }),
    ),
    height: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], { title: 'Height' }),
    ),
    quality: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()], { title: 'Quality' }),
    ),
  }),
  event_snapshot_events__event_id__snapshot_jpg_getResponse200: t.Unknown(),
  event_thumbnail_events__event_id__thumbnail__extension__getParams: t.Object({
    camera_name: t.String({ title: 'Event Id' }),
    extension: t.UnionEnum(['webp', 'png', 'jpg', 'jpeg'], {
      title: 'Extension',
      default: undefined,
    }),
  }),
  event_thumbnail_events__event_id__thumbnail__extension__getQuery: t.Object({
    max_cache_age: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Max Cache Age',
        description: 'Max cache age in seconds. Default 30 days in seconds.',
        default: 2592000,
      }),
    ),
    format: t.Optional(t.UnionEnum(['ios', 'android'], { title: 'Format', default: 'ios' })),
  }),
  event_thumbnail_events__event_id__thumbnail__extension__getResponse200: t.Unknown(),
  event_snapshot_clean_events__event_id__snapshot_clean_webp_getParams: t.Object({
    camera_name: t.String({ title: 'Event Id' }),
  }),
  event_snapshot_clean_events__event_id__snapshot_clean_webp_getQuery: t.Object({
    download: t.Optional(t.Boolean({ title: 'Download', default: false })),
  }),
  event_snapshot_clean_events__event_id__snapshot_clean_webp_getResponse200: t.Unknown(),
  event_clip_events__event_id__clip_mp4_getParams: t.Object({
    camera_name: t.String({ title: 'Event Id' }),
  }),
  event_clip_events__event_id__clip_mp4_getQuery: t.Object({
    padding: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        title: 'Padding',
        description: 'Padding to apply to clip.',
        default: 0,
      }),
    ),
  }),
  event_clip_events__event_id__clip_mp4_getResponse200: t.Unknown(),
  event_preview_events__event_id__preview_gif_getParams: t.Object({
    camera_name: t.String({ title: 'Event Id' }),
  }),
  event_preview_events__event_id__preview_gif_getResponse200: t.Unknown(),
} as const

export type EventsModel = { [k in keyof typeof EventsModel]: UnwrapSchema<(typeof EventsModel)[k]> }
