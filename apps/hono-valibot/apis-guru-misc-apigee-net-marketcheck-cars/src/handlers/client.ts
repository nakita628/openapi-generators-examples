import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const clientHandler = new Hono()
  .get(
    '/client/configure/get',
    sValidator(
      'query',
      v.object({ api_key: v.optional(v.string()), country: v.picklist(['US', 'CA', 'UK']) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/client/configure/set',
    sValidator(
      'query',
      v.object({ api_key: v.optional(v.string()), country: v.picklist(['US', 'CA', 'UK']) }),
    ),
    sValidator(
      'form',
      v.object({ csvfile: v.pipe(v.file(), v.description('csv file with filters')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
