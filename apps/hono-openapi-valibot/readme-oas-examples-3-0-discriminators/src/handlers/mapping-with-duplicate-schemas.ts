import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.union([
      v.intersect([
        OptionOneNoDiscSchema,
        v.object({ discrimValue: v.picklist(['oneA', 'oneB', 'oneC']) }),
      ]),
      v.intersect([
        OptionTwoNoDiscSchema,
        v.object({ discrimValue: v.picklist(['twoA', 'twoB']) }),
      ]),
      v.intersect([OptionThreeNoDiscSchema, v.object({ discrimValue: v.literal('three') })]),
    ]),
  ),
  (c) => { throw new Error('Not implemented') },
)
