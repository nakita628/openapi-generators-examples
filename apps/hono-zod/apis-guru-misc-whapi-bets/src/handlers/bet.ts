import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ComplexBetRequestBodySchema, SingleBetRequestBodySchema } from '../components'

export const betHandler = new Hono()
  .post(
    '/bet/complex',
    sValidator(
      'query',
      z.object({
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        apikey: z.string().regex(/^[a-zA-Z0-9]{19,50}$/),
        apisecret: z.string().regex(/^[a-zA-Z0-9]{19,50}$/),
        apiticket: z.string().regex(/^[a-zA-Z][a-zA-Z0-9-]{39,100}$/),
      }),
    ),
    sValidator('json', ComplexBetRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bet/single',
    sValidator(
      'query',
      z.object({
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        apikey: z.string().regex(/^[a-zA-Z0-9]{19,50}$/),
        apisecret: z.string().regex(/^[a-zA-Z0-9]{19,50}$/),
        apiticket: z.string().regex(/^[a-zA-Z][a-zA-Z0-9-]{39,100}$/),
      }),
    ),
    sValidator('json', SingleBetRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
