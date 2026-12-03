import { Elysia, t } from 'elysia'
import { OptionOneNoDiscSchema, OptionTwoNoDiscSchema } from '../../components/schemas'
import { DiscriminatorWithMappingModel } from './model'

export const discriminatorWithMapping = new Elysia()
  .model({ OptionOneNoDisc: OptionOneNoDiscSchema, OptionTwoNoDisc: OptionTwoNoDiscSchema })
  .patch('/discriminator-with-mapping', ({ body }) => { throw new Error('Not implemented') }, {
    body: DiscriminatorWithMappingModel.oneOfWithTopLevelDiscriminatorAndMappingBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'oneOf with discriminator and mapping',
      description:
        'Polymorphic `oneOf` schema with a top-level discriminator and a mapping definition.',
      operationId: 'oneOfWithTopLevelDiscriminatorAndMapping',
    },
  })
