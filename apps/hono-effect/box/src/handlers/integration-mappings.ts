import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  FolderReferenceSchema,
  IntegrationMappingBoxItemSlackSchema,
  IntegrationMappingSlackCreateRequestSchema,
  IntegrationMappingSlackOptionsSchema,
  IntegrationMappingTeamsCreateRequestSchema,
} from '../components'

export const integrationMappingsHandler = new Hono()
  .get(
    '/integration_mappings/slack',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          marker: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isLessThanOrEqualToBigInt(1000n),
            ),
          ),
          partner_item_type: Schema.optionalKey(Schema.Literal('channel')),
          partner_item_id: Schema.optionalKey(Schema.String),
          box_item_id: Schema.optionalKey(Schema.String),
          box_item_type: Schema.optionalKey(Schema.Literal('folder')),
          is_manually_created: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/integration_mappings/slack',
    sValidator('json', Schema.toStandardSchemaV1(IntegrationMappingSlackCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/integration_mappings/slack/:integration_mapping_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ integration_mapping_id: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          box_item: Schema.optionalKey(IntegrationMappingBoxItemSlackSchema),
          options: Schema.optionalKey(IntegrationMappingSlackOptionsSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/integration_mappings/slack/:integration_mapping_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ integration_mapping_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/integration_mappings/teams',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          partner_item_type: Schema.optionalKey(Schema.Literals(['channel', 'team'])),
          partner_item_id: Schema.optionalKey(Schema.String),
          box_item_id: Schema.optionalKey(Schema.String),
          box_item_type: Schema.optionalKey(Schema.Literal('folder')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/integration_mappings/teams',
    sValidator('json', Schema.toStandardSchemaV1(IntegrationMappingTeamsCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/integration_mappings/teams/:integration_mapping_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ integration_mapping_id: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          box_item: Schema.optionalKey(
            (() => {
              const M0 = FolderReferenceSchema
              const M1 = Schema.Unknown.annotate({
                description:
                  'The Box folder, to which the object from the partner app domain is mapped.',
              })
              const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                Schema.is(M0)(input) && Schema.is(M1)(input)
              return Schema.Unknown.pipe(
                Schema.decodeTo(Schema.declare(isAll), {
                  decode: SchemaGetter.transformEffect((input) =>
                    Effect.all([
                      Schema.decodeUnknownEffect(M0)(input),
                      Schema.decodeUnknownEffect(M1)(input),
                    ]).pipe(
                      Effect.mapError((error) => error.issue),
                      Effect.flatMap((values) => {
                        const merged = values.every(
                          (value) =>
                            typeof value === 'object' && value !== null && !Array.isArray(value),
                        )
                          ? Object.assign({}, ...values)
                          : values[0]
                        return isAll(merged)
                          ? Effect.succeed(merged)
                          : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                      }),
                    ),
                  ),
                  encode: SchemaGetter.passthrough({ strict: false }),
                }),
              )
            })(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/integration_mappings/teams/:integration_mapping_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ integration_mapping_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
