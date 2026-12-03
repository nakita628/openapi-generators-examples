import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
      type({
        'column_names?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'delimiter?': 'string',
        'documents_to_sample?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'ecs_compatibility?': TextStructureTypesEcsCompatibilityTypeSchema,
        'explain?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        field: TypesFieldSchema,
        'format?': TextStructureTypesFormatTypeSchema,
        'grok_pattern?': TypesGrokPatternSchema,
        index: TypesIndexNameSchema,
        'quote?': 'string',
        'should_trim_fields?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'should_parse_recursively?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'timeout?': TypesDurationSchema,
        'timestamp_field?': TypesFieldSchema,
        'timestamp_format?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_text_structure/find_message_structure',
    sValidator(
      'query',
      type({
        'column_names?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'delimiter?': 'string',
        'ecs_compatibility?': TextStructureTypesEcsCompatibilityTypeSchema,
        'explain?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'format?': TextStructureTypesFormatTypeSchema,
        'grok_pattern?': TypesGrokPatternSchema,
        'quote?': 'string',
        'should_trim_fields?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'should_parse_recursively?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'timeout?': TypesDurationSchema,
        'timestamp_field?': TypesFieldSchema,
        'timestamp_format?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({ messages: type('string[]').describe('The list of messages you want to analyze.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_text_structure/find_message_structure',
    sValidator(
      'query',
      type({
        'column_names?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'delimiter?': 'string',
        'ecs_compatibility?': TextStructureTypesEcsCompatibilityTypeSchema,
        'explain?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'format?': TextStructureTypesFormatTypeSchema,
        'grok_pattern?': TypesGrokPatternSchema,
        'quote?': 'string',
        'should_trim_fields?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'should_parse_recursively?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'timeout?': TypesDurationSchema,
        'timestamp_field?': TypesFieldSchema,
        'timestamp_format?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({ messages: type('string[]').describe('The list of messages you want to analyze.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_text_structure/find_structure',
    sValidator(
      'query',
      type({
        'charset?': 'string',
        'column_names?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'delimiter?': 'string',
        'ecs_compatibility?': 'string',
        'explain?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'format?': TextStructureFindStructureFindStructureFormatSchema,
        'grok_pattern?': TypesGrokPatternSchema,
        'has_header_row?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'line_merge_size_limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'lines_to_sample?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'quote?': 'string',
        'should_trim_fields?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'should_parse_recursively?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'timeout?': TypesDurationSchema,
        'timestamp_field?': TypesFieldSchema,
        'timestamp_format?': 'string',
      }),
    ),
    sValidator('json', type(type({})).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_text_structure/test_grok_pattern',
    sValidator('query', type({ 'ecs_compatibility?': 'string' })),
    sValidator(
      'json',
      type({
        grok_pattern: TypesGrokPatternSchema.describe('The Grok pattern to run on the text.'),
        text: type('string[]').describe('The lines of text to run the Grok pattern on.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_text_structure/test_grok_pattern',
    sValidator('query', type({ 'ecs_compatibility?': 'string' })),
    sValidator(
      'json',
      type({
        grok_pattern: TypesGrokPatternSchema.describe('The Grok pattern to run on the text.'),
        text: type('string[]').describe('The lines of text to run the Grok pattern on.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
