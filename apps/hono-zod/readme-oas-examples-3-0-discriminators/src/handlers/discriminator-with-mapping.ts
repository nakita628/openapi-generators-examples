import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { OptionOneNoDiscSchema, OptionTwoNoDiscSchema } from '../components'

export const discriminatorWithMappingHandler = new Hono().patch(
  '/discriminator-with-mapping',
  sValidator(
    'json',
    z.xor([
      z.intersection(OptionOneNoDiscSchema, z.object({ discrim: z.literal('Option One') })),
      z.intersection(OptionTwoNoDiscSchema, z.object({ discrim: z.literal('Option Two') })),
    ]),
  ),
  (c) => { throw new Error('Not implemented') },
)
