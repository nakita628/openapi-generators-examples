import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { OptionOneNoDiscSchema, OptionTwoNoDiscSchema } from '../components'

export const discriminatorWithNoMappingHandler = new Hono().patch(
  '/discriminator-with-no-mapping',
  tbValidator(
    'json',
    Type.Union([
      Type.Intersect([
        OptionOneNoDiscSchema,
        Type.Object({ discrim: Type.Literal('OptionOneNoDisc') }),
      ]),
      Type.Intersect([
        OptionTwoNoDiscSchema,
        Type.Object({ discrim: Type.Literal('OptionTwoNoDisc') }),
      ]),
    ]),
  ),
  (c) => { throw new Error('Not implemented') },
)
