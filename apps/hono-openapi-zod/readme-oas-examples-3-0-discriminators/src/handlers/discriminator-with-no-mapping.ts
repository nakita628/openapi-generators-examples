import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.xor([
      z.intersection(OptionOneNoDiscSchema, z.object({ discrim: z.literal('OptionOneNoDisc') })),
      z.intersection(OptionTwoNoDiscSchema, z.object({ discrim: z.literal('OptionTwoNoDisc') })),
    ]),
  ),
  (c) => { throw new Error('Not implemented') },
)
