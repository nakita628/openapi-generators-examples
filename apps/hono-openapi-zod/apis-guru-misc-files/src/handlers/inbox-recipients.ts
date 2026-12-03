import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { InboxRecipientEntitySchema } from '../components'

export const inboxRecipientsHandler = new Hono()
  .get(
    '/inbox_recipients',
    describeRoute({
      description: 'List Inbox Recipients',
      operationId: 'GetInboxRecipients',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(InboxRecipientEntitySchema)) },
          },
          description: 'A list of InboxRecipients objects.',
          'x-ms-summary': 'A list of InboxRecipients objects.',
        },
        '400': { description: 'Bad Request', 'x-ms-summary': 'Bad Request' },
        '401': { description: 'Unauthorized', 'x-ms-summary': 'Unauthorized' },
        '403': { description: 'Forbidden', 'x-ms-summary': 'Forbidden' },
        '404': { description: 'Not Found', 'x-ms-summary': 'Not Found' },
        '405': { description: 'Method Not Allowed', 'x-ms-summary': 'Method Not Allowed' },
        '409': { description: 'Conflict', 'x-ms-summary': 'Conflict' },
        '412': { description: 'Precondition Failed', 'x-ms-summary': 'Precondition Failed' },
        '422': { description: 'Unprocessable Entity', 'x-ms-summary': 'Unprocessable Entity' },
        '423': { description: 'Locked', 'x-ms-summary': 'Locked' },
        '429': { description: 'Too Many Requests', 'x-ms-summary': 'Too Many Requests' },
      },
      summary: 'List Inbox Recipients',
      tags: ['inbox_recipients'],
    }),
    validator(
      'query',
      z.object({
        user_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        cursor: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        sort_by: z.object({}).exactOptional(),
        filter: z.object({}).exactOptional(),
        filter_gt: z.object({}).exactOptional(),
        filter_gteq: z.object({}).exactOptional(),
        filter_like: z.object({}).exactOptional(),
        filter_lt: z.object({}).exactOptional(),
        filter_lteq: z.object({}).exactOptional(),
        inbox_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/inbox_recipients',
    describeRoute({
      description: 'Create Inbox Recipient',
      operationId: 'PostInboxRecipients',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(InboxRecipientEntitySchema) } },
          description: 'The InboxRecipients object.',
          'x-ms-summary': 'The InboxRecipients object.',
        },
        '400': { description: 'Bad Request', 'x-ms-summary': 'Bad Request' },
        '401': { description: 'Unauthorized', 'x-ms-summary': 'Unauthorized' },
        '403': { description: 'Forbidden', 'x-ms-summary': 'Forbidden' },
        '404': { description: 'Not Found', 'x-ms-summary': 'Not Found' },
        '405': { description: 'Method Not Allowed', 'x-ms-summary': 'Method Not Allowed' },
        '409': { description: 'Conflict', 'x-ms-summary': 'Conflict' },
        '412': { description: 'Precondition Failed', 'x-ms-summary': 'Precondition Failed' },
        '422': { description: 'Unprocessable Entity', 'x-ms-summary': 'Unprocessable Entity' },
        '423': { description: 'Locked', 'x-ms-summary': 'Locked' },
        '429': { description: 'Too Many Requests', 'x-ms-summary': 'Too Many Requests' },
      },
      summary: 'Create Inbox Recipient',
      tags: ['inbox_recipients'],
    }),
    validator(
      'form',
      z.object({
        company: z
          .string()
          .meta({ description: 'Company of recipient.', examples: ['Acme Ltd'] })
          .exactOptional(),
        inbox_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Inbox to share.' }),
        name: z
          .string()
          .meta({ description: 'Name of recipient.', examples: ['John Smith'] })
          .exactOptional(),
        note: z
          .string()
          .meta({ description: 'Note to include in email.', examples: ['Just a note.'] })
          .exactOptional(),
        recipient: z
          .string()
          .meta({
            description: 'Email address to share this inbox with.',
            examples: ['johndoe@gmail.com'],
          }),
        share_after_create: z
          .stringbool()
          .meta({ description: 'Set to true to share the link with the recipient upon creation.' })
          .exactOptional(),
        user_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({
            description: "User ID.  Provide a value of `0` to operate the current session's user.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
