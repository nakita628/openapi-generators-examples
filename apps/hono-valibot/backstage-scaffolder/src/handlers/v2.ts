import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { JsonObjectSchema, ScaffolderScaffoldOptionsSchema } from '../components'

export const v2Handler = new Hono()
  .get(
    '/v2/templates/:namespace/:kind/:name/parameter-schema',
    sValidator('param', v.object({ namespace: v.string(), kind: v.string(), name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/actions', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/tasks',
    sValidator(
      'query',
      v.partial(
        v.object({
          createdBy: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
          order: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          status: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/tasks', sValidator('json', ScaffolderScaffoldOptionsSchema), (c) => { throw new Error('Not implemented') })
  .get('/v2/tasks/:taskId', sValidator('param', v.object({ taskId: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/tasks/:taskId/cancel',
    sValidator('param', v.object({ taskId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/tasks/:taskId/retry',
    sValidator('param', v.object({ taskId: v.string() })),
    sValidator('json', v.partial(v.object({ secrets: v.record(v.string(), v.string()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/tasks/:taskId/events',
    sValidator('param', v.object({ taskId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          after: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/dry-run',
    sValidator(
      'json',
      v.object({
        template: v.object({}),
        values: JsonObjectSchema,
        secrets: v.optional(v.record(v.string(), v.string())),
        directoryContents: v.array(
          v.partial(v.object({ path: v.string(), base64Content: v.string() })),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/autocomplete/:provider/:resource',
    sValidator('param', v.object({ provider: v.string(), resource: v.string() })),
    sValidator('json', v.object({ context: v.record(v.string(), v.string()), token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/templating-extensions', (c) => { throw new Error('Not implemented') })
