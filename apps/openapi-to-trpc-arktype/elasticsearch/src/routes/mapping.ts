import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  IndicesGetFieldMappingTypeFieldMappingsSchema,
  IndicesGetMappingIndexMappingRecordSchema,
  TypesDurationSchema,
  TypesExpandWildcardsSchema,
  TypesFieldsSchema,
} from '../components'

const t = initTRPC.create()

export const mappingRouter = t.router({
  getMappingFieldFields: t.procedure
    .input(
      type({
        fields: TypesFieldsSchema,
        'allow_no_indices?': 'boolean',
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'ignore_unavailable?': 'boolean',
        'include_defaults?': 'boolean',
      }),
    )
    .output(type({ '[string]': IndicesGetFieldMappingTypeFieldMappingsSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMapping: t.procedure
    .input(
      type({
        'allow_no_indices?': 'boolean',
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'ignore_unavailable?': 'boolean',
        'local?': 'boolean',
        'master_timeout?': TypesDurationSchema,
      }),
    )
    .output(type({ '[string]': IndicesGetMappingIndexMappingRecordSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
