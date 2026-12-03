import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const clipsHandler = new Hono().get(
  '/clips/:pid',
  sValidator(
    'param',
    type({
      pid: type('string')
        .and(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
        .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters')),
    }),
  ),
  sValidator(
    'query',
    type({ rights: "'mobile' | 'tv' | 'web'", availability: "'all' | 'available'" }),
  ),
  (c) => { throw new Error('Not implemented') },
)
