import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { TesStateSchema, TesTaskSchema } from '../components'

export const tasksHandler = new Hono()
  .get(
    '/tasks',
    sValidator(
      'query',
      type({
        'name_prefix?': 'string',
        'state?': TesStateSchema,
        'tag_key?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'tag_value?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'page_token?': 'string',
        'view?': "'MINIMAL' | 'BASIC' | 'FULL'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/tasks', sValidator('json', TesTaskSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/tasks/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'view?': "'MINIMAL' | 'BASIC' | 'FULL'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/tasks/:id:cancel', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
