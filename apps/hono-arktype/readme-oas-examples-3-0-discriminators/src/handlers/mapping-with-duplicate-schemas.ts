import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  OptionOneNoDiscSchema,
  OptionTwoNoDiscSchema,
  OptionThreeNoDiscSchema,
} from '../components'

export const mappingWithDuplicateSchemasHandler = new Hono().patch(
  '/mapping-with-duplicate-schemas',
  sValidator(
    'json',
    type(
      type(type(OptionOneNoDiscSchema).and({ discrimValue: "'oneA' | 'oneB' | 'oneC'" })).or(
        type(OptionTwoNoDiscSchema).and({ discrimValue: "'twoA' | 'twoB'" }),
      ),
    ).or(type(OptionThreeNoDiscSchema).and({ discrimValue: "'three'" })),
  ),
  (c) => { throw new Error('Not implemented') },
)
