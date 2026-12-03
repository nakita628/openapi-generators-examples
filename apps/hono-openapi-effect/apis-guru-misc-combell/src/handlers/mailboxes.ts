import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(MailboxSchema))),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Gets your mailboxes.',
      tags: ['Mailboxes'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain_name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Obligated domain name for getting mailboxes.',
            }),
          ),
        }),
      ),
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
    validator('json', Schema.toStandardSchemaV1(CreateMailboxRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mailboxes/:mailboxName',
    describeRoute({
      operationId: 'GetMailbox',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MailboxDetailSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Get a specific mailbox',
      tags: ['Mailboxes'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ mailboxName: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ mailbox_name: Schema.String.annotate({ description: 'Mailbox name.' }) }),
      ),
    ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ mailboxName: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ mailbox_name: Schema.String.annotate({ description: 'Mailbox name.' }) }),
      ),
    ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ mailboxName: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ mailbox_name: Schema.String.annotate({ description: 'Mailbox name.' }) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AutoForwardSchema)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ mailboxName: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ mailbox_name: Schema.String.annotate({ description: 'Mailbox name.' }) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AutoReplySchema)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ mailboxName: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ mailbox_name: Schema.String.annotate({ description: 'Mailbox name.' }) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateMailboxPasswordRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
