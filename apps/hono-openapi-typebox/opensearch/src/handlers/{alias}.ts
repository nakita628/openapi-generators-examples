import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CommonDurationSchema,
  CommonIndexAliasSchema,
  CommonIndexNameSchema,
  CommonStringOrStringArraySchema,
  CommonWaitForActiveShardOptionsSchema,
  CommonMappingTypeMappingSchema,
  IndicesCommonAliasSchema,
  IndicesRolloverRolloverConditionsSchema,
  IndicesRollover200Response,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const aliasHandler2 = new Hono()
  .post(
    '/:alias/_rollover',
    describeRoute({
      operationId: 'indices.rollover.0',
      description:
        'Updates an alias to point to a new index when the existing index\nis considered to be too large or too old.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/dashboards/im-dashboards/rollover/',
      },
      responses: { '200': IndicesRollover200Response },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ alias: CommonIndexAliasSchema }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          cluster_manager_timeout: Type.Optional(CommonDurationSchema),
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
          master_timeout: Type.Optional(CommonDurationSchema),
          timeout: Type.Optional(CommonDurationSchema),
          wait_for_active_shards: Type.Optional(
            Type.Union(
              [
                Type.Union(
                  [
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    Type.String({ pattern: '^[+-]?\\d+$' }),
                  ],
                  { description: 'The number of active shards to wait for.' },
                ),
                CommonWaitForActiveShardOptionsSchema,
              ],
              {
                description:
                  'Waits until the specified number of shards is active before returning a response. Use `all` for all shards.',
              },
            ),
          ),
          pretty: Type.Optional(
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
          human: Type.Optional(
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
          error_trace: Type.Optional(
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
          source: Type.Optional(Type.String()),
          filter_path: Type.Optional(CommonStringOrStringArraySchema),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            aliases: Type.Optional(
              Type.Record(Type.String(), IndicesCommonAliasSchema, {
                description:
                  'Aliases for the target index.\nData streams do not support this parameter.',
              }),
            ),
            conditions: Type.Optional(IndicesRolloverRolloverConditionsSchema),
            mappings: Type.Optional(CommonMappingTypeMappingSchema),
            settings: Type.Optional(
              Type.Any({
                description:
                  'Configuration options for the index.\nData streams do not support this parameter.',
              }),
            ),
          },
          { description: 'The conditions that needs to be met for executing rollover' },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:alias/_rollover/:new_index',
    describeRoute({
      operationId: 'indices.rollover.1',
      description:
        'Updates an alias to point to a new index when the existing index\nis considered to be too large or too old.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/dashboards/im-dashboards/rollover/',
      },
      responses: { '200': IndicesRollover200Response },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ alias: CommonIndexAliasSchema, new_index: CommonIndexNameSchema }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          cluster_manager_timeout: Type.Optional(CommonDurationSchema),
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
          master_timeout: Type.Optional(CommonDurationSchema),
          timeout: Type.Optional(CommonDurationSchema),
          wait_for_active_shards: Type.Optional(
            Type.Union(
              [
                Type.Union(
                  [
                    Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    Type.String({ pattern: '^[+-]?\\d+$' }),
                  ],
                  { description: 'The number of active shards to wait for.' },
                ),
                CommonWaitForActiveShardOptionsSchema,
              ],
              {
                description:
                  'Waits until the specified number of shards is active before returning a response. Use `all` for all shards.',
              },
            ),
          ),
          pretty: Type.Optional(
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
          human: Type.Optional(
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
          error_trace: Type.Optional(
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
          source: Type.Optional(Type.String()),
          filter_path: Type.Optional(CommonStringOrStringArraySchema),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            aliases: Type.Optional(
              Type.Record(Type.String(), IndicesCommonAliasSchema, {
                description:
                  'Aliases for the target index.\nData streams do not support this parameter.',
              }),
            ),
            conditions: Type.Optional(IndicesRolloverRolloverConditionsSchema),
            mappings: Type.Optional(CommonMappingTypeMappingSchema),
            settings: Type.Optional(
              Type.Any({
                description:
                  'Configuration options for the index.\nData streams do not support this parameter.',
              }),
            ),
          },
          { description: 'The conditions that needs to be met for executing rollover' },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
