import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  IdResponseSchema,
  MappingFieldsResponseSchema,
  MappingListResponseSchema,
  MappingResponseSchema,
  MappingSchemaSchema,
} from '../components'

const t = initTRPC.create()

export const mappingsRouter = t.router({
  getMappings: t.procedure
    .input(
      type({
        'page[limit]?': 'number.integer >= 1 & number.integer <= 1000',
        'page[cursor]?': 'string',
        'sort?': 'string',
        'filter[profile]?': 'string',
        'filter[hepid]?': 'number.integer',
        'filter[hep_alias]?': 'string',
      }),
    )
    .output(MappingListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMappings: t.procedure
    .input(MappingSchemaSchema)
    .output(IdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMappingsMappingId: t.procedure
    .input(type({ mappingId: 'string' }))
    .output(MappingResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMappingsMappingId: t.procedure
    .input(
      type({
        mappingId: 'string',
        'guid?': 'string',
        'profile?': 'string',
        'hepid?': 'number.integer',
        'hep_alias?': 'string',
        'partid?': 'number.integer',
        'version?': 'number.integer',
        'retention?': 'number.integer',
        'partition_step?': 'number.integer',
        'create_index?': type({}),
        'create_table?': 'string',
        'correlation_mapping?': type({}),
        'fields_mapping?': type({}),
        'fields_settings?': type({}),
        'schema_mapping?': type({}),
        'schema_settings?': type({}),
      }),
    )
    .output(IdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMappingsMappingId: t.procedure.input(type({ mappingId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMappingsFields: t.procedure
    .input(type({ hepid: 'number.integer', profile: 'string' }))
    .output(MappingFieldsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
