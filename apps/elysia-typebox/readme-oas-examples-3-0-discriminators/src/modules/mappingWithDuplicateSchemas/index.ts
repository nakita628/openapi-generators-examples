import { Elysia, t } from 'elysia'
import {
  OptionOneNoDiscSchema,
  OptionThreeNoDiscSchema,
  OptionTwoNoDiscSchema,
} from '../../components/schemas'
import { MappingWithDuplicateSchemasModel } from './model'

export const mappingWithDuplicateSchemas = new Elysia()
  .model({
    OptionOneNoDisc: OptionOneNoDiscSchema,
    OptionThreeNoDisc: OptionThreeNoDiscSchema,
    OptionTwoNoDisc: OptionTwoNoDiscSchema,
  })
  .patch('/mapping-with-duplicate-schemas', ({ body }) => { throw new Error('Not implemented') }, {
    body: MappingWithDuplicateSchemasModel.patchMappingWithDuplicateSchemasBody,
    response: { 201: t.Void() },
    detail: {
      tags: [],
      summary: 'Handle a schema with duplicate mapping schemas',
      description:
        'Render a schema with a discriminator, where the mapping reuses a schema more than once.\n> **Note:** the discriminator is `discrimValue`, not `discrim`.',
      operationId: 'patchMappingWithDuplicateSchemas',
    },
  })
