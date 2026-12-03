import { Elysia } from 'elysia'
import {
  EventCategorySchema,
  EventDescriptionSchema,
  EventSubcategorySchema,
  EventTypesListSchema,
} from '../../components/schemas'
import { EventTypesModel } from './model'

export const eventTypes = new Elysia()
  .model({
    EventCategory: EventCategorySchema,
    EventDescription: EventDescriptionSchema,
    EventSubcategory: EventSubcategorySchema,
    EventTypesList: EventTypesListSchema,
  })
  .get('/event_types', () => { throw new Error('Not implemented') }, {
    response: { 200: 'EventTypesList' },
    detail: {
      tags: ['Events'],
      summary: 'List Event Types',
      description: 'Returns list of event types in the category hierarchy',
      operationId: 'list_event_types',
    },
  })
