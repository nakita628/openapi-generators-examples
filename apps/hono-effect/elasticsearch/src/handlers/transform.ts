import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  TypesIdSchema,
  TypesDurationSchema,
  TypesMetadataSchema,
  TypesNameSchema,
  TransformTypesDestinationSchema,
  TransformTypesLatestSchema,
  TransformTypesPivotSchema,
  TransformTypesRetentionPolicyContainerSchema,
  TransformTypesSettingsSchema,
  TransformTypesSourceSchema,
  TransformTypesSyncContainerSchema,
} from '../components'

export const transformHandler = new Hono()
  .get(
    '/_transform/:transform_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transform_id: Schema.Union([
            TypesNameSchema,
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(TypesNameSchema)),
            ),
          ]),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allow_no_match: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          from: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          size: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          exclude_generated: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_transform/:transform_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ transform_id: TypesIdSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          defer_validation: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('30s'))),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dest: TransformTypesDestinationSchema.annotate({
            description: 'The destination for the transform.',
          }),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'Free text description of the transform.' }),
          ),
          frequency: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('1m')),
          ).annotate({
            description:
              'The interval between checks for changes in the source indices when the transform is running continuously. Also\ndetermines the retry interval in the event of transient failures while the transform is searching or indexing.\nThe minimum value is `1s` and the maximum is `1h`.',
          }),
          latest: Schema.optionalKey(
            TransformTypesLatestSchema.annotate({
              description:
                'The latest method transforms the data by finding the latest document for each unique key.',
            }),
          ),
          _meta: Schema.optionalKey(
            TypesMetadataSchema.annotate({ description: 'Defines optional transform metadata.' }),
          ),
          pivot: Schema.optionalKey(
            TransformTypesPivotSchema.annotate({
              description:
                'The pivot method transforms the data by aggregating and grouping it. These objects define the group by fields\nand the aggregation to reduce the data.',
            }),
          ),
          retention_policy: Schema.optionalKey(
            TransformTypesRetentionPolicyContainerSchema.annotate({
              description:
                'Defines a retention policy for the transform. Data that meets the defined criteria is deleted from the\ndestination index.',
            }),
          ),
          settings: Schema.optionalKey(
            TransformTypesSettingsSchema.annotate({
              description: 'Defines optional transform settings.',
            }),
          ),
          source: TransformTypesSourceSchema.annotate({
            description: 'The source of the data for the transform.',
          }),
          sync: Schema.optionalKey(
            TransformTypesSyncContainerSchema.annotate({
              description: 'Defines the properties transforms require to run continuously.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_transform/:transform_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ transform_id: TypesIdSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          force: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          delete_dest_index: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('30s'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/_transform/_node_stats', (c) => { throw new Error('Not implemented') })
  .get(
    '/_transform',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allow_no_match: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          from: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          size: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          exclude_generated: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_transform/:transform_id/_stats',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transform_id: Schema.Union([
            TypesNameSchema,
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(TypesNameSchema)),
            ),
          ]),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allow_no_match: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          basic: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          from: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          size: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('30s'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_transform/:transform_id/_preview',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ transform_id: TypesIdSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('30s'))),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dest: Schema.optionalKey(
            TransformTypesDestinationSchema.annotate({
              description: 'The destination for the transform.',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'Free text description of the transform.' }),
          ),
          frequency: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('1m')),
          ).annotate({
            description:
              'The interval between checks for changes in the source indices when the\ntransform is running continuously. Also determines the retry interval in\nthe event of transient failures while the transform is searching or\nindexing. The minimum value is 1s and the maximum is 1h.',
          }),
          pivot: Schema.optionalKey(
            TransformTypesPivotSchema.annotate({
              description:
                'The pivot method transforms the data by aggregating and grouping it.\nThese objects define the group by fields and the aggregation to reduce\nthe data.',
            }),
          ),
          source: Schema.optionalKey(
            TransformTypesSourceSchema.annotate({
              description: 'The source of the data for the transform.',
            }),
          ),
          settings: Schema.optionalKey(
            TransformTypesSettingsSchema.annotate({
              description: 'Defines optional transform settings.',
            }),
          ),
          sync: Schema.optionalKey(
            TransformTypesSyncContainerSchema.annotate({
              description: 'Defines the properties transforms require to run continuously.',
            }),
          ),
          retention_policy: Schema.optionalKey(
            TransformTypesRetentionPolicyContainerSchema.annotate({
              description:
                'Defines a retention policy for the transform. Data that meets the defined\ncriteria is deleted from the destination index.',
            }),
          ),
          latest: Schema.optionalKey(
            TransformTypesLatestSchema.annotate({
              description:
                'The latest method transforms the data by finding the latest document for\neach unique key.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_transform/:transform_id/_preview',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ transform_id: TypesIdSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('30s'))),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dest: Schema.optionalKey(
            TransformTypesDestinationSchema.annotate({
              description: 'The destination for the transform.',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'Free text description of the transform.' }),
          ),
          frequency: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('1m')),
          ).annotate({
            description:
              'The interval between checks for changes in the source indices when the\ntransform is running continuously. Also determines the retry interval in\nthe event of transient failures while the transform is searching or\nindexing. The minimum value is 1s and the maximum is 1h.',
          }),
          pivot: Schema.optionalKey(
            TransformTypesPivotSchema.annotate({
              description:
                'The pivot method transforms the data by aggregating and grouping it.\nThese objects define the group by fields and the aggregation to reduce\nthe data.',
            }),
          ),
          source: Schema.optionalKey(
            TransformTypesSourceSchema.annotate({
              description: 'The source of the data for the transform.',
            }),
          ),
          settings: Schema.optionalKey(
            TransformTypesSettingsSchema.annotate({
              description: 'Defines optional transform settings.',
            }),
          ),
          sync: Schema.optionalKey(
            TransformTypesSyncContainerSchema.annotate({
              description: 'Defines the properties transforms require to run continuously.',
            }),
          ),
          retention_policy: Schema.optionalKey(
            TransformTypesRetentionPolicyContainerSchema.annotate({
              description:
                'Defines a retention policy for the transform. Data that meets the defined\ncriteria is deleted from the destination index.',
            }),
          ),
          latest: Schema.optionalKey(
            TransformTypesLatestSchema.annotate({
              description:
                'The latest method transforms the data by finding the latest document for\neach unique key.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_transform/_preview',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('30s'))),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dest: Schema.optionalKey(
            TransformTypesDestinationSchema.annotate({
              description: 'The destination for the transform.',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'Free text description of the transform.' }),
          ),
          frequency: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('1m')),
          ).annotate({
            description:
              'The interval between checks for changes in the source indices when the\ntransform is running continuously. Also determines the retry interval in\nthe event of transient failures while the transform is searching or\nindexing. The minimum value is 1s and the maximum is 1h.',
          }),
          pivot: Schema.optionalKey(
            TransformTypesPivotSchema.annotate({
              description:
                'The pivot method transforms the data by aggregating and grouping it.\nThese objects define the group by fields and the aggregation to reduce\nthe data.',
            }),
          ),
          source: Schema.optionalKey(
            TransformTypesSourceSchema.annotate({
              description: 'The source of the data for the transform.',
            }),
          ),
          settings: Schema.optionalKey(
            TransformTypesSettingsSchema.annotate({
              description: 'Defines optional transform settings.',
            }),
          ),
          sync: Schema.optionalKey(
            TransformTypesSyncContainerSchema.annotate({
              description: 'Defines the properties transforms require to run continuously.',
            }),
          ),
          retention_policy: Schema.optionalKey(
            TransformTypesRetentionPolicyContainerSchema.annotate({
              description:
                'Defines a retention policy for the transform. Data that meets the defined\ncriteria is deleted from the destination index.',
            }),
          ),
          latest: Schema.optionalKey(
            TransformTypesLatestSchema.annotate({
              description:
                'The latest method transforms the data by finding the latest document for\neach unique key.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_transform/_preview',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('30s'))),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dest: Schema.optionalKey(
            TransformTypesDestinationSchema.annotate({
              description: 'The destination for the transform.',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'Free text description of the transform.' }),
          ),
          frequency: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('1m')),
          ).annotate({
            description:
              'The interval between checks for changes in the source indices when the\ntransform is running continuously. Also determines the retry interval in\nthe event of transient failures while the transform is searching or\nindexing. The minimum value is 1s and the maximum is 1h.',
          }),
          pivot: Schema.optionalKey(
            TransformTypesPivotSchema.annotate({
              description:
                'The pivot method transforms the data by aggregating and grouping it.\nThese objects define the group by fields and the aggregation to reduce\nthe data.',
            }),
          ),
          source: Schema.optionalKey(
            TransformTypesSourceSchema.annotate({
              description: 'The source of the data for the transform.',
            }),
          ),
          settings: Schema.optionalKey(
            TransformTypesSettingsSchema.annotate({
              description: 'Defines optional transform settings.',
            }),
          ),
          sync: Schema.optionalKey(
            TransformTypesSyncContainerSchema.annotate({
              description: 'Defines the properties transforms require to run continuously.',
            }),
          ),
          retention_policy: Schema.optionalKey(
            TransformTypesRetentionPolicyContainerSchema.annotate({
              description:
                'Defines a retention policy for the transform. Data that meets the defined\ncriteria is deleted from the destination index.',
            }),
          ),
          latest: Schema.optionalKey(
            TransformTypesLatestSchema.annotate({
              description:
                'The latest method transforms the data by finding the latest document for\neach unique key.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_transform/:transform_id/_reset',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ transform_id: TypesIdSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          force: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('30s'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_transform/:transform_id/_schedule_now',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ transform_id: TypesIdSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('30s'))),
          defer: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_transform/set_upgrade_mode',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          enabled: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('30s'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_transform/:transform_id/_start',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ transform_id: TypesIdSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('30s'))),
          from: Schema.optionalKey(Schema.String),
          initial_delay: Schema.optionalKey(TypesDurationSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_transform/:transform_id/_stop',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ transform_id: TypesNameSchema })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allow_no_match: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          force: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('30s'))),
          wait_for_checkpoint: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          wait_for_completion: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_transform/:transform_id/_update',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ transform_id: TypesIdSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          defer_validation: Schema.optionalKey(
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
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('30s'))),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dest: Schema.optionalKey(
            TransformTypesDestinationSchema.annotate({
              description: 'The destination for the transform.',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'Free text description of the transform.' }),
          ),
          frequency: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('1m')),
          ).annotate({
            description:
              'The interval between checks for changes in the source indices when the\ntransform is running continuously. Also determines the retry interval in\nthe event of transient failures while the transform is searching or\nindexing. The minimum value is 1s and the maximum is 1h.',
          }),
          _meta: Schema.optionalKey(
            TypesMetadataSchema.annotate({ description: 'Defines optional transform metadata.' }),
          ),
          source: Schema.optionalKey(
            TransformTypesSourceSchema.annotate({
              description: 'The source of the data for the transform.',
            }),
          ),
          settings: Schema.optionalKey(
            TransformTypesSettingsSchema.annotate({
              description: 'Defines optional transform settings.',
            }),
          ),
          sync: Schema.optionalKey(
            TransformTypesSyncContainerSchema.annotate({
              description: 'Defines the properties transforms require to run continuously.',
            }),
          ),
          retention_policy: Schema.optionalKey(
            Schema.Union([
              TransformTypesRetentionPolicyContainerSchema,
              Schema.NullOr(Schema.String),
            ]).annotate({
              description:
                'Defines a retention policy for the transform. Data that meets the defined\ncriteria is deleted from the destination index.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_transform/_upgrade',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dry_run: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('30s'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
