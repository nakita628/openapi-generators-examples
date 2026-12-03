import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  OptionOneNoDiscSchema,
  OptionTwoNoDiscSchema,
  OptionThreeNoDiscSchema,
} from '../components'

export const mappingWithDuplicateSchemasHandler = new Hono().patch(
  '/mapping-with-duplicate-schemas',
  sValidator(
    'json',
    z.xor([
      z.intersection(
        OptionOneNoDiscSchema,
        z.object({ discrimValue: z.enum(['oneA', 'oneB', 'oneC']) }),
      ),
      z.intersection(OptionTwoNoDiscSchema, z.object({ discrimValue: z.enum(['twoA', 'twoB']) })),
      z.intersection(OptionThreeNoDiscSchema, z.object({ discrimValue: z.literal('three') })),
    ]),
  ),
  (c) => { throw new Error('Not implemented') },
)
