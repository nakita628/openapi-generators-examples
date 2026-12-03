import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const hookEventsHandler = new Hono()
  .get('/hook_events', (c) => { throw new Error('Not implemented') })
  .get(
    '/hook_events/:subject_type',
    tbValidator(
      'param',
      Type.Object({
        subject_type: Type.Union([Type.Literal('repository'), Type.Literal('workspace')]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
