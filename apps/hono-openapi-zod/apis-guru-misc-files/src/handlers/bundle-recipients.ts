import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { BundleRecipientEntitySchema } from '../components'

export const bundleRecipientsHandler = new Hono()
  .get(
    '/bundle_recipients',
    describeRoute({
      description: 'List Bundle Recipients',
      operationId: 'GetBundleRecipients',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(BundleRecipientEntitySchema)) },
          },
          description: 'A list of BundleRecipients objects.',
          'x-ms-summary': 'A list of BundleRecipients objects.',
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
      summary: 'List Bundle Recipients',
      tags: ['bundle_recipients'],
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
        bundle_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bundle_recipients',
    describeRoute({
      description: 'Create Bundle Recipient',
      operationId: 'PostBundleRecipients',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(BundleRecipientEntitySchema) } },
          description: 'The BundleRecipients object.',
          'x-ms-summary': 'The BundleRecipients object.',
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
      summary: 'Create Bundle Recipient',
      tags: ['bundle_recipients'],
    }),
    validator(
      'form',
      z.object({
        bundle_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Bundle to share.' }),
        company: z
          .string()
          .meta({ description: 'Company of recipient.', examples: ['Acme Ltd'] })
          .exactOptional(),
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
            description: 'Email addresses to share this bundle with.',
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
