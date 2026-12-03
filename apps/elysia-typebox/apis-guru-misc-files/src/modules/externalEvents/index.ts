import { Elysia, t } from 'elysia'
import { ExternalEventEntitySchema } from '../../components/schemas'
import { ExternalEventsModel } from './model'

export const externalEvents = new Elysia()
  .model({ ExternalEventEntity: ExternalEventEntitySchema })
  .get('/external_events', ({ query }) => { throw new Error('Not implemented') }, {
    query: ExternalEventsModel.GetExternalEventsQuery,
    response: {
      200: ExternalEventsModel.GetExternalEventsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['external_events'],
      summary: 'List External Events',
      description: 'List External Events',
      operationId: 'GetExternalEvents',
    },
  })
  .post('/external_events', ({ body }) => { throw new Error('Not implemented') }, {
    body: ExternalEventsModel.PostExternalEventsBody,
    response: {
      201: 'ExternalEventEntity',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['external_events'],
      summary: 'Create External Event',
      description: 'Create External Event',
      operationId: 'PostExternalEvents',
    },
  })
  .get('/external_events/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ExternalEventsModel.GetExternalEventsIdParams,
    response: {
      200: 'ExternalEventEntity',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['external_events'],
      summary: 'Show External Event',
      description: 'Show External Event',
      operationId: 'GetExternalEventsId',
    },
  })
