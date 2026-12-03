import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { StaticStyleOverlaySchema } from '../components'

export const styleHandler = new Hono()
  .get('/style/:style_id', sValidator('param', z.object({ style_id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/style/:style_id/:z/:x/:y.:format',
    sValidator(
      'param',
      z.object({
        style_id: z.string(),
        z: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(0),
        ),
        x: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(0),
        ),
        y: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(0),
        ),
        format: z
          .enum(['png', 'jpg', 'webp'])
          .meta({ description: 'Image format requested in the URL.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/style/:style_id/static/:camera/:size.:format',
    sValidator(
      'param',
      z.object({
        style_id: z.string(),
        camera: z.string(),
        size: z.string(),
        format: z
          .enum(['png', 'jpg', 'webp'])
          .meta({ description: 'Image format requested in the URL.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/style/:style_id/static/:camera/:size.:format',
    sValidator(
      'param',
      z.object({
        style_id: z.string(),
        camera: z.string(),
        size: z.string(),
        format: z
          .enum(['png', 'jpg', 'webp'])
          .meta({ description: 'Image format requested in the URL.' }),
      }),
    ),
    sValidator('json', StaticStyleOverlaySchema),
    (c) => { throw new Error('Not implemented') },
  )
