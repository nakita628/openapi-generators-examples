import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { SigninSchema } from '../components'

export const signinHandler = new Hono()
  .post('/signin', sValidator('json', SigninSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/signin/:signinId',
    sValidator(
      'param',
      v.object({
        signinId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/signin/:signinId',
    sValidator(
      'param',
      v.object({
        signinId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
    sValidator('json', SigninSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/signin/:signinId',
    sValidator(
      'param',
      v.object({
        signinId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
