import { Hono } from 'hono'
import {
  getIncidentsHandler,
  putIncidentsHandler,
  postIncidentsHandler,
  getIncidentsIdHandler,
  putIncidentsIdHandler,
  getIncidentsIdAlertsHandler,
  putIncidentsIdAlertsHandler,
  getIncidentsIdAlertsAlertIdHandler,
  putIncidentsIdAlertsAlertIdHandler,
  putIncidentsIdBusinessServicesBusinessServiceIdImpactsHandler,
  getIncidentsIdBusinessServicesImpactsHandler,
  getIncidentsIdCustomFieldsValuesHandler,
  putIncidentsIdCustomFieldsValuesHandler,
  getIncidentsIdLogEntriesHandler,
  putIncidentsIdMergeHandler,
  getIncidentsIdNotesHandler,
  postIncidentsIdNotesHandler,
  putIncidentsIdNotesNoteIdHandler,
  deleteIncidentsIdNotesNoteIdHandler,
  getIncidentsIdOutlierIncidentHandler,
  getIncidentsIdPastIncidentsHandler,
  getIncidentsIdRelatedChangeEventsHandler,
  getIncidentsIdRelatedIncidentsHandler,
  postIncidentsIdResponderRequestsHandler,
  putIncidentsIdResponderRequestsCancelHandler,
  getIncidentsReviewsHandler,
  getIncidentsReviewsActionItemsHandler,
  getIncidentsIdReviewHandler,
  putIncidentsIdReviewHandler,
  postIncidentsIdReviewHandler,
  getIncidentsIdReviewActionItemsHandler,
  postIncidentsIdReviewMarkersHandler,
  getIncidentsIdScribeTranscriptsHandler,
  postIncidentsIdSnoozeHandler,
  postIncidentsIdStatusUpdatesHandler,
  getIncidentsIdStatusUpdatesSubscribersHandler,
  postIncidentsIdStatusUpdatesSubscribersHandler,
  postIncidentsIdStatusUpdatesUnsubscribeHandler,
  getIncidentsTypesHandler,
  postIncidentsTypesHandler,
  getIncidentsTypesTypeIdOrNameHandler,
  putIncidentsTypesTypeIdOrNameHandler,
  getIncidentsTypesTypeIdOrNameCustomFieldsHandler,
  postIncidentsTypesTypeIdOrNameCustomFieldsHandler,
  getIncidentsTypesTypeIdOrNameCustomFieldsFieldIdHandler,
  putIncidentsTypesTypeIdOrNameCustomFieldsFieldIdHandler,
  deleteIncidentsTypesTypeIdOrNameCustomFieldsFieldIdHandler,
  getIncidentsTypesTypeIdOrNameCustomFieldsFieldIdFieldOptionsHandler,
  postIncidentsTypesTypeIdOrNameCustomFieldsFieldIdFieldOptionsHandler,
  getIncidentsTypesTypeIdOrNameCustomFieldsFieldIdFieldOptionsFieldOptionIdHandler,
  putIncidentsTypesTypeIdOrNameCustomFieldsFieldIdFieldOptionsFieldOptionIdHandler,
  deleteIncidentsTypesTypeIdOrNameCustomFieldsFieldIdFieldOptionsFieldOptionIdHandler,
  getIncidentsCustomFieldsHandler,
  postIncidentsCustomFieldsHandler,
  getIncidentsCustomFieldsFieldIdHandler,
  putIncidentsCustomFieldsFieldIdHandler,
  deleteIncidentsCustomFieldsFieldIdHandler,
  getIncidentsCustomFieldsFieldIdFieldOptionsHandler,
  postIncidentsCustomFieldsFieldIdFieldOptionsHandler,
  putIncidentsCustomFieldsFieldIdFieldOptionsFieldOptionIdHandler,
  deleteIncidentsCustomFieldsFieldIdFieldOptionsFieldOptionIdHandler,
} from '../routes'

