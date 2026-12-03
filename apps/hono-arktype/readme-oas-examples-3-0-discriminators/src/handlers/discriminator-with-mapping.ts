import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { OptionOneNoDiscSchema, OptionTwoNoDiscSchema } from '../components'

export const discriminatorWithMappingHandler = new Hono().patch(
  '/discriminator-with-mapping',
  sValidator(
    'json',
    type(type(OptionOneNoDiscSchema).and({ discrim: "'Option One'" })).or(
      type(OptionTwoNoDiscSchema).and({ discrim: "'Option Two'" }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
