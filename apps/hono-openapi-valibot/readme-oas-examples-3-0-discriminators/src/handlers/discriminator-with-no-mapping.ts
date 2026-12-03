import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
import { OptionOneNoDiscSchema, OptionTwoNoDiscSchema } from '../components'

export const discriminatorWithNoMappingHandler = new Hono().patch(
  '/discriminator-with-no-mapping',
  describeRoute({
    operationId: 'oneOfWithTopLevelDiscriminatorNoMapping',
    summary: 'oneOf with top-level discriminator (no mapping)',
    description:
      'Polymorphic `oneOf` schema with a top-level discriminator and **no** mapping definition.',
    responses: { '200': { description: 'Updated' } },
  }),
  validator(
    'json',
    v.union([
      v.intersect([OptionOneNoDiscSchema, v.object({ discrim: v.literal('OptionOneNoDisc') })]),
      v.intersect([OptionTwoNoDiscSchema, v.object({ discrim: v.literal('OptionTwoNoDisc') })]),
    ]),
  ),
  (c) => { throw new Error('Not implemented') },
)
