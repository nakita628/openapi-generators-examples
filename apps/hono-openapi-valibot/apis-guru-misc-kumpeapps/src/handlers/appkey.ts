import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { InlineResponse201Schema, InlineResponse202Schema } from '../components'

export const appkeyHandler = new Hono()
  .put(
    '/appkey',
    describeRoute({
      deprecated: true,
      description: 'Pass your app key to deactivate the key',
      operationId: 'appkey_put',
      responses: {
        '202': {
          content: { 'application/json': { schema: resolver(InlineResponse202Schema) } },
          description: 'App key deactivated',
        },
      },
      security: [{ app_key: [] }],
      summary: 'Deactivate app key',
      tags: ['authentication'],
    }),
    validator('query', v.object({ app_key: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appkey',
    describeRoute({
      deprecated: true,
      description: 'Request a new app key by passing username and password for app account',
      operationId: 'appkey_post',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(InlineResponse201Schema) } },
          description: 'app key created',
        },
      },
      security: [],
      summary: 'Request app key',
      tags: ['authentication'],
    }),
    validator(
      'query',
      v.object({
        username: v.string(),
        password: v.string(),
        supportsYubikey: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/appkey',
    describeRoute({
      deprecated: true,
      description:
        'Pass an app key to mark it as compromised. This may be submitted by the app owner or a concerned party that has optained the compromised app key.',
      operationId: 'appkey_patch',
      responses: {
        '202': {
          content: { 'application/json': { schema: resolver(InlineResponse202Schema) } },
          description: 'App key deactivated',
        },
      },
      security: [],
      summary: 'Compromise app key',
      tags: ['authentication'],
    }),
    validator('query', v.object({ app_key: v.string(), comments: v.optional(v.string()) })),
    (c) => { throw new Error('Not implemented') },
  )
