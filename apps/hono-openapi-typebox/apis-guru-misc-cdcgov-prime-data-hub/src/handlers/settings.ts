import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { OrganizationSchema, ReceiverSchema, SenderSchema } from '../components'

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

export const settingsHandler = new Hono()
  .get(
    '/settings/organizations',
    describeRoute({
      description: 'The settings for all organizations of the system. Must have admin access.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(OrganizationSchema))),
            },
          },
          description: 'OK',
          headers: {
            'Last-Modified': {
              description: 'The date and time any setting was modified in GMT.',
              example: 'Wed, 21 Oct 2015 07:28:00 GMT',
              required: false,
              schema: { type: 'string' },
            },
          },
        },
      },
      security: [{ OAuth2: ['system_admin'] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/settings/organizations',
    describeRoute({
      description:
        'Retrived the last modified for all settings of the system. Must have admin access.',
      responses: {
        '200': {
          description: 'OK',
          headers: {
            'Last-Modified': {
              description:
                'The Last-Modified response HTTP header contains the date and time any setting was modified.',
              example: 'Wed, 21 Oct 2015 07:28:00 GMT',
              required: false,
              schema: { type: 'string' },
            },
          },
        },
      },
      security: [{ OAuth2: ['system_admin'] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/organizations/:organizationName',
    describeRoute({
      description: 'A single organization settings',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OrganizationSchema)) },
          },
          description: 'OK',
        },
      },
      security: [{ OAuth2: ['user'] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ organizationName: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/settings/organizations/:organizationName',
    describeRoute({
      description: 'Create or update the direct settings associated with an organization',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OrganizationSchema)) },
          },
          description: 'OK, the organization setting was updated',
        },
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OrganizationSchema)) },
          },
          description: 'Created',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
      },
      security: [{ OAuth2: ['system_admin'] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ organizationName: Type.String() }))),
    validator('json', toStandardSchemaV1(OrganizationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/settings/organizations/:organizationName',
    describeRoute({
      description: 'Delete an organization (and the associated receivers and senders)',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OrganizationSchema)) },
          },
          description: 'OK, the organization setting was deleted',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
      },
      security: [{ OAuth2: ['system_admin'] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ organizationName: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/organizations/:organizationName/receivers',
    describeRoute({
      description: 'A list of receivers and their current settings',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(ReceiverSchema))),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
      },
      security: [{ OAuth2: ['user'] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ organizationName: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/organizations/:organizationName/receivers/:receiverName',
    describeRoute({
      description: 'The settings of a single of receiver',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ReceiverSchema)) } },
          description: 'OK',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
      },
      security: [{ OAuth2: ['user'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ organizationName: Type.String(), receiverName: Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/settings/organizations/:organizationName/receivers/:receiverName',
    describeRoute({
      description: 'Update a single reciever',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ReceiverSchema)) } },
          description: 'OK, the receiver setting was updated',
        },
        '201': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ReceiverSchema)) } },
          description: 'Created',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
      },
      security: [{ OAuth2: ['org_admin'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ organizationName: Type.String(), receiverName: Type.String() }),
      ),
    ),
    validator('json', toStandardSchemaV1(ReceiverSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/settings/organizations/:organizationName/receivers/:receiverName',
    describeRoute({
      description: 'Delete a receiver',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ReceiverSchema)) } },
          description: 'OK, the receiver was deleted',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
      },
      security: [{ OAuth2: ['org_admin'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ organizationName: Type.String(), receiverName: Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/organizations/:organizationName/senders',
    describeRoute({
      description: 'A list of senders',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(SenderSchema))) },
          },
          description: 'OK',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
      },
      security: [{ OAuth2: ['user'] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ organizationName: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/organizations/:organizationName/senders/:senderName',
    describeRoute({
      description: 'The settings of a single of sender',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(SenderSchema)) } },
          description: 'OK',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
      },
      security: [{ OAuth2: ['user'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ organizationName: Type.String(), senderName: Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/settings/organizations/:organizationName/senders/:senderName',
    describeRoute({
      description: 'Update a single sender',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(SenderSchema))) },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(SenderSchema))) },
          },
          description: 'OK',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
      },
      security: [{ OAuth2: ['org_admin'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ organizationName: Type.String(), senderName: Type.String() }),
      ),
    ),
    validator('json', toStandardSchemaV1(SenderSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/settings/organizations/:organizationName/senders/:senderName',
    describeRoute({
      description: 'Delete a sender',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(SenderSchema)) } },
          description: 'OK, the sender was deleted',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
      },
      security: [{ OAuth2: ['org_admin'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ organizationName: Type.String(), senderName: Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
