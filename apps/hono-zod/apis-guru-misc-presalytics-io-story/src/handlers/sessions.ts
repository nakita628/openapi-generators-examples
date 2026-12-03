import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const sessionsHandler = new Hono()
  .get(
    '/sessions/:session_id',
    sValidator('param', z.object({ session_id: z.uuid() })),
    sValidator('query', z.object({ include_relationships: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sessions/:session_id',
    sValidator('param', z.object({ session_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sessions/:session_id/views',
    sValidator('param', z.object({ session_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sessions/:session_id/views',
    sValidator('param', z.object({ session_id: z.uuid() })),
    sValidator(
      'json',
      z
        .object({
          activeMSecs: z.int().exactOptional(),
          additional: z.string().exactOptional(),
          endTime: z.iso.datetime({ offset: true }),
          pageNumber: z.int(),
          startTime: z.iso.datetime({ offset: true }),
        })
        .meta({
          description: 'A page view required a page number from the story outline to be created',
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
