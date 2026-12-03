import { Elysia } from 'elysia'
import {
  ClerkErrorSchema,
  ClerkErrorsSchema,
  DeletedObjectSchema,
  InvitationSchema,
  WaitlistEntrySchema,
} from '../../components/schemas'
import { WaitlistEntriesModel } from './model'

export const waitlistEntries = new Elysia()
  .model({
    ClerkError: ClerkErrorSchema,
    ClerkErrors: ClerkErrorsSchema,
    DeletedObject: DeletedObjectSchema,
    Invitation: InvitationSchema,
    WaitlistEntry: WaitlistEntrySchema,
  })
  .get('/waitlist_entries', ({ query }) => { throw new Error('Not implemented') }, {
    query: WaitlistEntriesModel.ListWaitlistEntriesQuery,
    response: { 200: WaitlistEntriesModel.ListWaitlistEntriesResponse200 },
    detail: {
      tags: ['Waitlist Entries'],
      summary: 'List all waitlist entries',
      description:
        'Retrieve a list of waitlist entries for the instance.\nEntries are ordered by creation date in descending order by default.\nSupports filtering by email address or status and pagination with limit and offset parameters.',
      operationId: 'ListWaitlistEntries',
    },
  })
  .post('/waitlist_entries', ({ body }) => { throw new Error('Not implemented') }, {
    body: WaitlistEntriesModel.CreateWaitlistEntryBody,
    response: { 200: 'WaitlistEntry', 400: 'ClerkErrors', 422: 'ClerkErrors' },
    detail: {
      tags: ['Waitlist Entries'],
      summary: 'Create a waitlist entry',
      description:
        'Creates a new waitlist entry for the given email address.\nIf the email address is already on the waitlist, no new entry will be created and the existing waitlist entry will be returned.',
      operationId: 'CreateWaitlistEntry',
    },
  })
  .delete('/waitlist_entries/:waitlist_entry_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: WaitlistEntriesModel.DeleteWaitlistEntryParams,
    response: {
      200: 'DeletedObject',
      400: 'ClerkErrors',
      404: 'ClerkErrors',
      409: 'ClerkErrors',
      422: 'ClerkErrors',
    },
    detail: {
      tags: ['Waitlist Entries'],
      summary: 'Delete a pending waitlist entry',
      description: 'Delete a pending waitlist entry.',
      operationId: 'DeleteWaitlistEntry',
    },
  })
  .post('/waitlist_entries/:waitlist_entry_id/invite', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WaitlistEntriesModel.InviteWaitlistEntryParams,
    body: WaitlistEntriesModel.InviteWaitlistEntryBody,
    response: {
      200: 'WaitlistEntry',
      400: 'ClerkErrors',
      404: 'ClerkErrors',
      409: 'ClerkErrors',
      422: 'ClerkErrors',
    },
    detail: {
      tags: ['Waitlist Entries'],
      summary: 'Invite a waitlist entry',
      description: 'Send an invite to the email address in a waitlist entry.',
      operationId: 'InviteWaitlistEntry',
    },
  })
  .post('/waitlist_entries/:waitlist_entry_id/reject', ({ params }) => { throw new Error('Not implemented') }, {
    params: WaitlistEntriesModel.RejectWaitlistEntryParams,
    response: {
      200: 'WaitlistEntry',
      400: 'ClerkErrors',
      404: 'ClerkErrors',
      409: 'ClerkErrors',
      422: 'ClerkErrors',
    },
    detail: {
      tags: ['Waitlist Entries'],
      summary: 'Reject a waitlist entry',
      description: 'Reject a waitlist entry.',
      operationId: 'RejectWaitlistEntry',
    },
  })
