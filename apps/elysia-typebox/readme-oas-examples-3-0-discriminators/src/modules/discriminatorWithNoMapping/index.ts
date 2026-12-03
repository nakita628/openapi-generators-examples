import { Elysia, t } from 'elysia'
import { OptionOneNoDiscSchema, OptionTwoNoDiscSchema } from '../../components/schemas'
import { DiscriminatorWithNoMappingModel } from './model'

export const discriminatorWithNoMapping = new Elysia()
  .model({ OptionOneNoDisc: OptionOneNoDiscSchema, OptionTwoNoDisc: OptionTwoNoDiscSchema })
  .patch('/discriminator-with-no-mapping', ({ body }) => { throw new Error('Not implemented') }, {
    body: DiscriminatorWithNoMappingModel.oneOfWithTopLevelDiscriminatorNoMappingBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'oneOf with top-level discriminator (no mapping)',
      description:
        'Polymorphic `oneOf` schema with a top-level discriminator and **no** mapping definition.',
      operationId: 'oneOfWithTopLevelDiscriminatorNoMapping',
    },
  })
