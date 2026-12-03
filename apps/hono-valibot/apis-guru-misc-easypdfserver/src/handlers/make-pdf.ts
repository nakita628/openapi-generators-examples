import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const makePdfHandler = new Hono().post(
  '/make-pdf',
  sValidator(
    'json',
    v.object({ html: v.optional(v.string()), key: v.string(), url: v.optional(v.string()) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
