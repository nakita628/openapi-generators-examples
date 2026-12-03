import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { JsonObjectSchema, ScaffolderScaffoldOptionsSchema } from '../components'

export const v2Handler = new Hono()
  .get(
    '/v2/templates/:namespace/:kind/:name/parameter-schema',
    sValidator('param', type({ namespace: 'string', kind: 'string', name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/actions', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/tasks',
    sValidator(
      'query',
      type({
        'createdBy?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'order?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'status?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v2/tasks', sValidator('json', ScaffolderScaffoldOptionsSchema), (c) => { throw new Error('Not implemented') })
  .get('/v2/tasks/:taskId', sValidator('param', type({ taskId: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/v2/tasks/:taskId/cancel', sValidator('param', type({ taskId: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/v2/tasks/:taskId/retry',
    sValidator('param', type({ taskId: 'string' })),
    sValidator('json', type({ 'secrets?': type({ '[string]': 'string' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/tasks/:taskId/events',
    sValidator('param', type({ taskId: 'string' })),
    sValidator(
      'query',
      type({
        'after?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/dry-run',
    sValidator(
      'json',
      type({
        template: type({}),
        values: JsonObjectSchema,
        'secrets?': type({ '[string]': 'string' }),
        directoryContents: type(type({ 'path?': 'string', 'base64Content?': 'string' })).array(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/autocomplete/:provider/:resource',
    sValidator('param', type({ provider: 'string', resource: 'string' })),
    sValidator('json', type({ context: type({ '[string]': 'string' }), token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/templating-extensions', (c) => { throw new Error('Not implemented') })
