import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { CameraSetBodySchema } from '../components'

export const cameraHandler = new Hono()
  .put(
    '/camera/:camera_name/set/:feature/:sub_command',
    tbValidator(
      'param',
      Type.Object({
        camera_name: Type.String(),
        feature: Type.String(),
        sub_command: Type.Union([Type.String(), Type.Null()]),
      }),
    ),
    tbValidator('json', CameraSetBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/camera/:camera_name/set/:feature',
    tbValidator('param', Type.Object({ camera_name: Type.String(), feature: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ sub_command: Type.Optional(Type.Union([Type.String(), Type.Null()])) }),
    ),
    tbValidator('json', CameraSetBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
