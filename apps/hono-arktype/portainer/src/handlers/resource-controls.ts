import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  ResourcecontrolsResourceControlCreatePayloadSchema,
  ResourcecontrolsResourceControlUpdatePayloadSchema,
} from '../components'

export const resourceControlsHandler = new Hono()
  .post(
    '/resource_controls',
    sValidator('json', ResourcecontrolsResourceControlCreatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/resource_controls/:id',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('json', ResourcecontrolsResourceControlUpdatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/resource_controls/:id',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
