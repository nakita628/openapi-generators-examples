import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const logsHandler = new Hono()
  .get(
    '/logs/drains',
    describeRoute({
      description: 'Fetch all the logs drains (ccadmin dedicated route)',
      responses: { default: { description: '<No description>' } },
      tags: ['all', 'logs'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/logs/drains/:drainId',
    describeRoute({
      description: 'Fetch all the logs drains (ccadmin dedicated route)',
      responses: { default: { description: '<No description>' } },
      tags: ['all', 'logs'],
    }),
    validator('param', v.object({ drainId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/logs/logs-chunked/:appId',
    describeRoute({
      description: 'Retrieve logs as they come through a chunked, never-ending response',
      responses: { default: { description: '<No description>' } },
      tags: ['all', 'logs'],
    }),
    validator('param', v.object({ appId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          download: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/logs/logs-socket/:appId',
    describeRoute({
      description:
        'Retrieve logs as they come through a websocket connection. To have authorization, you have to send a `{ "message_type": "oauth", "authorization": "oauth authorization string" }` message',
      responses: { default: { description: '<No description>' } },
      tags: ['all', 'logs'],
    }),
    validator('param', v.object({ appId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          since: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          filter: v.string(),
          deployment_id: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/logs/:appId',
    describeRoute({
      description: 'Fetch the logs for a given application',
      responses: { default: { description: '<No description>' } },
      tags: ['all', 'logs'],
    }),
    validator('param', v.object({ appId: v.string() })),
    validator(
      'query',
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        order: v.optional(v.picklist(['asc', 'desc']), 'desc'),
        after: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        before: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        filter: v.optional(v.string()),
        deployment_id: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/logs/:appId/drains',
    describeRoute({
      description: 'Fetch the logs drains for a given application',
      responses: { default: { description: '<No description>' } },
      tags: ['all', 'logs'],
    }),
    validator('param', v.object({ appId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/logs/:appId/drains',
    describeRoute({
      description: 'Add a log drain for a given application',
      responses: { default: { description: '<No description>' } },
      tags: ['all', 'logs'],
    }),
    validator('param', v.object({ appId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/logs/:appId/drains/:idOrUrl',
    describeRoute({
      description: 'Fetch the logs drain by id or url for a given application',
      responses: { default: { description: '<No description>' } },
      tags: ['all', 'logs'],
    }),
    validator('param', v.object({ appId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/logs/:appId/drains/:idOrUrl',
    describeRoute({
      description: 'Delete the logs drain by id or url for a given application',
      responses: { default: { description: '<No description>' } },
      tags: ['all', 'logs'],
    }),
    validator('param', v.object({ appId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/logs/:appId/sse',
    describeRoute({
      description:
        'Retrieve logs as they come through a sse connection. To have authorization, you have to add `authorization=oAuthAuthorizationString` as query param.',
      responses: { default: { description: '<No description>' } },
      tags: ['all', 'logs'],
    }),
    validator('param', v.object({ appId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
