import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { OptionOneNoDiscSchema, OptionTwoNoDiscSchema } from '../components'

export const discriminatorWithMappingHandler = new Hono().patch(
  '/discriminator-with-mapping',
  sValidator(
    'json',
    v.union([
      v.intersect([OptionOneNoDiscSchema, v.object({ discrim: v.literal('Option One') })]),
      v.intersect([OptionTwoNoDiscSchema, v.object({ discrim: v.literal('Option Two') })]),
    ]),
  ),
  (c) => { throw new Error('Not implemented') },
)
