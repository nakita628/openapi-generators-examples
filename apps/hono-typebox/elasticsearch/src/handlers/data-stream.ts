import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  TypesDurationSchema,
  TypesIndexNameSchema,
  TypesIndicesSchema,
  TypesExpandWildcardsSchema,
  IndicesTypesIndexSettingsSchema,
  IndicesTypesDownsamplingRoundSchema,
  IndicesTypesSamplingMethodSchema,
  TypesMappingTypeMappingSchema,
  IndicesTypesDataStreamFailureStoreSchema,
  TypesDataStreamNameSchema,
  TypesDataStreamNamesSchema,
  IndicesModifyDataStreamActionSchema,
} from '../components'

export const dataStreamHandler = new Hono()
  .get(
    '/_data_stream/:name',
    tbValidator('param', Type.Object({ name: TypesDataStreamNamesSchema })),
    tbValidator(
      'query',
      Type.Object({
        expand_wildcards: Type.Optional(
          Type.Intersect([TypesExpandWildcardsSchema], { default: 'open' }),
        ),
        include_defaults: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        master_timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
        verbose: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_data_stream/:name',
    tbValidator('param', Type.Object({ name: TypesDataStreamNameSchema })),
    tbValidator(
      'query',
      Type.Object({
        master_timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
        timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_data_stream/:name',
    tbValidator('param', Type.Object({ name: TypesDataStreamNamesSchema })),
    tbValidator(
      'query',
      Type.Object({
        master_timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
        expand_wildcards: Type.Optional(
          Type.Intersect([TypesExpandWildcardsSchema], { default: 'open' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_data_stream/_stats',
    tbValidator(
      'query',
      Type.Object({
        expand_wildcards: Type.Optional(
          Type.Intersect([TypesExpandWildcardsSchema], { default: 'open,closed' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_data_stream/:name/_stats',
    tbValidator('param', Type.Object({ name: TypesIndicesSchema })),
    tbValidator(
      'query',
      Type.Object({
        expand_wildcards: Type.Optional(
          Type.Intersect([TypesExpandWildcardsSchema], { default: 'open,closed' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_data_stream/:name/_lifecycle',
    tbValidator('param', Type.Object({ name: TypesDataStreamNamesSchema })),
    tbValidator(
      'query',
      Type.Object({
        expand_wildcards: Type.Optional(
          Type.Intersect([TypesExpandWildcardsSchema], { default: 'open' }),
        ),
        include_defaults: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        master_timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_data_stream/:name/_lifecycle',
    tbValidator('param', Type.Object({ name: TypesDataStreamNamesSchema })),
    tbValidator(
      'query',
      Type.Object({
        expand_wildcards: Type.Optional(
          Type.Intersect([TypesExpandWildcardsSchema], { default: 'open' }),
        ),
        master_timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
        timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        data_retention: Type.Optional(TypesDurationSchema),
        downsampling: Type.Optional(
          Type.Array(IndicesTypesDownsamplingRoundSchema, {
            description:
              'The downsampling configuration to execute for the managed backing index after rollover.',
          }),
        ),
        downsampling_method: Type.Optional(IndicesTypesSamplingMethodSchema),
        enabled: Type.Optional(
          Type.Boolean({
            description:
              "If defined, it turns data stream lifecycle on/off (`true`/`false`) for this data stream. A data stream lifecycle\nthat's disabled (enabled: `false`) will have no effect on the data stream.",
            default: true,
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_data_stream/:name/_lifecycle',
    tbValidator('param', Type.Object({ name: TypesDataStreamNamesSchema })),
    tbValidator(
      'query',
      Type.Object({
        expand_wildcards: Type.Optional(
          Type.Intersect([TypesExpandWildcardsSchema], { default: 'open' }),
        ),
        master_timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
        timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_data_stream/:name/_options',
    tbValidator('param', Type.Object({ name: TypesDataStreamNamesSchema })),
    tbValidator(
      'query',
      Type.Object({
        expand_wildcards: Type.Optional(
          Type.Intersect([TypesExpandWildcardsSchema], { default: 'open' }),
        ),
        master_timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_data_stream/:name/_options',
    tbValidator('param', Type.Object({ name: TypesDataStreamNamesSchema })),
    tbValidator(
      'query',
      Type.Object({
        expand_wildcards: Type.Optional(
          Type.Intersect([TypesExpandWildcardsSchema], { default: 'open' }),
        ),
        master_timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
        timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({ failure_store: Type.Optional(IndicesTypesDataStreamFailureStoreSchema) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_data_stream/:name/_options',
    tbValidator('param', Type.Object({ name: TypesDataStreamNamesSchema })),
    tbValidator(
      'query',
      Type.Object({
        expand_wildcards: Type.Optional(
          Type.Intersect([TypesExpandWildcardsSchema], { default: 'open' }),
        ),
        master_timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
        timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_data_stream',
    tbValidator(
      'query',
      Type.Object({
        expand_wildcards: Type.Optional(
          Type.Intersect([TypesExpandWildcardsSchema], { default: 'open' }),
        ),
        include_defaults: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        master_timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
        verbose: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_data_stream/:name/_mappings',
    tbValidator('param', Type.Object({ name: TypesIndicesSchema })),
    tbValidator(
      'query',
      Type.Object({
        master_timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_data_stream/:name/_mappings',
    tbValidator('param', Type.Object({ name: TypesIndicesSchema })),
    tbValidator(
      'query',
      Type.Object({
        dry_run: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        master_timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
        timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
      }),
    ),
    tbValidator('json', TypesMappingTypeMappingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_data_stream/:name/_settings',
    tbValidator('param', Type.Object({ name: TypesIndicesSchema })),
    tbValidator(
      'query',
      Type.Object({
        master_timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_data_stream/:name/_settings',
    tbValidator('param', Type.Object({ name: TypesIndicesSchema })),
    tbValidator(
      'query',
      Type.Object({
        dry_run: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        master_timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
        timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
      }),
    ),
    tbValidator('json', IndicesTypesIndexSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_data_stream/_migrate/:name',
    tbValidator('param', Type.Object({ name: TypesIndexNameSchema })),
    tbValidator(
      'query',
      Type.Object({
        master_timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
        timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_data_stream/_modify',
    tbValidator(
      'json',
      Type.Object({
        actions: Type.Array(IndicesModifyDataStreamActionSchema, {
          description: 'Actions to perform.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_data_stream/_promote/:name',
    tbValidator('param', Type.Object({ name: TypesIndexNameSchema })),
    tbValidator(
      'query',
      Type.Object({
        master_timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
