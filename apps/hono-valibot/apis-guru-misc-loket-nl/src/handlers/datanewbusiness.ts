import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const datanewbusinessHandler = new Hono()
  .get(
    '/datanewbusiness/functions',
    sValidator(
      'header',
      v.object({
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s[\w-]+$/)),
          v.metadata({ examples: ['Bearer <TOKEN>'] }),
        ),
        accept: v.pipe(
          v.string(),
          v.metadata({ examples: ['application/json;version=2018-01-01'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/datanewbusiness/token',
    sValidator(
      'header',
      v.object({
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s[\w-]+$/)),
          v.metadata({ examples: ['Bearer <TOKEN>'] }),
        ),
        accept: v.pipe(
          v.string(),
          v.metadata({ examples: ['application/json;version=2018-01-01'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
