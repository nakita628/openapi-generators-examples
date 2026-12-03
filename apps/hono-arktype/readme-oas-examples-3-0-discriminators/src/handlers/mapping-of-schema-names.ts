import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { OptionOneNoDiscSchema, OptionTwoNoDiscSchema } from '../components'

export const mappingOfSchemaNamesHandler = new Hono().patch(
  '/mapping-of-schema-names',
  sValidator(
    'json',
    type(type(OptionOneNoDiscSchema).and({ discrim: "'OptionOneNoDisc'" })).or(
      type(OptionTwoNoDiscSchema).and({ discrim: "'OptionTwoNoDisc'" }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
