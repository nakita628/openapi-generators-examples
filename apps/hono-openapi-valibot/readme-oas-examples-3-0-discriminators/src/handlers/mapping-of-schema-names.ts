import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.union([
      v.intersect([OptionOneNoDiscSchema, v.object({ discrim: v.literal('OptionOneNoDisc') })]),
      v.intersect([OptionTwoNoDiscSchema, v.object({ discrim: v.literal('OptionTwoNoDisc') })]),
    ]),
  ),
  (c) => { throw new Error('Not implemented') },
)
