import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { CameraSetBodySchema } from '../components'

export const cameraHandler = new Hono()
  .put(
    '/camera/:camera_name/set/:feature/:sub_command',
    sValidator(
      'param',
      v.object({
        camera_name: v.string(),
        feature: v.string(),
        sub_command: v.union([
          v.string(),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.null(),
          ),
        ]),
      }),
    ),
    sValidator('json', CameraSetBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/camera/:camera_name/set/:feature',
    sValidator('param', v.object({ camera_name: v.string(), feature: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          sub_command: v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.null(),
            ),
          ]),
        }),
      ),
    ),
    sValidator('json', CameraSetBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
