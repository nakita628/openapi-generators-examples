import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        alt: v.optional(v.literal('json'), 'json'),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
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
      v.object({
        alt: v.optional(v.literal('json'), 'json'),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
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
    validator('param', v.object({ id: v.string() })),
    validator(
      'query',
      v.object({
        alt: v.optional(v.literal('json'), 'json'),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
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
    validator('param', v.object({ id: v.string() })),
    validator(
      'query',
      v.object({
        alt: v.optional(v.literal('json'), 'json'),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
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
    validator('param', v.object({ id: v.string() })),
    validator(
      'query',
      v.object({
        alt: v.optional(v.literal('json'), 'json'),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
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
    validator('param', v.object({ id: v.string() })),
    validator(
      'query',
      v.object({
        alt: v.optional(v.literal('json'), 'json'),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
      }),
    ),
    validator('json', ContactSchema),
    (c) => { throw new Error('Not implemented') },
  )
