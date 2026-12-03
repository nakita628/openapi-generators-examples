import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  TypesIdSchema,
  TypesDurationSchema,
  TypesIndexNameSchema,
  TypesFieldSchema,
  TypesNodeIdSchema,
  TypesNameSchema,
  TypesExpandWildcardSchema,
  CatTypesCatAliasesColumnSchema,
  TypesBytesSchema,
  TypesTimeUnitSchema,
  CatTypesCatAllocationColumnSchema,
  CatTypesCatCircuitBreakerColumnSchema,
  CatTypesCatComponentColumnSchema,
  CatTypesCatCountColumnSchema,
  CatTypesCatFieldDataColumnSchema,
  CatTypesCatHealthColumnSchema,
  TypesHealthStatusSchema,
  CatTypesCatIndicesColumnSchema,
  CatTypesCatMasterColumnSchema,
  CatTypesCatDfaColumnSchema,
  CatTypesCatDatafeedColumnSchema,
  CatTypesCatAnomalyDetectorColumnSchema,
  CatTypesCatTrainedModelsColumnSchema,
  CatTypesCatNodeattrsColumnSchema,
  CatTypesCatNodeColumnSchema,
  CatTypesCatPendingTasksColumnSchema,
  CatTypesCatPluginsColumnSchema,
  CatTypesCatRecoveryColumnSchema,
  CatTypesCatSegmentsColumnSchema,
  CatTypesCatShardColumnSchema,
  CatTypesCatSnapshotsColumnSchema,
  CatTypesCatTasksColumnSchema,
  CatTypesCatTemplatesColumnSchema,
  CatTypesCatThreadPoolColumnSchema,
  CatTypesCatTransformColumnSchema,
} from '../components'

