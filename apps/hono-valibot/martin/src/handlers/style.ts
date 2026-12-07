import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { StaticStyleOverlaySchema } from '../components'

export const styleHandler = new Hono()
  .get('/style/:style_id', sValidator('param', v.object({ style_id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/style/:style_id/:z/:x/:y.:format',
    sValidator(
      'param',
      v.object({
        style_id: v.string(),
        z: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', format: 'int32', minimum: 0, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        x: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', format: 'int32', minimum: 0, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        y: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', format: 'int32', minimum: 0, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
        ),
        format: v.pipe(
          v.picklist(['png', 'jpg', 'webp']),
          v.description('Image format requested in the URL.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/style/:style_id/static/:camera/:size.:format',
    sValidator(
      'param',
      v.object({
        style_id: v.string(),
        camera: v.string(),
        size: v.string(),
        format: v.pipe(
          v.picklist(['png', 'jpg', 'webp']),
          v.description('Image format requested in the URL.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/style/:style_id/static/:camera/:size.:format',
    sValidator(
      'param',
      v.object({
        style_id: v.string(),
        camera: v.string(),
        size: v.string(),
        format: v.pipe(
          v.picklist(['png', 'jpg', 'webp']),
          v.description('Image format requested in the URL.'),
        ),
      }),
    ),
    sValidator('json', StaticStyleOverlaySchema),
    (c) => { throw new Error('Not implemented') },
  )
