import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import { OptionOneNoDiscSchema, OptionTwoNoDiscSchema } from '../components'

export const mappingOfSchemaNamesHandler = new Hono().patch(
  '/mapping-of-schema-names',
  describeRoute({
    summary: 'Discriminator with a schema name mapping',
    description: 'Schema names, instead of `$ref` pointers, can be used in discriminator mappings.',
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
