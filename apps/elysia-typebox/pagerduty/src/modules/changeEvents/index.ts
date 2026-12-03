import { Elysia, t } from 'elysia'
import {
  ChangeEventSchema,
  IntegrationReferenceSchema,
  ReferenceSchema,
  ServiceReferenceSchema,
} from '../../components/schemas'
import { ChangeEventsModel } from './model'

export const changeEvents = new Elysia()
  .model({
    ChangeEvent: ChangeEventSchema,
    IntegrationReference: IntegrationReferenceSchema,
    Reference: ReferenceSchema,
    ServiceReference: ServiceReferenceSchema,
  })
  .get('/change_events', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ChangeEventsModel.listChangeEventsQuery,
    headers: ChangeEventsModel.listChangeEventsHeaders,
    response: {
      200: ChangeEventsModel.listChangeEventsResponse200,
      400: ChangeEventsModel.listChangeEventsResponse400,
      401: ChangeEventsModel.listChangeEventsResponse401,
      403: ChangeEventsModel.listChangeEventsResponse403,
    },
    detail: {
      tags: ['Change Events'],
      summary: 'List Change Events',
      description:
        'List all of the existing Change Events.\n\nScoped OAuth requires: `change_events.read`\n',
      operationId: 'listChangeEvents',
    },
  })
  .post('/change_events', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ChangeEventsModel.createChangeEventHeaders,
    response: { 202: t.Void() },
    detail: {
      tags: ['Change Events'],
      summary: 'Create a Change Event',
      description:
        'Sending Change Events is documented as part of the V2 Events API. See [`Send Change Event`](https://developer.pagerduty.com/api-reference/b3A6Mjc0ODI2Ng-send-change-events-to-the-pager-duty-events-api).\n',
      operationId: 'createChangeEvent',
    },
  })
  .get('/change_events/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ChangeEventsModel.getChangeEventParams,
    headers: ChangeEventsModel.getChangeEventHeaders,
    response: {
      200: ChangeEventsModel.getChangeEventResponse200,
      400: ChangeEventsModel.getChangeEventResponse400,
      401: ChangeEventsModel.getChangeEventResponse401,
      403: ChangeEventsModel.getChangeEventResponse403,
      404: ChangeEventsModel.getChangeEventResponse404,
    },
    detail: {
      tags: ['Change Events'],
      summary: 'Get a Change Event',
      description:
        'Get details about an existing Change Event.\n\nScoped OAuth requires: `change_events.read`\n',
      operationId: 'getChangeEvent',
    },
  })
  .put('/change_events/:id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ChangeEventsModel.updateChangeEventParams,
    headers: ChangeEventsModel.updateChangeEventHeaders,
    body: ChangeEventsModel.updateChangeEventBody,
    response: {
      200: ChangeEventsModel.updateChangeEventResponse200,
      400: ChangeEventsModel.updateChangeEventResponse400,
      401: ChangeEventsModel.updateChangeEventResponse401,
      403: ChangeEventsModel.updateChangeEventResponse403,
      404: ChangeEventsModel.updateChangeEventResponse404,
    },
    detail: {
      tags: ['Change Events'],
      summary: 'Update a Change Event',
      description:
        'Update an existing Change Event\n\nScoped OAuth requires: `change_events.write`\n',
      operationId: 'updateChangeEvent',
    },
  })
