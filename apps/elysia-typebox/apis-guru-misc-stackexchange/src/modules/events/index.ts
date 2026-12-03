import { Elysia, t } from 'elysia'
import { EventsModel } from './model'

export const events = new Elysia().get('/events', ({ query }) => { throw new Error('Not implemented') }, {
  query: EventsModel.getEventsQuery,
  response: {
    200: t.Void(),
    400: t.Void(),
    401: t.Void(),
    402: t.Void(),
    403: t.Void(),
    404: t.Void(),
    405: t.Void(),
    406: t.Void(),
    500: t.Void(),
    502: t.Void(),
    503: t.Void(),
  },
  detail: {
    tags: [],
    description:
      'Returns a stream of events that have occurred on the site.\n \nThe API considers the following "events":\n - posting a question\n - posting an answer\n - posting a comment\n - editing a post\n - creating a user\n\n  \n\n \nEvents are only accessible for 15 minutes after they occurred, and by default only events in the last 5 minutes are returned. You can specify the age of the oldest event returned by setting the since parameter.\n \nIt is advised that developers batch events by ids and make as few subsequent requests to other methods as possible.\n \nThis method returns a list of events.\n',
    operationId: 'getEvents',
  },
})
