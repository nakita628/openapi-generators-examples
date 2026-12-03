import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CameraSetBodySchema } from '../components'

export const cameraHandler = new Hono()
  .put(
    '/camera/:camera_name/set/:feature/:sub_command',
    sValidator(
      'param',
      type({
        camera_name: 'string',
        feature: 'string',
        sub_command: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    sValidator('json', CameraSetBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/camera/:camera_name/set/:feature',
    sValidator('param', type({ camera_name: 'string', feature: 'string' })),
    sValidator(
      'query',
      type({
        'sub_command?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === 'null' ? null : data))
              .to('null'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    sValidator('json', CameraSetBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
