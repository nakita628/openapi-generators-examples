import { Elysia } from 'elysia'
import {
  CompactBillSchema,
  CompactJurisdictionSchema,
  CompactPersonSchema,
  CompactVoteEventSchema,
  CurrentRoleSchema,
  EventSchema,
  EventAgendaItemSchema,
  EventDocumentSchema,
  EventListSchema,
  EventLocationSchema,
  EventMediaSchema,
  EventParticipantSchema,
  EventRelatedEntitySchema,
  HTTPValidationErrorSchema,
  JurisdictionClassificationSchema,
  LinkSchema,
  OrgClassificationSchema,
  OrganizationSchema,
  PaginationMetaSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { EventsModel } from './model'

export const events = new Elysia()
  .model({
    CompactBill: CompactBillSchema,
    CompactJurisdiction: CompactJurisdictionSchema,
    CompactPerson: CompactPersonSchema,
    CompactVoteEvent: CompactVoteEventSchema,
    CurrentRole: CurrentRoleSchema,
    Event: EventSchema,
    EventAgendaItem: EventAgendaItemSchema,
    EventDocument: EventDocumentSchema,
    EventList: EventListSchema,
    EventLocation: EventLocationSchema,
    EventMedia: EventMediaSchema,
    EventParticipant: EventParticipantSchema,
    EventRelatedEntity: EventRelatedEntitySchema,
    HTTPValidationError: HTTPValidationErrorSchema,
    JurisdictionClassification: JurisdictionClassificationSchema,
    Link: LinkSchema,
    OrgClassification: OrgClassificationSchema,
    Organization: OrganizationSchema,
    PaginationMeta: PaginationMetaSchema,
    ValidationError: ValidationErrorSchema,
  })
  .get('/events', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: EventsModel.event_list_events_getQuery,
    headers: EventsModel.event_list_events_getHeaders,
    response: { 200: 'EventList', 422: 'HTTPValidationError' },
    detail: { tags: ['events'], summary: 'Event List', operationId: 'event_list_events_get' },
  })
  .get('/events/:event_id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: EventsModel.event_detail_events__event_id__getParams,
    query: EventsModel.event_detail_events__event_id__getQuery,
    headers: EventsModel.event_detail_events__event_id__getHeaders,
    response: { 200: 'Event', 422: 'HTTPValidationError' },
    detail: {
      tags: ['events'],
      summary: 'Event Detail',
      description: 'Get details on a single event by ID.',
      operationId: 'event_detail_events__event_id__get',
    },
  })
