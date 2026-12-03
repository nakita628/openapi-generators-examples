import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { OrganizationSchema, ReceiverSchema, SenderSchema } from '../components'

export const settingsHandler = new Hono()
  .get(
    '/settings/organizations',
    describeRoute({
      description: 'The settings for all organizations of the system. Must have admin access.',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(OrganizationSchema)) } },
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
          content: { 'application/json': { schema: resolver(OrganizationSchema) } },
          description: 'OK',
        },
      },
      security: [{ OAuth2: ['user'] }],
    }),
    validator('param', v.object({ organizationName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/settings/organizations/:organizationName',
    describeRoute({
      description: 'Create or update the direct settings associated with an organization',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OrganizationSchema) } },
          description: 'OK, the organization setting was updated',
        },
        '201': {
          content: { 'application/json': { schema: resolver(OrganizationSchema) } },
          description: 'Created',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
      },
      security: [{ OAuth2: ['system_admin'] }],
    }),
    validator('param', v.object({ organizationName: v.string() })),
    validator('json', OrganizationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/settings/organizations/:organizationName',
    describeRoute({
      description: 'Delete an organization (and the associated receivers and senders)',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OrganizationSchema) } },
          description: 'OK, the organization setting was deleted',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
      },
      security: [{ OAuth2: ['system_admin'] }],
    }),
    validator('param', v.object({ organizationName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/organizations/:organizationName/receivers',
    describeRoute({
      description: 'A list of receivers and their current settings',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(ReceiverSchema)) } },
          description: 'OK',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
      },
      security: [{ OAuth2: ['user'] }],
    }),
    validator('param', v.object({ organizationName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/organizations/:organizationName/receivers/:receiverName',
    describeRoute({
      description: 'The settings of a single of receiver',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ReceiverSchema) } },
          description: 'OK',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
      },
      security: [{ OAuth2: ['user'] }],
    }),
    validator('param', v.object({ organizationName: v.string(), receiverName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/settings/organizations/:organizationName/receivers/:receiverName',
    describeRoute({
      description: 'Update a single reciever',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ReceiverSchema) } },
          description: 'OK, the receiver setting was updated',
        },
        '201': {
          content: { 'application/json': { schema: resolver(ReceiverSchema) } },
          description: 'Created',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
      },
      security: [{ OAuth2: ['org_admin'] }],
    }),
    validator('param', v.object({ organizationName: v.string(), receiverName: v.string() })),
    validator('json', ReceiverSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/settings/organizations/:organizationName/receivers/:receiverName',
    describeRoute({
      description: 'Delete a receiver',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ReceiverSchema) } },
          description: 'OK, the receiver was deleted',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
      },
      security: [{ OAuth2: ['org_admin'] }],
    }),
    validator('param', v.object({ organizationName: v.string(), receiverName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/organizations/:organizationName/senders',
    describeRoute({
      description: 'A list of senders',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(SenderSchema)) } },
          description: 'OK',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
      },
      security: [{ OAuth2: ['user'] }],
    }),
    validator('param', v.object({ organizationName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/settings/organizations/:organizationName/senders/:senderName',
    describeRoute({
      description: 'The settings of a single of sender',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SenderSchema) } },
          description: 'OK',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
      },
      security: [{ OAuth2: ['user'] }],
    }),
    validator('param', v.object({ organizationName: v.string(), senderName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/settings/organizations/:organizationName/senders/:senderName',
    describeRoute({
      description: 'Update a single sender',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(SenderSchema)) } },
          description: 'OK',
        },
        '201': {
          content: { 'application/json': { schema: resolver(v.array(SenderSchema)) } },
          description: 'OK',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
      },
      security: [{ OAuth2: ['org_admin'] }],
    }),
    validator('param', v.object({ organizationName: v.string(), senderName: v.string() })),
    validator('json', SenderSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/settings/organizations/:organizationName/senders/:senderName',
    describeRoute({
      description: 'Delete a sender',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SenderSchema) } },
          description: 'OK, the sender was deleted',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
      },
      security: [{ OAuth2: ['org_admin'] }],
    }),
    validator('param', v.object({ organizationName: v.string(), senderName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
