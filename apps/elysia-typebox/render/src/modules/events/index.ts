import { Elysia } from 'elysia'
import { ErrorSchema } from '../../components/schemas'
import { EventsModel } from './model'

export const events = new Elysia()
  .model({ Error: ErrorSchema })
  .get('/events/:eventId', ({ params }) => { throw new Error('Not implemented') }, {
    params: EventsModel.retrieveEventParams,
    response: {
      200: EventsModel.retrieveEventResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      406: 'Error',
      410: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Events'],
      summary: 'Retrieve event',
      description: 'Retrieve the details of a particular event\n',
      operationId: 'retrieve-event',
    },
  })
