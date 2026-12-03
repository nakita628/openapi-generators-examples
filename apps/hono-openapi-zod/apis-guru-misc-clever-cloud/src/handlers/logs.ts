import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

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
    validator('param', z.object({ drainId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/logs/logs-chunked/:appId',
    describeRoute({
      description: 'Retrieve logs as they come through a chunked, never-ending response',
      responses: { default: { description: '<No description>' } },
      tags: ['all', 'logs'],
    }),
    validator('param', z.object({ appId: z.string() })),
    validator('query', z.object({ download: z.stringbool().exactOptional() })),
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
    validator('param', z.object({ appId: z.string() })),
    validator(
      'query',
      z.object({
        since: z.iso.datetime({ offset: true }).exactOptional(),
        filter: z.string().exactOptional(),
        deployment_id: z.string().exactOptional(),
      }),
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
    validator('param', z.object({ appId: z.string() })),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        after: z.iso.datetime({ offset: true }).exactOptional(),
        before: z.iso.datetime({ offset: true }).exactOptional(),
        filter: z.string().exactOptional(),
        deployment_id: z.string().exactOptional(),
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
    validator('param', z.object({ appId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/logs/:appId/drains',
    describeRoute({
      description: 'Add a log drain for a given application',
      responses: { default: { description: '<No description>' } },
      tags: ['all', 'logs'],
    }),
    validator('param', z.object({ appId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/logs/:appId/drains/:idOrUrl',
    describeRoute({
      description: 'Fetch the logs drain by id or url for a given application',
      responses: { default: { description: '<No description>' } },
      tags: ['all', 'logs'],
    }),
    validator('param', z.object({ appId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/logs/:appId/drains/:idOrUrl',
    describeRoute({
      description: 'Delete the logs drain by id or url for a given application',
      responses: { default: { description: '<No description>' } },
      tags: ['all', 'logs'],
    }),
    validator('param', z.object({ appId: z.string() })),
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
    validator('param', z.object({ appId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
