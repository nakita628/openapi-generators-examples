import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  TypesDurationSchema,
  TypesIndexNameSchema,
  TypesFieldSchema,
  TypesGrokPatternSchema,
  TextStructureTypesEcsCompatibilityTypeSchema,
  TextStructureTypesFormatTypeSchema,
  TextStructureFindStructureFindStructureFormatSchema,
} from '../components'

export const textStructureHandler = new Hono()
  .get(
    '/_text_structure/find_field_structure',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          column_names: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(Schema.String)),
              ),
            ]),
          ),
          delimiter: Schema.optionalKey(Schema.String),
          documents_to_sample: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1000))),
          ecs_compatibility: TextStructureTypesEcsCompatibilityTypeSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('disabled')),
          ),
          explain: Schema.String.check(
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
          field: TypesFieldSchema,
          format: Schema.optionalKey(TextStructureTypesFormatTypeSchema),
          grok_pattern: Schema.optionalKey(TypesGrokPatternSchema),
          index: TypesIndexNameSchema,
          quote: Schema.optionalKey(Schema.String),
          should_trim_fields: Schema.optionalKey(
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
          should_parse_recursively: Schema.String.check(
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
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('25s'))),
          timestamp_field: Schema.optionalKey(TypesFieldSchema),
          timestamp_format: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_text_structure/find_message_structure',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          column_names: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(Schema.String)),
              ),
            ]),
          ),
          delimiter: Schema.optionalKey(Schema.String),
          ecs_compatibility: TextStructureTypesEcsCompatibilityTypeSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('disabled')),
          ),
          explain: Schema.String.check(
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
          format: Schema.optionalKey(TextStructureTypesFormatTypeSchema),
          grok_pattern: Schema.optionalKey(TypesGrokPatternSchema),
          quote: Schema.optionalKey(Schema.String),
          should_trim_fields: Schema.optionalKey(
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
          should_parse_recursively: Schema.String.check(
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
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('25s'))),
          timestamp_field: Schema.optionalKey(TypesFieldSchema),
          timestamp_format: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          messages: Schema.Array(Schema.String).annotate({
            description: 'The list of messages you want to analyze.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_text_structure/find_message_structure',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          column_names: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(Schema.String)),
              ),
            ]),
          ),
          delimiter: Schema.optionalKey(Schema.String),
          ecs_compatibility: TextStructureTypesEcsCompatibilityTypeSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('disabled')),
          ),
          explain: Schema.String.check(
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
          format: Schema.optionalKey(TextStructureTypesFormatTypeSchema),
          grok_pattern: Schema.optionalKey(TypesGrokPatternSchema),
          quote: Schema.optionalKey(Schema.String),
          should_trim_fields: Schema.optionalKey(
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
          should_parse_recursively: Schema.String.check(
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
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('25s'))),
          timestamp_field: Schema.optionalKey(TypesFieldSchema),
          timestamp_format: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          messages: Schema.Array(Schema.String).annotate({
            description: 'The list of messages you want to analyze.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_text_structure/find_structure',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          charset: Schema.optionalKey(Schema.String),
          column_names: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(Schema.String)),
              ),
            ]),
          ),
          delimiter: Schema.optionalKey(Schema.String),
          ecs_compatibility: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('disabled')),
          ),
          explain: Schema.String.check(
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
          format: Schema.optionalKey(TextStructureFindStructureFindStructureFormatSchema),
          grok_pattern: Schema.optionalKey(TypesGrokPatternSchema),
          has_header_row: Schema.optionalKey(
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
          line_merge_size_limit: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10000))),
          lines_to_sample: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1000))),
          quote: Schema.optionalKey(Schema.String),
          should_trim_fields: Schema.optionalKey(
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
          should_parse_recursively: Schema.String.check(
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
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('25s'))),
          timestamp_field: Schema.optionalKey(TypesFieldSchema),
          timestamp_format: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({})))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_text_structure/test_grok_pattern',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ecs_compatibility: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('disabled')),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          grok_pattern: TypesGrokPatternSchema.annotate({
            description: 'The Grok pattern to run on the text.',
          }),
          text: Schema.Array(Schema.String).annotate({
            description: 'The lines of text to run the Grok pattern on.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_text_structure/test_grok_pattern',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ecs_compatibility: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('disabled')),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          grok_pattern: TypesGrokPatternSchema.annotate({
            description: 'The Grok pattern to run on the text.',
          }),
          text: Schema.Array(Schema.String).annotate({
            description: 'The lines of text to run the Grok pattern on.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
