import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  IndicesTypesIndexSettingsSchema,
  TypesIndexNameSchema,
  TypesMappingTypeMappingSchema,
} from '../components'

const t = initTRPC.create()

export const createFromRouter = t.router({
  putCreateFromSourceDest: t.procedure
    .input(
      type({
        source: TypesIndexNameSchema,
        dest: TypesIndexNameSchema,
        'mappings_override?': TypesMappingTypeMappingSchema.describe(
          'Mappings overrides to be applied to the destination index (optional)',
        ),
        'settings_override?': IndicesTypesIndexSettingsSchema.describe(
          'Settings overrides to be applied to the destination index (optional)',
        ),
        'remove_index_blocks?': type('boolean').describe(
          'If index blocks should be removed when creating destination index (optional)',
        ),
      }),
    )
    .output(
      type({
        acknowledged: 'boolean',
        index: TypesIndexNameSchema,
        shards_acknowledged: 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCreateFromSourceDest: t.procedure
    .input(
      type({
        source: TypesIndexNameSchema,
        dest: TypesIndexNameSchema,
        'mappings_override?': TypesMappingTypeMappingSchema.describe(
          'Mappings overrides to be applied to the destination index (optional)',
        ),
        'settings_override?': IndicesTypesIndexSettingsSchema.describe(
          'Settings overrides to be applied to the destination index (optional)',
        ),
        'remove_index_blocks?': type('boolean').describe(
          'If index blocks should be removed when creating destination index (optional)',
        ),
      }),
    )
    .output(
      type({
        acknowledged: 'boolean',
        index: TypesIndexNameSchema,
        shards_acknowledged: 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
