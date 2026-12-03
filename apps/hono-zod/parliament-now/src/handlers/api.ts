import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { AnnunciatorMessageTypeSchema } from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/Message/message/:annunciator/current',
    sValidator('param', z.object({ annunciator: AnnunciatorMessageTypeSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Message/message/:annunciator/:date',
    sValidator(
      'param',
      z.object({
        annunciator: AnnunciatorMessageTypeSchema,
        date: z.iso.datetime({ offset: true }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
