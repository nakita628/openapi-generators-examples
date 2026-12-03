import { Elysia } from 'elysia'
import {
  ErrorSchema,
  TicketStateDetailedSchema,
  TicketStateListSchema,
} from '../../components/schemas'
import { TicketStatesModel } from './model'

export const ticketStates = new Elysia()
  .model({
    Error: ErrorSchema,
    TicketStateDetailed: TicketStateDetailedSchema,
    TicketStateList: TicketStateListSchema,
  })
  .get('/ticket_states', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: TicketStatesModel.listTicketStatesHeaders,
    response: { 200: 'TicketStateList', 401: 'Error' },
    detail: {
      tags: ['Ticket States'],
      summary: 'List all ticket states',
      description:
        'You can get a list of all ticket states for a workspace. The list includes archived ticket states; check `archived` on each one.',
      operationId: 'listTicketStates',
    },
  })
