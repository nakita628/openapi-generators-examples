import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.xor([
      z.intersection(OptionOneNoDiscSchema, z.object({ discrim: z.literal('Option One') })),
      z.intersection(OptionTwoNoDiscSchema, z.object({ discrim: z.literal('Option Two') })),
    ]),
  ),
  (c) => { throw new Error('Not implemented') },
)
