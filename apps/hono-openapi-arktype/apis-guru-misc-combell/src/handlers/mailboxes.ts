import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  AutoForwardSchema,
  AutoReplySchema,
  CreateMailboxRequestSchema,
  MailboxSchema,
  MailboxDetailSchema,
  UpdateMailboxPasswordRequestSchema,
} from '../components'

export const mailboxesHandler = new Hono()
  .get(
    '/mailboxes',
    describeRoute({
      description: 'Currently only supports getting the mailboxes filtered by domain name.',
      operationId: 'GetMailboxes',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(MailboxSchema).array()) } },
          description: 'Success',
        },
      },
      summary: 'Gets your mailboxes.',
      tags: ['Mailboxes'],
    }),
    validator(
      'query',
      type({
        'domain_name?': type('string | null').describe(
          'Obligated domain name for getting mailboxes.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mailboxes',
    describeRoute({
      operationId: 'CreateMailbox',
      responses: {
        '201': {
          description: 'Success',
          headers: {
            Location: {
              description: 'The location of the created resource.',
              schema: { type: 'string' },
            },
          },
        },
      },
      summary: 'Create a new mailbox.',
      tags: ['Mailboxes'],
    }),
    validator('json', CreateMailboxRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mailboxes/:mailboxName',
    describeRoute({
      operationId: 'GetMailbox',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(MailboxDetailSchema) } },
          description: 'Success',
        },
      },
      summary: 'Get a specific mailbox',
      tags: ['Mailboxes'],
    }),
    validator('param', type({ mailboxName: 'string' })),
    validator('query', type({ mailbox_name: type('string').describe('Mailbox name.') })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/mailboxes/:mailboxName',
    describeRoute({
      operationId: 'DeleteMailbox',
      responses: { '204': { description: 'Success' }, '400': { description: 'Bad Request' } },
      summary: 'Delete a mailbox',
      tags: ['Mailboxes'],
    }),
    validator('param', type({ mailboxName: 'string' })),
    validator('query', type({ mailbox_name: type('string').describe('Mailbox name.') })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mailboxes/:mailboxName/autoforward',
    describeRoute({
      operationId: 'ConfigureMailboxAutoForward',
      responses: { '204': { description: 'Success' } },
      summary: 'Configure auto-forward for mailbox',
      tags: ['Mailboxes'],
    }),
    validator('param', type({ mailboxName: 'string' })),
    validator('query', type({ mailbox_name: type('string').describe('Mailbox name.') })),
    validator('json', AutoForwardSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mailboxes/:mailboxName/autoreply',
    describeRoute({
      operationId: 'ConfigureMailboxAutoReply',
      responses: { '204': { description: 'Success' } },
      summary: 'Configure auto-reply for mailbox',
      tags: ['Mailboxes'],
    }),
    validator('param', type({ mailboxName: 'string' })),
    validator('query', type({ mailbox_name: type('string').describe('Mailbox name.') })),
    validator('json', AutoReplySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mailboxes/:mailboxName/password',
    describeRoute({
      operationId: 'ChangeMailboxPassword',
      responses: { '204': { description: 'Success' } },
      summary: 'Change password for mailbox',
      tags: ['Mailboxes'],
    }),
    validator('param', type({ mailboxName: 'string' })),
    validator('query', type({ mailbox_name: type('string').describe('Mailbox name.') })),
    validator('json', UpdateMailboxPasswordRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
