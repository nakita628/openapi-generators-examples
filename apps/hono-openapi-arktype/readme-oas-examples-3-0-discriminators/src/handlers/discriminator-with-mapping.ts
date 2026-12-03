import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type(type(OptionOneNoDiscSchema).and({ discrim: "'Option One'" })).or(
      type(OptionTwoNoDiscSchema).and({ discrim: "'Option Two'" }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
