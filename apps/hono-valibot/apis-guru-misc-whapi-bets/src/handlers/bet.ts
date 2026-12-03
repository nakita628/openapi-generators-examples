import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ComplexBetRequestBodySchema, SingleBetRequestBodySchema } from '../components'

export const betHandler = new Hono()
  .post(
    '/bet/complex',
    sValidator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          include: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          exclude: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        apikey: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]{19,50}$/)),
        apisecret: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]{19,50}$/)),
        apiticket: v.pipe(v.string(), v.regex(/^[a-zA-Z][a-zA-Z0-9-]{39,100}$/)),
      }),
    ),
    sValidator('json', ComplexBetRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bet/single',
    sValidator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          include: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          exclude: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        apikey: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]{19,50}$/)),
        apisecret: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]{19,50}$/)),
        apiticket: v.pipe(v.string(), v.regex(/^[a-zA-Z][a-zA-Z0-9-]{39,100}$/)),
      }),
    ),
    sValidator('json', SingleBetRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
