import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AutoForwardSchema,
  AutoReplySchema,
  CreateMailboxRequestSchema,
  MailboxSchema,
  MailboxDetailSchema,
  UpdateMailboxPasswordRequestSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const mailboxesHandler = new Hono()
  .get(
    '/mailboxes',
    describeRoute({
      description: 'Currently only supports getting the mailboxes filtered by domain name.',
      operationId: 'GetMailboxes',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(MailboxSchema))) },
          },
          description: 'Success',
        },
      },
      summary: 'Gets your mailboxes.',
      tags: ['Mailboxes'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          domain_name: Type.Optional(
            Type.Union([
              Type.String({ description: 'Obligated domain name for getting mailboxes.' }),
              Type.Null(),
            ]),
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
    validator('json', toStandardSchemaV1(CreateMailboxRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mailboxes/:mailboxName',
    describeRoute({
      operationId: 'GetMailbox',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(MailboxDetailSchema)) },
          },
          description: 'Success',
        },
      },
      summary: 'Get a specific mailbox',
      tags: ['Mailboxes'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ mailboxName: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ mailbox_name: Type.String({ description: 'Mailbox name.' }) }),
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
    validator('param', toStandardSchemaV1(Type.Object({ mailboxName: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ mailbox_name: Type.String({ description: 'Mailbox name.' }) }),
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
    validator('param', toStandardSchemaV1(Type.Object({ mailboxName: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ mailbox_name: Type.String({ description: 'Mailbox name.' }) }),
      ),
    ),
    validator('json', toStandardSchemaV1(AutoForwardSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ mailboxName: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ mailbox_name: Type.String({ description: 'Mailbox name.' }) }),
      ),
    ),
    validator('json', toStandardSchemaV1(AutoReplySchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ mailboxName: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ mailbox_name: Type.String({ description: 'Mailbox name.' }) }),
      ),
    ),
    validator('json', toStandardSchemaV1(UpdateMailboxPasswordRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
