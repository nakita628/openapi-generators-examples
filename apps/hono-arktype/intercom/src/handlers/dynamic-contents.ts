import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  DynamicContentCreateRequestSchema,
  DynamicContentUpdateRequestSchema,
  IntercomVersionSchema,
} from '../components'

export const dynamicContentsHandler = new Hono()
  .get(
    '/dynamic_contents',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 50'),
      }),
    ),
    sValidator('header', type({ 'intercom-version?': IntercomVersionSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dynamic_contents',
    sValidator('header', type({ 'intercom-version?': IntercomVersionSchema })),
    sValidator('json', DynamicContentCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dynamic_contents/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'intercom-version?': IntercomVersionSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dynamic_contents/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'intercom-version?': IntercomVersionSchema })),
    sValidator('json', DynamicContentUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dynamic_contents/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'intercom-version?': IntercomVersionSchema })),
    (c) => { throw new Error('Not implemented') },
  )
