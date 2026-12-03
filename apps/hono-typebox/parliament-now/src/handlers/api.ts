import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { AnnunciatorMessageTypeSchema } from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/Message/message/:annunciator/current',
    tbValidator('param', Type.Object({ annunciator: AnnunciatorMessageTypeSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Message/message/:annunciator/:date',
    tbValidator(
      'param',
      Type.Object({
        annunciator: AnnunciatorMessageTypeSchema,
        date: Type.String({ format: 'date-time' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
