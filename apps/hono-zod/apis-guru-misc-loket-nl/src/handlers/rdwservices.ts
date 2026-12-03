import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const rdwservicesHandler = new Hono().get(
  '/rdwservices/additionaltaxliability',
  sValidator('query', z.object({ licensePlateNumber: z.string() })),
  sValidator(
    'header',
    z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
