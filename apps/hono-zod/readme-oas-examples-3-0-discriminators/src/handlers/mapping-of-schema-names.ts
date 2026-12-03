import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { OptionOneNoDiscSchema, OptionTwoNoDiscSchema } from '../components'

export const mappingOfSchemaNamesHandler = new Hono().patch(
  '/mapping-of-schema-names',
  sValidator(
    'json',
    z.xor([
      z.intersection(OptionOneNoDiscSchema, z.object({ discrim: z.literal('OptionOneNoDisc') })),
      z.intersection(OptionTwoNoDiscSchema, z.object({ discrim: z.literal('OptionTwoNoDisc') })),
    ]),
  ),
  (c) => { throw new Error('Not implemented') },
)
