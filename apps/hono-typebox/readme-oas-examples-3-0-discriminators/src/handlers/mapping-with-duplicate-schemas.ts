import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  OptionOneNoDiscSchema,
  OptionTwoNoDiscSchema,
  OptionThreeNoDiscSchema,
} from '../components'

export const mappingWithDuplicateSchemasHandler = new Hono().patch(
  '/mapping-with-duplicate-schemas',
  tbValidator(
    'json',
    Type.Union([
      Type.Intersect([
        OptionOneNoDiscSchema,
        Type.Object({
          discrimValue: Type.Union([
            Type.Literal('oneA'),
            Type.Literal('oneB'),
            Type.Literal('oneC'),
          ]),
        }),
      ]),
      Type.Intersect([
        OptionTwoNoDiscSchema,
        Type.Object({ discrimValue: Type.Union([Type.Literal('twoA'), Type.Literal('twoB')]) }),
      ]),
      Type.Intersect([
        OptionThreeNoDiscSchema,
        Type.Object({ discrimValue: Type.Literal('three') }),
      ]),
    ]),
  ),
  (c) => { throw new Error('Not implemented') },
)
