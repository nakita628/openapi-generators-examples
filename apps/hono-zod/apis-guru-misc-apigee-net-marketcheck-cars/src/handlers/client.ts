import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const clientHandler = new Hono()
  .get(
    '/client/configure/get',
    sValidator(
      'query',
      z.object({ api_key: z.string().exactOptional(), country: z.enum(['US', 'CA', 'UK']) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/client/configure/set',
    sValidator(
      'query',
      z.object({ api_key: z.string().exactOptional(), country: z.enum(['US', 'CA', 'UK']) }),
    ),
    sValidator(
      'form',
      z.object({ csvfile: z.file().meta({ description: 'csv file with filters' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
