import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator(
      'query',
      Type.Object({
        column_names: Type.Optional(Type.Union([Type.String(), Type.Array(Type.String())])),
        delimiter: Type.Optional(Type.String()),
        documents_to_sample: Type.Optional(
          Type.Intersect(
            [
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ],
            { default: 1000 },
          ),
        ),
        ecs_compatibility: Type.Optional(
          Type.Intersect([TextStructureTypesEcsCompatibilityTypeSchema], { default: 'disabled' }),
        ),
        explain: Type.Optional(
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
        field: TypesFieldSchema,
        format: Type.Optional(TextStructureTypesFormatTypeSchema),
        grok_pattern: Type.Optional(TypesGrokPatternSchema),
        index: TypesIndexNameSchema,
        quote: Type.Optional(Type.String()),
        should_trim_fields: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        should_parse_recursively: Type.Optional(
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
        timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '25s' })),
        timestamp_field: Type.Optional(TypesFieldSchema),
        timestamp_format: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_text_structure/find_message_structure',
    tbValidator(
      'query',
      Type.Object({
        column_names: Type.Optional(Type.Union([Type.String(), Type.Array(Type.String())])),
        delimiter: Type.Optional(Type.String()),
        ecs_compatibility: Type.Optional(
          Type.Intersect([TextStructureTypesEcsCompatibilityTypeSchema], { default: 'disabled' }),
        ),
        explain: Type.Optional(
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
        format: Type.Optional(TextStructureTypesFormatTypeSchema),
        grok_pattern: Type.Optional(TypesGrokPatternSchema),
        quote: Type.Optional(Type.String()),
        should_trim_fields: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        should_parse_recursively: Type.Optional(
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
        timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '25s' })),
        timestamp_field: Type.Optional(TypesFieldSchema),
        timestamp_format: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        messages: Type.Array(Type.String(), {
          description: 'The list of messages you want to analyze.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_text_structure/find_message_structure',
    tbValidator(
      'query',
      Type.Object({
        column_names: Type.Optional(Type.Union([Type.String(), Type.Array(Type.String())])),
        delimiter: Type.Optional(Type.String()),
        ecs_compatibility: Type.Optional(
          Type.Intersect([TextStructureTypesEcsCompatibilityTypeSchema], { default: 'disabled' }),
        ),
        explain: Type.Optional(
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
        format: Type.Optional(TextStructureTypesFormatTypeSchema),
        grok_pattern: Type.Optional(TypesGrokPatternSchema),
        quote: Type.Optional(Type.String()),
        should_trim_fields: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        should_parse_recursively: Type.Optional(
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
        timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '25s' })),
        timestamp_field: Type.Optional(TypesFieldSchema),
        timestamp_format: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        messages: Type.Array(Type.String(), {
          description: 'The list of messages you want to analyze.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_text_structure/find_structure',
    tbValidator(
      'query',
      Type.Object({
        charset: Type.Optional(Type.String()),
        column_names: Type.Optional(Type.Union([Type.String(), Type.Array(Type.String())])),
        delimiter: Type.Optional(Type.String()),
        ecs_compatibility: Type.Optional(Type.String({ default: 'disabled' })),
        explain: Type.Optional(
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
        format: Type.Optional(TextStructureFindStructureFindStructureFormatSchema),
        grok_pattern: Type.Optional(TypesGrokPatternSchema),
        has_header_row: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        line_merge_size_limit: Type.Optional(
          Type.Intersect(
            [
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ],
            { default: 10000 },
          ),
        ),
        lines_to_sample: Type.Optional(
          Type.Intersect(
            [
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ],
            { default: 1000 },
          ),
        ),
        quote: Type.Optional(Type.String()),
        should_trim_fields: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        should_parse_recursively: Type.Optional(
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
        timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '25s' })),
        timestamp_field: Type.Optional(TypesFieldSchema),
        timestamp_format: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', Type.Array(Type.Object({}))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_text_structure/test_grok_pattern',
    tbValidator(
      'query',
      Type.Object({ ecs_compatibility: Type.Optional(Type.String({ default: 'disabled' })) }),
    ),
    tbValidator(
      'json',
      Type.Object({
        grok_pattern: TypesGrokPatternSchema,
        text: Type.Array(Type.String(), {
          description: 'The lines of text to run the Grok pattern on.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_text_structure/test_grok_pattern',
    tbValidator(
      'query',
      Type.Object({ ecs_compatibility: Type.Optional(Type.String({ default: 'disabled' })) }),
    ),
    tbValidator(
      'json',
      Type.Object({
        grok_pattern: TypesGrokPatternSchema,
        text: Type.Array(Type.String(), {
          description: 'The lines of text to run the Grok pattern on.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
