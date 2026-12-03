import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type(type(OptionOneNoDiscSchema).and({ discrim: "'OptionOneNoDisc'" })).or(
      type(OptionTwoNoDiscSchema).and({ discrim: "'OptionTwoNoDisc'" }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
