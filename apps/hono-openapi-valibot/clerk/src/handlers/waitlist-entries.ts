import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        query: v.optional(v.string()),
        status: v.optional(v.picklist(['pending', 'invited', 'completed', 'rejected'])),
        order_by: v.optional(v.string(), '-created_at'),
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
      v.object({
        email_address: v.pipe(
          v.string(),
          v.description('The email address to add to the waitlist'),
        ),
        notify: v.pipe(
          v.optional(v.nullable(v.boolean()), true),
          v.description(
            'Optional flag which denotes whether a confirmation email should be sent to the given email address.\nDefaults to `true`.',
          ),
        ),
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
    validator('param', v.object({ waitlist_entry_id: v.string() })),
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
    validator('param', v.object({ waitlist_entry_id: v.string() })),
    validator(
      'json',
      v.object({
        ignore_existing: v.pipe(
          v.optional(v.nullable(v.boolean()), false),
          v.description(
            "Whether an invitation should be created if there is already an existing invitation for this email address, or it's claimed by another user.",
          ),
        ),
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
    validator('param', v.object({ waitlist_entry_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
