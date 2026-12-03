import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  OptionOneNoDiscSchema,
  OptionTwoNoDiscSchema,
  OptionThreeNoDiscSchema,
} from '../components'

export const mappingWithDuplicateSchemasHandler = new Hono().patch(
  '/mapping-with-duplicate-schemas',
  sValidator(
    'json',
    v.union([
      v.intersect([
        OptionOneNoDiscSchema,
        v.object({ discrimValue: v.picklist(['oneA', 'oneB', 'oneC']) }),
      ]),
      v.intersect([
        OptionTwoNoDiscSchema,
        v.object({ discrimValue: v.picklist(['twoA', 'twoB']) }),
      ]),
      v.intersect([OptionThreeNoDiscSchema, v.object({ discrimValue: v.literal('three') })]),
    ]),
  ),
  (c) => { throw new Error('Not implemented') },
)
