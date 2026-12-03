import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type(
      type(type(OptionOneNoDiscSchema).and({ discrimValue: "'oneA' | 'oneB' | 'oneC'" })).or(
        type(OptionTwoNoDiscSchema).and({ discrimValue: "'twoA' | 'twoB'" }),
      ),
    ).or(type(OptionThreeNoDiscSchema).and({ discrimValue: "'three'" })),
  ),
  (c) => { throw new Error('Not implemented') },
)
