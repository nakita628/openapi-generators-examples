import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { JsonObjectSchema, ScaffolderScaffoldOptionsSchema } from '../components'

export const v2Handler = new Hono()
  .get(
    '/v2/templates/:namespace/:kind/:name/parameter-schema',
    sValidator('param', z.object({ namespace: z.string(), kind: z.string(), name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/actions', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/tasks',
    sValidator(
      'query',
      z.object({
        createdBy: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        order: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        status: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/tasks', sValidator('json', ScaffolderScaffoldOptionsSchema), (c) => { throw new Error('Not implemented') })
  .get('/v2/tasks/:taskId', sValidator('param', z.object({ taskId: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/tasks/:taskId/cancel',
    sValidator('param', z.object({ taskId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/tasks/:taskId/retry',
    sValidator('param', z.object({ taskId: z.string() })),
    sValidator('json', z.object({ secrets: z.record(z.string(), z.string()).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/tasks/:taskId/events',
    sValidator('param', z.object({ taskId: z.string() })),
    sValidator(
      'query',
      z.object({
        after: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/dry-run',
    sValidator(
      'json',
      z.object({
        template: z.object({}),
        values: JsonObjectSchema,
        secrets: z.record(z.string(), z.string()).exactOptional(),
        directoryContents: z.array(
          z.object({ path: z.string().exactOptional(), base64Content: z.string().exactOptional() }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/autocomplete/:provider/:resource',
    sValidator('param', z.object({ provider: z.string(), resource: z.string() })),
    sValidator('json', z.object({ context: z.record(z.string(), z.string()), token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/templating-extensions', (c) => { throw new Error('Not implemented') })
