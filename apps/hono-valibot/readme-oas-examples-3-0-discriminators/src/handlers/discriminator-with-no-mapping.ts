import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { OptionOneNoDiscSchema, OptionTwoNoDiscSchema } from '../components'

export const discriminatorWithNoMappingHandler = new Hono().patch(
  '/discriminator-with-no-mapping',
  sValidator(
    'json',
    v.union([
      v.intersect([OptionOneNoDiscSchema, v.object({ discrim: v.literal('OptionOneNoDisc') })]),
      v.intersect([OptionTwoNoDiscSchema, v.object({ discrim: v.literal('OptionTwoNoDisc') })]),
    ]),
  ),
  (c) => { throw new Error('Not implemented') },
)
