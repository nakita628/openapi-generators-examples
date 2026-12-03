import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { EditSchema } from '../components'

export const renderHandler = new Hono()
  .post('/render', sValidator('json', EditSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/render/:id',
    sValidator(
      'param',
      z.object({
        id: z
          .string()
          .regex(/^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
