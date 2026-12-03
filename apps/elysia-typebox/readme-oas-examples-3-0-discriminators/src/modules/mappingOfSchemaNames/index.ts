import { Elysia, t } from 'elysia'
import { OptionOneNoDiscSchema, OptionTwoNoDiscSchema } from '../../components/schemas'
import { MappingOfSchemaNamesModel } from './model'

export const mappingOfSchemaNames = new Elysia()
  .model({ OptionOneNoDisc: OptionOneNoDiscSchema, OptionTwoNoDisc: OptionTwoNoDiscSchema })
  .patch('/mapping-of-schema-names', ({ body }) => { throw new Error('Not implemented') }, {
    body: MappingOfSchemaNamesModel.patchMappingOfSchemaNamesBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Discriminator with a schema name mapping',
      description:
        'Schema names, instead of `$ref` pointers, can be used in discriminator mappings.',
      operationId: 'patchMappingOfSchemaNames',
    },
  })
