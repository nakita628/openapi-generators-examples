import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ContactSchema, ContactsListResponseSchema } from '../components'

export const contactsHandler = new Hono()
  .get(
    '/contacts',
    describeRoute({
      description: 'Retrieves a list of contacts for the authenticated user.',
      operationId: 'mirror.contacts.list',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(ContactsListResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/glass.timeline'],
          Oauth2c: ['https://www.googleapis.com/auth/glass.timeline'],
        },
      ],
      tags: ['contacts'],
    }),
    validator(
      'query',
      z.object({
        alt: z.literal('json').default('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().default(true).exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contacts',
    describeRoute({
      description: 'Inserts a new contact.',
      operationId: 'mirror.contacts.insert',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(ContactSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/glass.timeline'],
          Oauth2c: ['https://www.googleapis.com/auth/glass.timeline'],
        },
      ],
      tags: ['contacts'],
    }),
    validator(
      'query',
      z.object({
        alt: z.literal('json').default('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().default(true).exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
      }),
    ),
    validator('json', ContactSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contacts/:id',
    describeRoute({
      description: 'Gets a single contact by ID.',
      operationId: 'mirror.contacts.get',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(ContactSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/glass.timeline'],
          Oauth2c: ['https://www.googleapis.com/auth/glass.timeline'],
        },
      ],
      tags: ['contacts'],
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        alt: z.literal('json').default('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().default(true).exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/contacts/:id',
    describeRoute({
      description: 'Updates a contact in place.',
      operationId: 'mirror.contacts.update',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(ContactSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/glass.timeline'],
          Oauth2c: ['https://www.googleapis.com/auth/glass.timeline'],
        },
      ],
      tags: ['contacts'],
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        alt: z.literal('json').default('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().default(true).exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
      }),
    ),
    validator('json', ContactSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/contacts/:id',
    describeRoute({
      description: 'Deletes a contact.',
      operationId: 'mirror.contacts.delete',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/glass.timeline'],
          Oauth2c: ['https://www.googleapis.com/auth/glass.timeline'],
        },
      ],
      tags: ['contacts'],
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        alt: z.literal('json').default('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().default(true).exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/contacts/:id',
    describeRoute({
      description: 'Updates a contact in place. This method supports patch semantics.',
      operationId: 'mirror.contacts.patch',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(ContactSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/glass.timeline'],
          Oauth2c: ['https://www.googleapis.com/auth/glass.timeline'],
        },
      ],
      tags: ['contacts'],
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        alt: z.literal('json').default('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().default(true).exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
      }),
    ),
    validator('json', ContactSchema),
    (c) => { throw new Error('Not implemented') },
  )
