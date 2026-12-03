import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CameraSetBodySchema } from '../components'

export const cameraHandler = new Hono()
  .put(
    '/camera/:camera_name/set/:feature/:sub_command',
    sValidator(
      'param',
      z.object({
        camera_name: z.string(),
        feature: z.string(),
        sub_command: z.union([
          z.string(),
          z.preprocess((val) => (val === 'null' ? null : val), z.null()),
        ]),
      }),
    ),
    sValidator('json', CameraSetBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/camera/:camera_name/set/:feature',
    sValidator('param', z.object({ camera_name: z.string(), feature: z.string() })),
    sValidator(
      'query',
      z.object({
        sub_command: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
      }),
    ),
    sValidator('json', CameraSetBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
