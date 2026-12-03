import { Elysia, t } from 'elysia'
import { ErrorModelSchema } from '../../components/schemas'
import { InboundModel } from './model'

export const inbound = new Elysia()
  .model({ ErrorModel: ErrorModelSchema })
  .get('/inbound/events', ({ query }) => { throw new Error('Not implemented') }, {
    query: InboundModel.getInboundEmailEventsQuery,
    response: {
      200: InboundModel.getInboundEmailEventsResponse200,
      400: InboundModel.getInboundEmailEventsResponse400,
    },
    detail: {
      tags: ['Inbound Parsing'],
      summary: 'Get the list of all the events for the received emails.',
      description:
        'This endpoint will show the list of all the events for the received emails. When no date range is provided, the last 30 days of events are returned by default.',
      operationId: 'getInboundEmailEvents',
    },
  })
  .get('/inbound/events/:uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: InboundModel.getInboundEmailEventsByUuidParams,
    response: {
      200: InboundModel.getInboundEmailEventsByUuidResponse200,
      400: InboundModel.getInboundEmailEventsByUuidResponse400,
      404: 'ErrorModel',
    },
    detail: {
      tags: ['Inbound Parsing'],
      summary: 'Fetch all events history for one particular received email.',
      description:
        'This endpoint will show the list of all events history for one particular received email.',
      operationId: 'getInboundEmailEventsByUuid',
    },
  })
  .get('/inbound/attachments/:downloadToken', ({ params }) => { throw new Error('Not implemented') }, {
    params: InboundModel.getInboundEmailAttachmentParams,
    response: {
      200: t.Void(),
      400: InboundModel.getInboundEmailAttachmentResponse400,
      404: 'ErrorModel',
    },
    detail: {
      tags: ['Inbound Parsing'],
      summary: 'Retrieve inbound attachment with download token.',
      description: 'This endpoint will retrieve inbound attachment with download token.',
      operationId: 'getInboundEmailAttachment',
    },
  })