export const incidentsHandler = new Hono()
  .get(
    '/incidents',
    getIncidentsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/incidents',
    putIncidentsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/incidents',
    postIncidentsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/incidents/:id',
    getIncidentsIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/incidents/:id',
    putIncidentsIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/incidents/:id/alerts',
    getIncidentsIdAlertsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/incidents/:id/alerts',
    putIncidentsIdAlertsHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/incidents/:id/alerts/:alert_id',
    getIncidentsIdAlertsAlertIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/incidents/:id/alerts/:alert_id',
    putIncidentsIdAlertsAlertIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/incidents/:id/business_services/:business_service_id/impacts',
    putIncidentsIdBusinessServicesBusinessServiceIdImpactsHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/incidents/:id/business_services/impacts',
    getIncidentsIdBusinessServicesImpactsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/incidents/:id/custom_fields/values',
    getIncidentsIdCustomFieldsValuesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/incidents/:id/custom_fields/values',
    putIncidentsIdCustomFieldsValuesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/incidents/:id/log_entries',
    getIncidentsIdLogEntriesHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/incidents/:id/merge',
    putIncidentsIdMergeHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/incidents/:id/notes',
    getIncidentsIdNotesHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/incidents/:id/notes',
    postIncidentsIdNotesHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/incidents/:id/notes/:note_id',
    putIncidentsIdNotesNoteIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/incidents/:id/notes/:note_id',
    deleteIncidentsIdNotesNoteIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/incidents/:id/outlier_incident',
    getIncidentsIdOutlierIncidentHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/incidents/:id/past_incidents',
    getIncidentsIdPastIncidentsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/incidents/:id/related_change_events',
    getIncidentsIdRelatedChangeEventsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/incidents/:id/related_incidents',
    getIncidentsIdRelatedIncidentsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/incidents/:id/responder_requests',
    postIncidentsIdResponderRequestsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/incidents/:id/responder_requests/cancel',
    putIncidentsIdResponderRequestsCancelHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/incidents/reviews',
    getIncidentsReviewsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/incidents/reviews/action_items',
    getIncidentsReviewsActionItemsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/incidents/:id/review',
    getIncidentsIdReviewHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/incidents/:id/review',
    putIncidentsIdReviewHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/incidents/:id/review',
    postIncidentsIdReviewHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/incidents/:id/review/action_items',
    getIncidentsIdReviewActionItemsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/incidents/:id/review/markers',
    postIncidentsIdReviewMarkersHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/incidents/:id/scribe_transcripts',
    getIncidentsIdScribeTranscriptsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/incidents/:id/snooze',
    postIncidentsIdSnoozeHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/incidents/:id/status_updates',
    postIncidentsIdStatusUpdatesHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/incidents/:id/status_updates/subscribers',
    getIncidentsIdStatusUpdatesSubscribersHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/incidents/:id/status_updates/subscribers',
    postIncidentsIdStatusUpdatesSubscribersHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/incidents/:id/status_updates/unsubscribe',
    postIncidentsIdStatusUpdatesUnsubscribeHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/incidents/types',
    getIncidentsTypesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/incidents/types',
    postIncidentsTypesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/incidents/types/:type_id_or_name',
    getIncidentsTypesTypeIdOrNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/incidents/types/:type_id_or_name',
    putIncidentsTypesTypeIdOrNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/incidents/types/:type_id_or_name/custom_fields',
    getIncidentsTypesTypeIdOrNameCustomFieldsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/incidents/types/:type_id_or_name/custom_fields',
    postIncidentsTypesTypeIdOrNameCustomFieldsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/incidents/types/:type_id_or_name/custom_fields/:field_id',
    getIncidentsTypesTypeIdOrNameCustomFieldsFieldIdHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/incidents/types/:type_id_or_name/custom_fields/:field_id',
    putIncidentsTypesTypeIdOrNameCustomFieldsFieldIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/incidents/types/:type_id_or_name/custom_fields/:field_id',
    deleteIncidentsTypesTypeIdOrNameCustomFieldsFieldIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/incidents/types/:type_id_or_name/custom_fields/:field_id/field_options',
    getIncidentsTypesTypeIdOrNameCustomFieldsFieldIdFieldOptionsHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/incidents/types/:type_id_or_name/custom_fields/:field_id/field_options',
    postIncidentsTypesTypeIdOrNameCustomFieldsFieldIdFieldOptionsHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/incidents/types/:type_id_or_name/custom_fields/:field_id/field_options/:field_option_id',
    getIncidentsTypesTypeIdOrNameCustomFieldsFieldIdFieldOptionsFieldOptionIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/incidents/types/:type_id_or_name/custom_fields/:field_id/field_options/:field_option_id',
    putIncidentsTypesTypeIdOrNameCustomFieldsFieldIdFieldOptionsFieldOptionIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/incidents/types/:type_id_or_name/custom_fields/:field_id/field_options/:field_option_id',
    deleteIncidentsTypesTypeIdOrNameCustomFieldsFieldIdFieldOptionsFieldOptionIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/incidents/custom_fields',
    getIncidentsCustomFieldsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/incidents/custom_fields',
    postIncidentsCustomFieldsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/incidents/custom_fields/:field_id',
    getIncidentsCustomFieldsFieldIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/incidents/custom_fields/:field_id',
    putIncidentsCustomFieldsFieldIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/incidents/custom_fields/:field_id',
    deleteIncidentsCustomFieldsFieldIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/incidents/custom_fields/:field_id/field_options',
    getIncidentsCustomFieldsFieldIdFieldOptionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/incidents/custom_fields/:field_id/field_options',
    postIncidentsCustomFieldsFieldIdFieldOptionsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/incidents/custom_fields/:field_id/field_options/:field_option_id',
    putIncidentsCustomFieldsFieldIdFieldOptionsFieldOptionIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/incidents/custom_fields/:field_id/field_options/:field_option_id',
    deleteIncidentsCustomFieldsFieldIdFieldOptionsFieldOptionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