export const catHandler = new Hono()
  .get(
    '/_cat/aliases',
    sValidator(
      'query',
      type({
        'h?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            CatTypesCatAliasesColumnSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(CatTypesCatAliasesColumnSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        's?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesNameSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesNameSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'expand_wildcards?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesExpandWildcardSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesExpandWildcardSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'master_timeout?': TypesDurationSchema,
        'format?': 'string',
        'help?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'v?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'bytes?': TypesBytesSchema,
        'time?': TypesTimeUnitSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/aliases/:name',
    sValidator(
      'param',
      type({
        name: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesNameSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesNameSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    sValidator(
      'query',
      type({
        'h?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            CatTypesCatAliasesColumnSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(CatTypesCatAliasesColumnSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        's?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesNameSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesNameSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'expand_wildcards?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesExpandWildcardSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesExpandWildcardSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'master_timeout?': TypesDurationSchema,
        'format?': 'string',
        'help?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'v?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'bytes?': TypesBytesSchema,
        'time?': TypesTimeUnitSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/allocation',
    sValidator(
      'query',
      type({
        'h?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            CatTypesCatAllocationColumnSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(CatTypesCatAllocationColumnSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        's?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesNameSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesNameSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'local?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'master_timeout?': TypesDurationSchema,
        'format?': 'string',
        'help?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'v?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'bytes?': TypesBytesSchema,
        'time?': TypesTimeUnitSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/allocation/:node_id',
    sValidator(
      'param',
      type({
        node_id: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesNodeIdSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesNodeIdSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    sValidator(
      'query',
      type({
        'h?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            CatTypesCatAllocationColumnSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(CatTypesCatAllocationColumnSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        's?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesNameSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesNameSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'local?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'master_timeout?': TypesDurationSchema,
        'format?': 'string',
        'help?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'v?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'bytes?': TypesBytesSchema,
        'time?': TypesTimeUnitSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/circuit_breaker',
    sValidator(
      'query',
      type({
        'h?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            CatTypesCatCircuitBreakerColumnSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(CatTypesCatCircuitBreakerColumnSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        's?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesNameSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesNameSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'local?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'master_timeout?': TypesDurationSchema,
        'format?': 'string',
        'help?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'v?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'bytes?': TypesBytesSchema,
        'time?': TypesTimeUnitSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/circuit_breaker/:circuit_breaker_patterns',
    sValidator(
      'param',
      type({
        circuit_breaker_patterns: type('unknown').pipe((data, ctx) => {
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
      }),
    ),
    sValidator(
      'query',
      type({
        'h?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            CatTypesCatCircuitBreakerColumnSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(CatTypesCatCircuitBreakerColumnSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        's?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesNameSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesNameSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'local?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'master_timeout?': TypesDurationSchema,
        'format?': 'string',
        'help?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'v?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'bytes?': TypesBytesSchema,
        'time?': TypesTimeUnitSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/component_templates',
    sValidator(
      'query',
      type({
        'h?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            CatTypesCatComponentColumnSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(CatTypesCatComponentColumnSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        's?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesNameSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesNameSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'local?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'master_timeout?': TypesDurationSchema,
        'format?': 'string',
        'help?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'v?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'bytes?': TypesBytesSchema,
        'time?': TypesTimeUnitSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/component_templates/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator(
      'query',
      type({
        'h?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            CatTypesCatComponentColumnSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(CatTypesCatComponentColumnSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        's?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesNameSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesNameSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'local?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'master_timeout?': TypesDurationSchema,
        'format?': 'string',
        'help?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'v?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'bytes?': TypesBytesSchema,
        'time?': TypesTimeUnitSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/count',
    sValidator(
      'query',
      type({
        'h?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            CatTypesCatCountColumnSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(CatTypesCatCountColumnSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        's?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesNameSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesNameSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'format?': 'string',
        'help?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'v?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'bytes?': TypesBytesSchema,
        'time?': TypesTimeUnitSchema,
      }),
    ),
    sValidator('json', type({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_cat/count',
    sValidator(
      'query',
      type({
        'h?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            CatTypesCatCountColumnSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(CatTypesCatCountColumnSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        's?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesNameSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesNameSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'format?': 'string',
        'help?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'v?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'bytes?': TypesBytesSchema,
        'time?': TypesTimeUnitSchema,
      }),
    ),
    sValidator('json', type({})),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/count/:index',
    sValidator(
      'param',
      type({
        index: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesIndexNameSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesIndexNameSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    sValidator(
      'query',
      type({
        'h?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            CatTypesCatCountColumnSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(CatTypesCatCountColumnSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        's?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesNameSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesNameSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'format?': 'string',
        'help?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'v?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'bytes?': TypesBytesSchema,
        'time?': TypesTimeUnitSchema,
      }),
    ),
    sValidator('json', type({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_cat/count/:index',
    sValidator(
      'param',
      type({
        index: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesIndexNameSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesIndexNameSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    sValidator(
      'query',
      type({
        'h?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            CatTypesCatCountColumnSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(CatTypesCatCountColumnSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        's?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesNameSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesNameSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'format?': 'string',
        'help?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'v?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'bytes?': TypesBytesSchema,
        'time?': TypesTimeUnitSchema,
      }),
    ),
    sValidator('json', type({})),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/fielddata',
    sValidator(
      'query',
      type({
        'fields?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesFieldSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesFieldSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'h?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            CatTypesCatFieldDataColumnSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(CatTypesCatFieldDataColumnSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        's?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesNameSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesNameSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'format?': 'string',
        'help?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'v?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'bytes?': TypesBytesSchema,
        'time?': TypesTimeUnitSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/fielddata/:fields',
    sValidator(
      'param',
      type({
        fields: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesFieldSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesFieldSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    sValidator(
      'query',
      type({
        'fields?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesFieldSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesFieldSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'h?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            CatTypesCatFieldDataColumnSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(CatTypesCatFieldDataColumnSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        's?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesNameSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesNameSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'format?': 'string',
        'help?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'v?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'bytes?': TypesBytesSchema,
        'time?': TypesTimeUnitSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/health',
    sValidator(
      'query',
      type({
        'ts?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'h?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            CatTypesCatHealthColumnSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(CatTypesCatHealthColumnSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        's?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesNameSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesNameSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'format?': 'string',
        'help?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'v?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'bytes?': TypesBytesSchema,
        'time?': TypesTimeUnitSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/_cat', (c) => { throw new Error('Not implemented') })
  .get(
    '/_cat/indices',
    sValidator(
      'query',
      type({
        'expand_wildcards?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesExpandWildcardSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesExpandWildcardSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'health?': TypesHealthStatusSchema,
        'include_unloaded_segments?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'pri?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'master_timeout?': TypesDurationSchema,
        'h?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            CatTypesCatIndicesColumnSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(CatTypesCatIndicesColumnSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        's?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesNameSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesNameSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'format?': 'string',
        'help?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'v?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'bytes?': TypesBytesSchema,
        'time?': TypesTimeUnitSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/indices/:index',
    sValidator(
      'param',
      type({
        index: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesIndexNameSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesIndexNameSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    sValidator(
      'query',
      type({
        'expand_wildcards?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesExpandWildcardSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesExpandWildcardSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'health?': TypesHealthStatusSchema,
        'include_unloaded_segments?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'pri?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'master_timeout?': TypesDurationSchema,
        'h?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            CatTypesCatIndicesColumnSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(CatTypesCatIndicesColumnSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        's?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesNameSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesNameSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'format?': 'string',
        'help?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'v?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'bytes?': TypesBytesSchema,
        'time?': TypesTimeUnitSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/master',
    sValidator(
      'query',
      type({
        'h?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            CatTypesCatMasterColumnSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(CatTypesCatMasterColumnSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        's?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesNameSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesNameSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'local?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'master_timeout?': TypesDurationSchema,
        'format?': 'string',
        'help?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'v?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'bytes?': TypesBytesSchema,
        'time?': TypesTimeUnitSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/ml/data_frame/analytics',
    sValidator(
      'query',
      type({
        'allow_no_match?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'h?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            CatTypesCatDfaColumnSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(CatTypesCatDfaColumnSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        's?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            CatTypesCatDfaColumnSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(CatTypesCatDfaColumnSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'format?': 'string',
        'help?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'v?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'bytes?': TypesBytesSchema,
        'time?': TypesTimeUnitSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/ml/data_frame/analytics/:id',
    sValidator('param', type({ id: TypesIdSchema })),
    sValidator(
      'query',
      type({
        'allow_no_match?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'h?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            CatTypesCatDfaColumnSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(CatTypesCatDfaColumnSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        's?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            CatTypesCatDfaColumnSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(CatTypesCatDfaColumnSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'format?': 'string',
        'help?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'v?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'bytes?': TypesBytesSchema,
        'time?': TypesTimeUnitSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/ml/datafeeds',
    sValidator(
      'query',
      type({
        'allow_no_match?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'h?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            CatTypesCatDatafeedColumnSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(CatTypesCatDatafeedColumnSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        's?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            CatTypesCatDatafeedColumnSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(CatTypesCatDatafeedColumnSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'format?': 'string',
        'help?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'v?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'bytes?': TypesBytesSchema,
        'time?': TypesTimeUnitSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/ml/datafeeds/:datafeed_id',
    sValidator('param', type({ datafeed_id: TypesIdSchema })),
    sValidator(
      'query',
      type({
        'allow_no_match?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'h?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            CatTypesCatDatafeedColumnSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(CatTypesCatDatafeedColumnSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        's?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            CatTypesCatDatafeedColumnSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(CatTypesCatDatafeedColumnSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'format?': 'string',
        'help?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'v?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'bytes?': TypesBytesSchema,
        'time?': TypesTimeUnitSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/ml/anomaly_detectors',
    sValidator(
      'query',
      type({
        'allow_no_match?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'h?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            CatTypesCatAnomalyDetectorColumnSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(CatTypesCatAnomalyDetectorColumnSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        's?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            CatTypesCatAnomalyDetectorColumnSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(CatTypesCatAnomalyDetectorColumnSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'format?': 'string',
        'help?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'v?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'bytes?': TypesBytesSchema,
        'time?': TypesTimeUnitSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/ml/anomaly_detectors/:job_id',
    sValidator('param', type({ job_id: TypesIdSchema })),
    sValidator(
      'query',
      type({
        'allow_no_match?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'h?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            CatTypesCatAnomalyDetectorColumnSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(CatTypesCatAnomalyDetectorColumnSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        's?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            CatTypesCatAnomalyDetectorColumnSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(CatTypesCatAnomalyDetectorColumnSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'format?': 'string',
        'help?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'v?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'bytes?': TypesBytesSchema,
        'time?': TypesTimeUnitSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/ml/trained_models',
    sValidator(
      'query',
      type({
        'allow_no_match?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'h?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            CatTypesCatTrainedModelsColumnSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(CatTypesCatTrainedModelsColumnSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        's?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            CatTypesCatTrainedModelsColumnSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(CatTypesCatTrainedModelsColumnSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'from?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'format?': 'string',
        'help?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'v?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'bytes?': TypesBytesSchema,
        'time?': TypesTimeUnitSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/ml/trained_models/:model_id',
    sValidator('param', type({ model_id: TypesIdSchema })),
    sValidator(
      'query',
      type({
        'allow_no_match?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'h?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            CatTypesCatTrainedModelsColumnSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(CatTypesCatTrainedModelsColumnSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        's?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            CatTypesCatTrainedModelsColumnSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(CatTypesCatTrainedModelsColumnSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'from?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'format?': 'string',
        'help?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'v?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'bytes?': TypesBytesSchema,
        'time?': TypesTimeUnitSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/nodeattrs',
    sValidator(
      'query',
      type({
        'h?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            CatTypesCatNodeattrsColumnSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(CatTypesCatNodeattrsColumnSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        's?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesNameSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesNameSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'local?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'master_timeout?': TypesDurationSchema,
        'format?': 'string',
        'help?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'v?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'bytes?': TypesBytesSchema,
        'time?': TypesTimeUnitSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/nodes',
    sValidator(
      'query',
      type({
        'full_id?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_unloaded_segments?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'h?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            CatTypesCatNodeColumnSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(CatTypesCatNodeColumnSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        's?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesNameSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesNameSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'master_timeout?': TypesDurationSchema,
        'format?': 'string',
        'help?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'v?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'bytes?': TypesBytesSchema,
        'time?': TypesTimeUnitSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/pending_tasks',
    sValidator(
      'query',
      type({
        'h?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            CatTypesCatPendingTasksColumnSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(CatTypesCatPendingTasksColumnSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        's?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesNameSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesNameSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'local?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'master_timeout?': TypesDurationSchema,
        'format?': 'string',
        'help?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'v?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'bytes?': TypesBytesSchema,
        'time?': TypesTimeUnitSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/plugins',
    sValidator(
      'query',
      type({
        'h?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            CatTypesCatPluginsColumnSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(CatTypesCatPluginsColumnSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        's?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesNameSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesNameSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'include_bootstrap?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'local?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'master_timeout?': TypesDurationSchema,
        'format?': 'string',
        'help?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'v?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'bytes?': TypesBytesSchema,
        'time?': TypesTimeUnitSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/recovery',
    sValidator(
      'query',
      type({
        'active_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'detailed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'index?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesIndexNameSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesIndexNameSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'h?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            CatTypesCatRecoveryColumnSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(CatTypesCatRecoveryColumnSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        's?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesNameSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesNameSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'format?': 'string',
        'help?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'v?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'bytes?': TypesBytesSchema,
        'time?': TypesTimeUnitSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/recovery/:index',
    sValidator(
      'param',
      type({
        index: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesIndexNameSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesIndexNameSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    sValidator(
      'query',
      type({
        'active_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'detailed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'index?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesIndexNameSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesIndexNameSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'h?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            CatTypesCatRecoveryColumnSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(CatTypesCatRecoveryColumnSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        's?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesNameSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesNameSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'format?': 'string',
        'help?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'v?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'bytes?': TypesBytesSchema,
        'time?': TypesTimeUnitSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/repositories',
    sValidator(
      'query',
      type({
        'h?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesNameSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesNameSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        's?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesNameSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesNameSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'local?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'master_timeout?': TypesDurationSchema,
        'format?': 'string',
        'help?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'v?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'bytes?': TypesBytesSchema,
        'time?': TypesTimeUnitSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/segments',
    sValidator(
      'query',
      type({
        'h?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            CatTypesCatSegmentsColumnSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(CatTypesCatSegmentsColumnSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        's?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesNameSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesNameSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'local?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'master_timeout?': TypesDurationSchema,
        'expand_wildcards?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesExpandWildcardSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesExpandWildcardSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'allow_no_indices?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'ignore_throttled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'ignore_unavailable?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'allow_closed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'format?': 'string',
        'help?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'v?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'bytes?': TypesBytesSchema,
        'time?': TypesTimeUnitSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/segments/:index',
    sValidator(
      'param',
      type({
        index: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesIndexNameSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesIndexNameSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    sValidator(
      'query',
      type({
        'h?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            CatTypesCatSegmentsColumnSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(CatTypesCatSegmentsColumnSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        's?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesNameSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesNameSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'local?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'master_timeout?': TypesDurationSchema,
        'expand_wildcards?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesExpandWildcardSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesExpandWildcardSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'allow_no_indices?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'ignore_throttled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'ignore_unavailable?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'allow_closed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'format?': 'string',
        'help?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'v?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'bytes?': TypesBytesSchema,
        'time?': TypesTimeUnitSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/shards',
    sValidator(
      'query',
      type({
        'h?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            CatTypesCatShardColumnSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(CatTypesCatShardColumnSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        's?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesNameSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesNameSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'master_timeout?': TypesDurationSchema,
        'format?': 'string',
        'help?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'v?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'bytes?': TypesBytesSchema,
        'time?': TypesTimeUnitSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/shards/:index',
    sValidator(
      'param',
      type({
        index: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesIndexNameSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesIndexNameSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    sValidator(
      'query',
      type({
        'h?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            CatTypesCatShardColumnSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(CatTypesCatShardColumnSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        's?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesNameSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesNameSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'master_timeout?': TypesDurationSchema,
        'format?': 'string',
        'help?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'v?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'bytes?': TypesBytesSchema,
        'time?': TypesTimeUnitSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/snapshots',
    sValidator(
      'query',
      type({
        'ignore_unavailable?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'h?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            CatTypesCatSnapshotsColumnSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(CatTypesCatSnapshotsColumnSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        's?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesNameSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesNameSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'master_timeout?': TypesDurationSchema,
        'format?': 'string',
        'help?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'v?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'bytes?': TypesBytesSchema,
        'time?': TypesTimeUnitSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/snapshots/:repository',
    sValidator(
      'param',
      type({
        repository: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesNameSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesNameSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    sValidator(
      'query',
      type({
        'ignore_unavailable?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'h?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            CatTypesCatSnapshotsColumnSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(CatTypesCatSnapshotsColumnSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        's?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesNameSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesNameSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'master_timeout?': TypesDurationSchema,
        'format?': 'string',
        'help?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'v?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'bytes?': TypesBytesSchema,
        'time?': TypesTimeUnitSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/tasks',
    sValidator(
      'query',
      type({
        'actions?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'detailed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'nodes?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'parent_task_id?': 'string',
        'h?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            CatTypesCatTasksColumnSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(CatTypesCatTasksColumnSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        's?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesNameSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesNameSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'timeout?': TypesDurationSchema,
        'wait_for_completion?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'format?': 'string',
        'help?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'v?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'bytes?': TypesBytesSchema,
        'time?': TypesTimeUnitSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/templates',
    sValidator(
      'query',
      type({
        'h?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            CatTypesCatTemplatesColumnSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(CatTypesCatTemplatesColumnSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        's?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesNameSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesNameSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'local?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'master_timeout?': TypesDurationSchema,
        'format?': 'string',
        'help?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'v?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'bytes?': TypesBytesSchema,
        'time?': TypesTimeUnitSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/templates/:name',
    sValidator('param', type({ name: TypesNameSchema })),
    sValidator(
      'query',
      type({
        'h?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            CatTypesCatTemplatesColumnSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(CatTypesCatTemplatesColumnSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        's?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesNameSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesNameSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'local?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'master_timeout?': TypesDurationSchema,
        'format?': 'string',
        'help?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'v?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'bytes?': TypesBytesSchema,
        'time?': TypesTimeUnitSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/thread_pool',
    sValidator(
      'query',
      type({
        'h?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            CatTypesCatThreadPoolColumnSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(CatTypesCatThreadPoolColumnSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        's?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesNameSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesNameSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'local?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'master_timeout?': TypesDurationSchema,
        'format?': 'string',
        'help?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'v?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'bytes?': TypesBytesSchema,
        'time?': TypesTimeUnitSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/thread_pool/:thread_pool_patterns',
    sValidator(
      'param',
      type({
        thread_pool_patterns: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesNameSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesNameSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    sValidator(
      'query',
      type({
        'h?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            CatTypesCatThreadPoolColumnSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(CatTypesCatThreadPoolColumnSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        's?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesNameSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesNameSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'local?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'master_timeout?': TypesDurationSchema,
        'format?': 'string',
        'help?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'v?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'bytes?': TypesBytesSchema,
        'time?': TypesTimeUnitSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/transforms',
    sValidator(
      'query',
      type({
        'allow_no_match?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'from?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'h?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            CatTypesCatTransformColumnSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(CatTypesCatTransformColumnSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        's?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            CatTypesCatTransformColumnSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(CatTypesCatTransformColumnSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'format?': 'string',
        'help?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'v?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'bytes?': TypesBytesSchema,
        'time?': TypesTimeUnitSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/transforms/:transform_id',
    sValidator('param', type({ transform_id: TypesIdSchema })),
    sValidator(
      'query',
      type({
        'allow_no_match?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'from?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'h?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            CatTypesCatTransformColumnSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(CatTypesCatTransformColumnSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        's?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            CatTypesCatTransformColumnSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(CatTypesCatTransformColumnSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'format?': 'string',
        'help?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'v?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'bytes?': TypesBytesSchema,
        'time?': TypesTimeUnitSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
