import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { OptionOneNoDiscSchema, OptionTwoNoDiscSchema } from '../components'

export const discriminatorWithMappingHandler = new Hono().patch(
  '/discriminator-with-mapping',
  tbValidator(
    'json',
    Type.Union([
      Type.Intersect([OptionOneNoDiscSchema, Type.Object({ discrim: Type.Literal('Option One') })]),
      Type.Intersect([OptionTwoNoDiscSchema, Type.Object({ discrim: Type.Literal('Option Two') })]),
    ]),
  ),
  (c) => { throw new Error('Not implemented') },
)
