import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  OptionOneNoDiscSchema,
  OptionTwoNoDiscSchema,
  OptionThreeNoDiscSchema,
} from '../components'

export const mappingWithDuplicateSchemasHandler = new Hono().patch(
  '/mapping-with-duplicate-schemas',
  describeRoute({
    summary: 'Handle a schema with duplicate mapping schemas',
    description:
      'Render a schema with a discriminator, where the mapping reuses a schema more than once.\n> **Note:** the discriminator is `discrimValue`, not `discrim`.',
    responses: { '201': { description: 'OK' } },
  }),
  validator(
    'json',
    z.xor([
      z.intersection(
        OptionOneNoDiscSchema,
        z.object({ discrimValue: z.enum(['oneA', 'oneB', 'oneC']) }),
      ),
      z.intersection(OptionTwoNoDiscSchema, z.object({ discrimValue: z.enum(['twoA', 'twoB']) })),
      z.intersection(OptionThreeNoDiscSchema, z.object({ discrimValue: z.literal('three') })),
    ]),
  ),
  (c) => { throw new Error('Not implemented') },
)
