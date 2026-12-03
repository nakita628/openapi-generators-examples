import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ClerkErrorsResponse,
  UnprocessableEntityResponse,
  ResourceNotFoundResponse,
  ConflictResponse,
  DeletedObjectResponse,
  WaitlistEntriesResponse,
  WaitlistEntryResponse,
} from '../components'

export const waitlistEntriesHandler = new Hono()
  .get(
    '/waitlist_entries',
    describeRoute({
      operationId: 'ListWaitlistEntries',
      summary: 'List all waitlist entries',
      description:
        'Retrieve a list of waitlist entries for the instance.\nEntries are ordered by creation date in descending order by default.\nSupports filtering by email address or status and pagination with limit and offset parameters.',
      tags: ['Waitlist Entries'],
      responses: { '200': WaitlistEntriesResponse },
    }),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(10)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        query: z.string().exactOptional(),
        status: z.enum(['pending', 'invited', 'completed', 'rejected']).exactOptional(),
        order_by: z.string().default('-created_at').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/waitlist_entries',
    describeRoute({
      operationId: 'CreateWaitlistEntry',
      summary: 'Create a waitlist entry',
      description:
        'Creates a new waitlist entry for the given email address.\nIf the email address is already on the waitlist, no new entry will be created and the existing waitlist entry will be returned.',
      tags: ['Waitlist Entries'],
      responses: {
        '200': WaitlistEntryResponse,
        '400': ClerkErrorsResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
      'json',
      z.object({
        email_address: z.string().meta({ description: 'The email address to add to the waitlist' }),
        notify: z
          .boolean()
          .nullable()
          .default(true)
          .meta({
            description:
              'Optional flag which denotes whether a confirmation email should be sent to the given email address.\nDefaults to `true`.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/waitlist_entries/:waitlist_entry_id',
    describeRoute({
      operationId: 'DeleteWaitlistEntry',
      summary: 'Delete a pending waitlist entry',
      description: 'Delete a pending waitlist entry.',
      tags: ['Waitlist Entries'],
      responses: {
        '200': DeletedObjectResponse,
        '400': ClerkErrorsResponse,
        '404': ResourceNotFoundResponse,
        '409': ConflictResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator('param', z.object({ waitlist_entry_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/waitlist_entries/:waitlist_entry_id/invite',
    describeRoute({
      operationId: 'InviteWaitlistEntry',
      summary: 'Invite a waitlist entry',
      description: 'Send an invite to the email address in a waitlist entry.',
      tags: ['Waitlist Entries'],
      responses: {
        '200': WaitlistEntryResponse,
        '400': ClerkErrorsResponse,
        '404': ResourceNotFoundResponse,
        '409': ConflictResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator('param', z.object({ waitlist_entry_id: z.string() })),
    validator(
      'json',
      z.object({
        ignore_existing: z
          .boolean()
          .nullable()
          .default(false)
          .meta({
            description:
              "Whether an invitation should be created if there is already an existing invitation for this email address, or it's claimed by another user.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/waitlist_entries/:waitlist_entry_id/reject',
    describeRoute({
      operationId: 'RejectWaitlistEntry',
      summary: 'Reject a waitlist entry',
      description: 'Reject a waitlist entry.',
      tags: ['Waitlist Entries'],
      responses: {
        '200': WaitlistEntryResponse,
        '400': ClerkErrorsResponse,
        '404': ResourceNotFoundResponse,
        '409': ConflictResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator('param', z.object({ waitlist_entry_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
