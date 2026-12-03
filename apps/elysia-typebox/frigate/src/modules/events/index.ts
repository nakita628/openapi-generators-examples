import { Elysia } from 'elysia'
import {
  EventCreateResponseSchema,
  EventMultiDeleteResponseSchema,
  EventResponseSchema,
  EventUploadPlusResponseSchema,
  EventsAttributesBodySchema,
  EventsCreateBodySchema,
  EventsDeleteBodySchema,
  EventsDescriptionBodySchema,
  EventsEndBodySchema,
  EventsLPRBodySchema,
  EventsSubLabelBodySchema,
  GenericResponseSchema,
  HTTPValidationErrorSchema,
  SubmitPlusBodySchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { EventsModel } from './model'

export const events = new Elysia()
  .model({
    EventCreateResponse: EventCreateResponseSchema,
    EventMultiDeleteResponse: EventMultiDeleteResponseSchema,
    EventResponse: EventResponseSchema,
    EventUploadPlusResponse: EventUploadPlusResponseSchema,
    EventsAttributesBody: EventsAttributesBodySchema,
    EventsCreateBody: EventsCreateBodySchema,
    EventsDeleteBody: EventsDeleteBodySchema,
    EventsDescriptionBody: EventsDescriptionBodySchema,
    EventsEndBody: EventsEndBodySchema,
    EventsLPRBody: EventsLPRBodySchema,
    EventsSubLabelBody: EventsSubLabelBodySchema,
    GenericResponse: GenericResponseSchema,
    HTTPValidationError: HTTPValidationErrorSchema,
    SubmitPlusBody: SubmitPlusBodySchema,
    ValidationError: ValidationErrorSchema,
  })
  .get('/events', ({ query }) => { throw new Error('Not implemented') }, {
    query: EventsModel.events_events_getQuery,
    response: { 200: EventsModel.events_events_getResponse200, 422: 'HTTPValidationError' },
    detail: {
      tags: ['Events'],
      summary: 'Get events',
      description: '**Access:** Any authenticated user.\n\nReturns a list of events.',
      operationId: 'events_events_get',
      security: [{ frigateUserAuth: [] }],
    },
  })
  .get('/events/explore', ({ query }) => { throw new Error('Not implemented') }, {
    query: EventsModel.events_explore_events_explore_getQuery,
    response: {
      200: EventsModel.events_explore_events_explore_getResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['Events'],
      summary: 'Get summary of objects',
      description:
        '**Access:** Any authenticated user.\n\nGets a summary of objects from the database.\n    Returns a list of objects with a max of `limit` objects for each label.',
      operationId: 'events_explore_events_explore_get',
      security: [{ frigateUserAuth: [] }],
    },
  })
  .get('/events/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: EventsModel.events_search_events_search_getQuery,
    response: {
      200: EventsModel.events_search_events_search_getResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['Events'],
      summary: 'Search events',
      description:
        '**Access:** Any authenticated user.\n\nSearches for events in the database.\n    Returns a list of events.',
      operationId: 'events_search_events_search_get',
      security: [{ frigateUserAuth: [] }],
    },
  })
  .get('/events/summary', ({ query }) => { throw new Error('Not implemented') }, {
    query: EventsModel.events_summary_events_summary_getQuery,
    response: {
      200: EventsModel.events_summary_events_summary_getResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['Events'],
      summary: 'Events Summary',
      description: '**Access:** Any authenticated user.',
      operationId: 'events_summary_events_summary_get',
      security: [{ frigateUserAuth: [] }],
    },
  })
  .get('/events/:camera_name', ({ params }) => { throw new Error('Not implemented') }, {
    params: EventsModel.event_events__event_id__getParams,
    response: { 200: 'EventResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Events'],
      summary: 'Get event by id',
      description:
        '**Access:** Authenticated user with access to the referenced camera.\n\nGets an event by its id.',
      operationId: 'event_events__event_id__get',
      security: [{ frigateUserAuth: [] }],
    },
  })
  .delete('/events/:camera_name', ({ params }) => { throw new Error('Not implemented') }, {
    params: EventsModel.delete_event_events__event_id__deleteParams,
    response: { 200: 'GenericResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Events'],
      summary: 'Delete event',
      description:
        '**Access:** Admin role required.\n\nDeletes an event from the database.\n    Returns a success message or an error if the event is not found.',
      operationId: 'delete_event_events__event_id__delete',
      security: [{ frigateAdminAuth: [] }],
    },
  })
  .post('/events/:camera_name/plus', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: EventsModel.send_to_plus_events__event_id__plus_postParams,
    body: 'SubmitPlusBody',
    response: { 200: 'EventUploadPlusResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Events'],
      summary: 'Send event to Frigate+',
      description:
        '**Access:** Admin role required.\n\nSends an event to Frigate+.\n    Returns a success message or an error if the event is not found.',
      operationId: 'send_to_plus_events__event_id__plus_post',
      security: [{ frigateAdminAuth: [] }],
    },
  })
  .put('/events/:camera_name/false_positive', ({ params }) => { throw new Error('Not implemented') }, {
    params: EventsModel.false_positive_events__event_id__false_positive_putParams,
    response: { 200: 'EventUploadPlusResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Events'],
      summary: 'Submit false positive to Frigate+',
      description:
        '**Access:** Admin role required.\n\nSubmit an event as a false positive to Frigate+.\n    This endpoint is the same as the standard Frigate+ submission endpoint,\n    but is specifically for marking an event as a false positive.',
      operationId: 'false_positive_events__event_id__false_positive_put',
      security: [{ frigateAdminAuth: [] }],
    },
  })
  .post('/events/:camera_name/sub_label', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: EventsModel.set_sub_label_events__event_id__sub_label_postParams,
    body: 'EventsSubLabelBody',
    response: { 200: 'GenericResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Events'],
      summary: 'Set event sub label',
      description:
        "**Access:** Admin role required.\n\nSets an event's sub label.\n    Returns a success message or an error if the event is not found.",
      operationId: 'set_sub_label_events__event_id__sub_label_post',
      security: [{ frigateAdminAuth: [] }],
    },
  })
  .post('/events/:camera_name/recognized_license_plate', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: EventsModel.set_plate_events__event_id__recognized_license_plate_postParams,
    body: 'EventsLPRBody',
    response: { 200: 'GenericResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Events'],
      summary: 'Set event license plate',
      description:
        "**Access:** Admin role required.\n\nSets an event's license plate.\n    Returns a success message or an error if the event is not found.",
      operationId: 'set_plate_events__event_id__recognized_license_plate_post',
      security: [{ frigateAdminAuth: [] }],
    },
  })
  .post('/events/:camera_name/attributes', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: EventsModel.set_attributes_events__event_id__attributes_postParams,
    body: 'EventsAttributesBody',
    response: { 200: 'GenericResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Events'],
      summary: 'Set custom classification attributes',
      description:
        "**Access:** Admin role required.\n\nSets an event's custom classification attributes for all attribute-type models that apply to the event's object type.",
      operationId: 'set_attributes_events__event_id__attributes_post',
      security: [{ frigateAdminAuth: [] }],
    },
  })
  .post('/events/:camera_name/description', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: EventsModel.set_description_events__event_id__description_postParams,
    body: 'EventsDescriptionBody',
    response: { 200: 'GenericResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Events'],
      summary: 'Set event description',
      description:
        "**Access:** Admin role required.\n\nSets an event's description.\n    Returns a success message or an error if the event is not found.",
      operationId: 'set_description_events__event_id__description_post',
      security: [{ frigateAdminAuth: [] }],
    },
  })
  .put('/events/:camera_name/description/regenerate', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EventsModel.regenerate_description_events__event_id__description_regenerate_putParams,
    query: EventsModel.regenerate_description_events__event_id__description_regenerate_putQuery,
    response: { 200: 'GenericResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Events'],
      summary: 'Regenerate event description',
      description:
        "**Access:** Admin role required.\n\nRegenerates an event's description.\n    Returns a success message or an error if the event is not found.",
      operationId: 'regenerate_description_events__event_id__description_regenerate_put',
      security: [{ frigateAdminAuth: [] }],
    },
  })
  .delete('/events', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'EventsDeleteBody',
    response: { 200: 'EventMultiDeleteResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Events'],
      summary: 'Delete events',
      description:
        '**Access:** Admin role required.\n\nDeletes a list of events from the database.\n    Returns a success message or an error if the events are not found.',
      operationId: 'delete_events_events__delete',
      security: [{ frigateAdminAuth: [] }],
    },
  })
  .post('/events/:camera_name/:label/create', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: EventsModel.create_event_events__camera_name___label__create_postParams,
    body: 'EventsCreateBody',
    response: { 200: 'EventCreateResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Events'],
      summary: 'Create manual event',
      description:
        "**Access:** Admin role required.\n\nCreates a manual event in the database.\n    Returns a success message or an error if the event is not found.\n    NOTES:\n    - Creating a manual event does not trigger an update to /events MQTT topic.\n    - If a duration is set to null, the event will need to be ended manually by calling /events/{event_id}/end.\n    - The review item is an alert unless the label is listed in the camera's review -> detections -> labels config.",
      operationId: 'create_event_events__camera_name___label__create_post',
      security: [{ frigateAdminAuth: [] }],
    },
  })
  .put('/events/:camera_name/end', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: EventsModel.end_event_events__event_id__end_putParams,
    body: 'EventsEndBody',
    response: { 200: 'GenericResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Events'],
      summary: 'End manual event',
      description:
        '**Access:** Admin role required.\n\nEnds a manual event.\n    Returns a success message or an error if the event is not found.\n    NOTE: This should only be used for manual events.',
      operationId: 'end_event_events__event_id__end_put',
      security: [{ frigateAdminAuth: [] }],
    },
  })
  .get('/events/:camera_name/snapshot.jpg', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EventsModel.event_snapshot_events__event_id__snapshot_jpg_getParams,
    query: EventsModel.event_snapshot_events__event_id__snapshot_jpg_getQuery,
    response: {
      200: EventsModel.event_snapshot_events__event_id__snapshot_jpg_getResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['Media'],
      summary: 'Event Snapshot',
      description:
        '**Access:** Authenticated user with access to the referenced camera.\n\nReturns a snapshot image for the specified object id.',
      operationId: 'event_snapshot_events__event_id__snapshot_jpg_get',
      security: [{ frigateUserAuth: [] }],
    },
  })
  .get('/events/:camera_name/thumbnail.:extension', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EventsModel.event_thumbnail_events__event_id__thumbnail__extension__getParams,
    query: EventsModel.event_thumbnail_events__event_id__thumbnail__extension__getQuery,
    response: {
      200: EventsModel.event_thumbnail_events__event_id__thumbnail__extension__getResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['Media'],
      summary: 'Event Thumbnail',
      description: '**Access:** Authenticated user with access to the referenced camera.',
      operationId: 'event_thumbnail_events__event_id__thumbnail__extension__get',
      security: [{ frigateUserAuth: [] }],
    },
  })
  .get('/events/:camera_name/snapshot-clean.webp', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EventsModel.event_snapshot_clean_events__event_id__snapshot_clean_webp_getParams,
    query: EventsModel.event_snapshot_clean_events__event_id__snapshot_clean_webp_getQuery,
    response: {
      200: EventsModel.event_snapshot_clean_events__event_id__snapshot_clean_webp_getResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['Media'],
      summary: 'Event Snapshot Clean',
      description: '**Access:** Authenticated user with access to the referenced camera.',
      operationId: 'event_snapshot_clean_events__event_id__snapshot_clean_webp_get',
      security: [{ frigateUserAuth: [] }],
    },
  })
  .get('/events/:camera_name/clip.mp4', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EventsModel.event_clip_events__event_id__clip_mp4_getParams,
    query: EventsModel.event_clip_events__event_id__clip_mp4_getQuery,
    response: {
      200: EventsModel.event_clip_events__event_id__clip_mp4_getResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['Media'],
      summary: 'Event Clip',
      description: '**Access:** Authenticated user with access to the referenced camera.',
      operationId: 'event_clip_events__event_id__clip_mp4_get',
      security: [{ frigateUserAuth: [] }],
    },
  })
  .get('/events/:camera_name/preview.gif', ({ params }) => { throw new Error('Not implemented') }, {
    params: EventsModel.event_preview_events__event_id__preview_gif_getParams,
    response: {
      200: EventsModel.event_preview_events__event_id__preview_gif_getResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['Media'],
      summary: 'Event Preview',
      description: '**Access:** Authenticated user with access to the referenced camera.',
      operationId: 'event_preview_events__event_id__preview_gif_get',
      security: [{ frigateUserAuth: [] }],
    },
  })
