import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { StaticStyleOverlaySchema } from '../components'

export const styleHandler = new Hono()
  .get('/style/:style_id', sValidator('param', type({ style_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/style/:style_id/:z/:x/:y.:format',
    sValidator(
      'param',
      type({
        style_id: 'string',
        z: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
        x: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
        y: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
        format: type("'png' | 'jpg' | 'webp'").describe('Image format requested in the URL.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/style/:style_id/static/:camera/:size.:format',
    sValidator(
      'param',
      type({
        style_id: 'string',
        camera: 'string',
        size: 'string',
        format: type("'png' | 'jpg' | 'webp'").describe('Image format requested in the URL.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/style/:style_id/static/:camera/:size.:format',
    sValidator(
      'param',
      type({
        style_id: 'string',
        camera: 'string',
        size: 'string',
        format: type("'png' | 'jpg' | 'webp'").describe('Image format requested in the URL.'),
      }),
    ),
    sValidator('json', StaticStyleOverlaySchema),
    (c) => { throw new Error('Not implemented') },
  )
