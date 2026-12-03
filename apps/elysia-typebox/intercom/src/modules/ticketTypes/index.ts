import { Elysia } from 'elysia'
import {
  CreateTicketTypeAttributeRequestSchema,
  CreateTicketTypeRequestSchema,
  ErrorSchema,
  TicketStateSchema,
  TicketTypeSchema,
  TicketTypeAttributeSchema,
  TicketTypeAttributeListSchema,
  TicketTypeListSchema,
  UpdateTicketTypeAttributeRequestSchema,
  UpdateTicketTypeRequestSchema,
} from '../../components/schemas'
import { TicketTypesModel } from './model'

export const ticketTypes = new Elysia()
  .model({
    CreateTicketTypeAttributeRequest: CreateTicketTypeAttributeRequestSchema,
    CreateTicketTypeRequest: CreateTicketTypeRequestSchema,
    Error: ErrorSchema,
    TicketState: TicketStateSchema,
    TicketType: TicketTypeSchema,
    TicketTypeAttribute: TicketTypeAttributeSchema,
    TicketTypeAttributeList: TicketTypeAttributeListSchema,
    TicketTypeList: TicketTypeListSchema,
    UpdateTicketTypeAttributeRequest: UpdateTicketTypeAttributeRequestSchema,
    UpdateTicketTypeRequest: UpdateTicketTypeRequestSchema,
  })
  .post('/ticket_types/:ticket_type_id/attributes', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: TicketTypesModel.createTicketTypeAttributeParams,
    headers: TicketTypesModel.createTicketTypeAttributeHeaders,
    body: 'CreateTicketTypeAttributeRequest',
    response: { 200: 'TicketTypeAttribute', 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['Ticket Type Attributes'],
      summary: 'Create a new attribute for a ticket type',
      description: 'You can create a new attribute for a ticket type.',
      operationId: 'createTicketTypeAttribute',
    },
  })
  .put(
    '/ticket_types/:ticket_type_id/attributes/:attribute_id',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: TicketTypesModel.updateTicketTypeAttributeParams,
      headers: TicketTypesModel.updateTicketTypeAttributeHeaders,
      body: 'UpdateTicketTypeAttributeRequest',
      response: { 200: 'TicketTypeAttribute', 401: 'Error' },
      detail: {
        tags: ['Ticket Type Attributes'],
        summary: 'Update an existing attribute for a ticket type',
        description: 'You can update an existing attribute for a ticket type.',
        operationId: 'updateTicketTypeAttribute',
      },
    },
  )
  .get('/ticket_types', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: TicketTypesModel.listTicketTypesHeaders,
    response: { 200: 'TicketTypeList', 401: 'Error' },
    detail: {
      tags: ['Ticket Types'],
      summary: 'List all ticket types',
      description:
        'You can get a list of all ticket types for a workspace. The list includes archived ticket types and ticket types that Intercom creates itself.',
      operationId: 'listTicketTypes',
    },
  })
  .post('/ticket_types', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: TicketTypesModel.createTicketTypeHeaders,
    body: 'CreateTicketTypeRequest',
    response: { 200: 'TicketType', 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['Ticket Types'],
      summary: 'Create a ticket type',
      description:
        'You can create a new ticket type.\n> 📘 Creating ticket types.\n>\n> Every ticket type will be created with two default attributes: _default_title_ and _default_description_.\n> For the `icon` propery, use an emoji from [Twemoji Cheatsheet](https://twemoji-cheatsheet.vercel.app/)\n',
      operationId: 'createTicketType',
    },
  })
  .get('/ticket_types/:ticket_type_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TicketTypesModel.getTicketTypeParams,
    headers: TicketTypesModel.getTicketTypeHeaders,
    response: { 200: 'TicketType', 401: 'Error', 404: 'Error' },
    detail: {
      tags: ['Ticket Types'],
      summary: 'Retrieve a ticket type',
      description:
        'You can fetch the details of a single ticket type. Archived ticket types are returned as well.',
      operationId: 'getTicketType',
    },
  })
  .put('/ticket_types/:ticket_type_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: TicketTypesModel.updateTicketTypeParams,
    headers: TicketTypesModel.updateTicketTypeHeaders,
    body: 'UpdateTicketTypeRequest',
    response: { 200: 'TicketType', 401: 'Error' },
    detail: {
      tags: ['Ticket Types'],
      summary: 'Update a ticket type',
      description:
        '\nYou can update a ticket type.\n\n> 📘 Updating a ticket type.\n>\n> For the `icon` propery, use an emoji from [Twemoji Cheatsheet](https://twemoji-cheatsheet.vercel.app/)\n',
      operationId: 'updateTicketType',
    },
  })
