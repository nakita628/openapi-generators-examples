import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
import { OptionOneNoDiscSchema, OptionTwoNoDiscSchema } from '../components'

export const discriminatorWithMappingHandler = new Hono().patch(
  '/discriminator-with-mapping',
  describeRoute({
    operationId: 'oneOfWithTopLevelDiscriminatorAndMapping',
    summary: 'oneOf with discriminator and mapping',
    description:
      'Polymorphic `oneOf` schema with a top-level discriminator and a mapping definition.',
    responses: { '200': { description: 'Updated' } },
  }),
  validator(
    'json',
    v.union([
      v.intersect([OptionOneNoDiscSchema, v.object({ discrim: v.literal('Option One') })]),
      v.intersect([OptionTwoNoDiscSchema, v.object({ discrim: v.literal('Option Two') })]),
    ]),
  ),
  (c) => { throw new Error('Not implemented') },
)
