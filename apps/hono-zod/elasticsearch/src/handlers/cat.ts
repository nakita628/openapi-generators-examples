import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  TypesIdSchema,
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
      z.object({
        h: z
          .union([
            CatTypesCatAliasesColumnSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CatTypesCatAliasesColumnSchema),
            ),
          ])
          .exactOptional(),
        s: z
          .union([
            TypesNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesNameSchema),
            ),
          ])
          .exactOptional(),
        expand_wildcards: z
          .union([
            TypesExpandWildcardSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesExpandWildcardSchema),
            ),
          ])
          .default('all')
          .exactOptional(),
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.stringbool().default(false).exactOptional(),
        v: z.stringbool().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/aliases/:name',
    sValidator(
      'param',
      z.object({
        name: z.union([
          TypesNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      z.object({
        h: z
          .union([
            CatTypesCatAliasesColumnSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CatTypesCatAliasesColumnSchema),
            ),
          ])
          .exactOptional(),
        s: z
          .union([
            TypesNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesNameSchema),
            ),
          ])
          .exactOptional(),
        expand_wildcards: z
          .union([
            TypesExpandWildcardSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesExpandWildcardSchema),
            ),
          ])
          .default('all')
          .exactOptional(),
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.stringbool().default(false).exactOptional(),
        v: z.stringbool().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/allocation',
    sValidator(
      'query',
      z.object({
        h: z
          .union([
            CatTypesCatAllocationColumnSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CatTypesCatAllocationColumnSchema),
            ),
          ])
          .exactOptional(),
        s: z
          .union([
            TypesNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesNameSchema),
            ),
          ])
          .exactOptional(),
        local: z.stringbool().default(false).exactOptional(),
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.stringbool().default(false).exactOptional(),
        v: z.stringbool().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/allocation/:node_id',
    sValidator(
      'param',
      z.object({
        node_id: z.union([
          TypesNodeIdSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesNodeIdSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      z.object({
        h: z
          .union([
            CatTypesCatAllocationColumnSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CatTypesCatAllocationColumnSchema),
            ),
          ])
          .exactOptional(),
        s: z
          .union([
            TypesNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesNameSchema),
            ),
          ])
          .exactOptional(),
        local: z.stringbool().default(false).exactOptional(),
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.stringbool().default(false).exactOptional(),
        v: z.stringbool().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/circuit_breaker',
    sValidator(
      'query',
      z.object({
        h: z
          .union([
            CatTypesCatCircuitBreakerColumnSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CatTypesCatCircuitBreakerColumnSchema),
            ),
          ])
          .exactOptional(),
        s: z
          .union([
            TypesNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesNameSchema),
            ),
          ])
          .exactOptional(),
        local: z.stringbool().default(false).exactOptional(),
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.stringbool().default(false).exactOptional(),
        v: z.stringbool().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/circuit_breaker/:circuit_breaker_patterns',
    sValidator(
      'param',
      z.object({
        circuit_breaker_patterns: z.union([
          z.string(),
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      z.object({
        h: z
          .union([
            CatTypesCatCircuitBreakerColumnSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CatTypesCatCircuitBreakerColumnSchema),
            ),
          ])
          .exactOptional(),
        s: z
          .union([
            TypesNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesNameSchema),
            ),
          ])
          .exactOptional(),
        local: z.stringbool().default(false).exactOptional(),
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.stringbool().default(false).exactOptional(),
        v: z.stringbool().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/component_templates',
    sValidator(
      'query',
      z.object({
        h: z
          .union([
            CatTypesCatComponentColumnSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CatTypesCatComponentColumnSchema),
            ),
          ])
          .exactOptional(),
        s: z
          .union([
            TypesNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesNameSchema),
            ),
          ])
          .exactOptional(),
        local: z.stringbool().default(false).exactOptional(),
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.stringbool().default(false).exactOptional(),
        v: z.stringbool().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/component_templates/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'query',
      z.object({
        h: z
          .union([
            CatTypesCatComponentColumnSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CatTypesCatComponentColumnSchema),
            ),
          ])
          .exactOptional(),
        s: z
          .union([
            TypesNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesNameSchema),
            ),
          ])
          .exactOptional(),
        local: z.stringbool().default(false).exactOptional(),
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.stringbool().default(false).exactOptional(),
        v: z.stringbool().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/count',
    sValidator(
      'query',
      z.object({
        h: z
          .union([
            CatTypesCatCountColumnSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CatTypesCatCountColumnSchema),
            ),
          ])
          .exactOptional(),
        s: z
          .union([
            TypesNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesNameSchema),
            ),
          ])
          .exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.stringbool().default(false).exactOptional(),
        v: z.stringbool().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    ),
    sValidator('json', z.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_cat/count',
    sValidator(
      'query',
      z.object({
        h: z
          .union([
            CatTypesCatCountColumnSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CatTypesCatCountColumnSchema),
            ),
          ])
          .exactOptional(),
        s: z
          .union([
            TypesNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesNameSchema),
            ),
          ])
          .exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.stringbool().default(false).exactOptional(),
        v: z.stringbool().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    ),
    sValidator('json', z.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/count/:index',
    sValidator(
      'param',
      z.object({
        index: z.union([
          TypesIndexNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      z.object({
        h: z
          .union([
            CatTypesCatCountColumnSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CatTypesCatCountColumnSchema),
            ),
          ])
          .exactOptional(),
        s: z
          .union([
            TypesNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesNameSchema),
            ),
          ])
          .exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.stringbool().default(false).exactOptional(),
        v: z.stringbool().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    ),
    sValidator('json', z.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_cat/count/:index',
    sValidator(
      'param',
      z.object({
        index: z.union([
          TypesIndexNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      z.object({
        h: z
          .union([
            CatTypesCatCountColumnSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CatTypesCatCountColumnSchema),
            ),
          ])
          .exactOptional(),
        s: z
          .union([
            TypesNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesNameSchema),
            ),
          ])
          .exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.stringbool().default(false).exactOptional(),
        v: z.stringbool().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    ),
    sValidator('json', z.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/fielddata',
    sValidator(
      'query',
      z.object({
        fields: z
          .union([
            TypesFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesFieldSchema),
            ),
          ])
          .exactOptional(),
        h: z
          .union([
            CatTypesCatFieldDataColumnSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CatTypesCatFieldDataColumnSchema),
            ),
          ])
          .exactOptional(),
        s: z
          .union([
            TypesNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesNameSchema),
            ),
          ])
          .exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.stringbool().default(false).exactOptional(),
        v: z.stringbool().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/fielddata/:fields',
    sValidator(
      'param',
      z.object({
        fields: z.union([
          TypesFieldSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesFieldSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      z.object({
        fields: z
          .union([
            TypesFieldSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesFieldSchema),
            ),
          ])
          .exactOptional(),
        h: z
          .union([
            CatTypesCatFieldDataColumnSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CatTypesCatFieldDataColumnSchema),
            ),
          ])
          .exactOptional(),
        s: z
          .union([
            TypesNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesNameSchema),
            ),
          ])
          .exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.stringbool().default(false).exactOptional(),
        v: z.stringbool().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/health',
    sValidator(
      'query',
      z.object({
        ts: z.stringbool().default(true).exactOptional(),
        h: z
          .union([
            CatTypesCatHealthColumnSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CatTypesCatHealthColumnSchema),
            ),
          ])
          .exactOptional(),
        s: z
          .union([
            TypesNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesNameSchema),
            ),
          ])
          .exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.stringbool().default(false).exactOptional(),
        v: z.stringbool().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/_cat', (c) => { throw new Error('Not implemented') })
  .get(
    '/_cat/indices',
    sValidator(
      'query',
      z.object({
        expand_wildcards: z
          .union([
            TypesExpandWildcardSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesExpandWildcardSchema),
            ),
          ])
          .default('open,closed')
          .exactOptional(),
        health: TypesHealthStatusSchema.exactOptional(),
        include_unloaded_segments: z.stringbool().default(false).exactOptional(),
        pri: z.stringbool().default(false).exactOptional(),
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        h: z
          .union([
            CatTypesCatIndicesColumnSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CatTypesCatIndicesColumnSchema),
            ),
          ])
          .exactOptional(),
        s: z
          .union([
            TypesNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesNameSchema),
            ),
          ])
          .exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.stringbool().default(false).exactOptional(),
        v: z.stringbool().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/indices/:index',
    sValidator(
      'param',
      z.object({
        index: z.union([
          TypesIndexNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      z.object({
        expand_wildcards: z
          .union([
            TypesExpandWildcardSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesExpandWildcardSchema),
            ),
          ])
          .default('open,closed')
          .exactOptional(),
        health: TypesHealthStatusSchema.exactOptional(),
        include_unloaded_segments: z.stringbool().default(false).exactOptional(),
        pri: z.stringbool().default(false).exactOptional(),
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        h: z
          .union([
            CatTypesCatIndicesColumnSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CatTypesCatIndicesColumnSchema),
            ),
          ])
          .exactOptional(),
        s: z
          .union([
            TypesNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesNameSchema),
            ),
          ])
          .exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.stringbool().default(false).exactOptional(),
        v: z.stringbool().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/master',
    sValidator(
      'query',
      z.object({
        h: z
          .union([
            CatTypesCatMasterColumnSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CatTypesCatMasterColumnSchema),
            ),
          ])
          .exactOptional(),
        s: z
          .union([
            TypesNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesNameSchema),
            ),
          ])
          .exactOptional(),
        local: z.stringbool().default(false).exactOptional(),
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.stringbool().default(false).exactOptional(),
        v: z.stringbool().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/ml/data_frame/analytics',
    sValidator(
      'query',
      z.object({
        allow_no_match: z.stringbool().default(false).exactOptional(),
        h: z
          .union([
            CatTypesCatDfaColumnSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CatTypesCatDfaColumnSchema),
            ),
          ])
          .default('create_time,id,state,type')
          .exactOptional(),
        s: z
          .union([
            CatTypesCatDfaColumnSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CatTypesCatDfaColumnSchema),
            ),
          ])
          .exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.stringbool().default(false).exactOptional(),
        v: z.stringbool().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/ml/data_frame/analytics/:id',
    sValidator('param', z.object({ id: TypesIdSchema })),
    sValidator(
      'query',
      z.object({
        allow_no_match: z.stringbool().default(false).exactOptional(),
        h: z
          .union([
            CatTypesCatDfaColumnSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CatTypesCatDfaColumnSchema),
            ),
          ])
          .default('create_time,id,state,type')
          .exactOptional(),
        s: z
          .union([
            CatTypesCatDfaColumnSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CatTypesCatDfaColumnSchema),
            ),
          ])
          .exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.stringbool().default(false).exactOptional(),
        v: z.stringbool().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/ml/datafeeds',
    sValidator(
      'query',
      z.object({
        allow_no_match: z.stringbool().default(true).exactOptional(),
        h: z
          .union([
            CatTypesCatDatafeedColumnSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CatTypesCatDatafeedColumnSchema),
            ),
          ])
          .default('id,state,buckets.count,search.count')
          .exactOptional(),
        s: z
          .union([
            CatTypesCatDatafeedColumnSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CatTypesCatDatafeedColumnSchema),
            ),
          ])
          .exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.stringbool().default(false).exactOptional(),
        v: z.stringbool().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/ml/datafeeds/:datafeed_id',
    sValidator('param', z.object({ datafeed_id: TypesIdSchema })),
    sValidator(
      'query',
      z.object({
        allow_no_match: z.stringbool().default(true).exactOptional(),
        h: z
          .union([
            CatTypesCatDatafeedColumnSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CatTypesCatDatafeedColumnSchema),
            ),
          ])
          .default('id,state,buckets.count,search.count')
          .exactOptional(),
        s: z
          .union([
            CatTypesCatDatafeedColumnSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CatTypesCatDatafeedColumnSchema),
            ),
          ])
          .exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.stringbool().default(false).exactOptional(),
        v: z.stringbool().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/ml/anomaly_detectors',
    sValidator(
      'query',
      z.object({
        allow_no_match: z.stringbool().default(true).exactOptional(),
        h: z
          .union([
            CatTypesCatAnomalyDetectorColumnSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CatTypesCatAnomalyDetectorColumnSchema),
            ),
          ])
          .default(
            'buckets.count,data.processed_records,forecasts.total,id,model.bytes,model.memory_status,state',
          )
          .exactOptional(),
        s: z
          .union([
            CatTypesCatAnomalyDetectorColumnSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CatTypesCatAnomalyDetectorColumnSchema),
            ),
          ])
          .exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.stringbool().default(false).exactOptional(),
        v: z.stringbool().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/ml/anomaly_detectors/:job_id',
    sValidator('param', z.object({ job_id: TypesIdSchema })),
    sValidator(
      'query',
      z.object({
        allow_no_match: z.stringbool().default(true).exactOptional(),
        h: z
          .union([
            CatTypesCatAnomalyDetectorColumnSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CatTypesCatAnomalyDetectorColumnSchema),
            ),
          ])
          .default(
            'buckets.count,data.processed_records,forecasts.total,id,model.bytes,model.memory_status,state',
          )
          .exactOptional(),
        s: z
          .union([
            CatTypesCatAnomalyDetectorColumnSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CatTypesCatAnomalyDetectorColumnSchema),
            ),
          ])
          .exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.stringbool().default(false).exactOptional(),
        v: z.stringbool().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/ml/trained_models',
    sValidator(
      'query',
      z.object({
        allow_no_match: z.stringbool().default(true).exactOptional(),
        h: z
          .union([
            CatTypesCatTrainedModelsColumnSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CatTypesCatTrainedModelsColumnSchema),
            ),
          ])
          .exactOptional(),
        s: z
          .union([
            CatTypesCatTrainedModelsColumnSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CatTypesCatTrainedModelsColumnSchema),
            ),
          ])
          .exactOptional(),
        from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(100)
          .exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.stringbool().default(false).exactOptional(),
        v: z.stringbool().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/ml/trained_models/:model_id',
    sValidator('param', z.object({ model_id: TypesIdSchema })),
    sValidator(
      'query',
      z.object({
        allow_no_match: z.stringbool().default(true).exactOptional(),
        h: z
          .union([
            CatTypesCatTrainedModelsColumnSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CatTypesCatTrainedModelsColumnSchema),
            ),
          ])
          .exactOptional(),
        s: z
          .union([
            CatTypesCatTrainedModelsColumnSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CatTypesCatTrainedModelsColumnSchema),
            ),
          ])
          .exactOptional(),
        from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(100)
          .exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.stringbool().default(false).exactOptional(),
        v: z.stringbool().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/nodeattrs',
    sValidator(
      'query',
      z.object({
        h: z
          .union([
            CatTypesCatNodeattrsColumnSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CatTypesCatNodeattrsColumnSchema),
            ),
          ])
          .exactOptional(),
        s: z
          .union([
            TypesNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesNameSchema),
            ),
          ])
          .exactOptional(),
        local: z.stringbool().default(false).exactOptional(),
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.stringbool().default(false).exactOptional(),
        v: z.stringbool().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/nodes',
    sValidator(
      'query',
      z.object({
        full_id: z.stringbool().default(false).exactOptional(),
        include_unloaded_segments: z.stringbool().default(false).exactOptional(),
        h: z
          .union([
            CatTypesCatNodeColumnSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CatTypesCatNodeColumnSchema),
            ),
          ])
          .default('ip,heap.percent,ram.percent,cpu,load_1m,load_5m,load_15m,node.role,master,name')
          .exactOptional(),
        s: z
          .union([
            TypesNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesNameSchema),
            ),
          ])
          .exactOptional(),
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.stringbool().default(false).exactOptional(),
        v: z.stringbool().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/pending_tasks',
    sValidator(
      'query',
      z.object({
        h: z
          .union([
            CatTypesCatPendingTasksColumnSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CatTypesCatPendingTasksColumnSchema),
            ),
          ])
          .exactOptional(),
        s: z
          .union([
            TypesNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesNameSchema),
            ),
          ])
          .exactOptional(),
        local: z.stringbool().default(false).exactOptional(),
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.stringbool().default(false).exactOptional(),
        v: z.stringbool().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/plugins',
    sValidator(
      'query',
      z.object({
        h: z
          .union([
            CatTypesCatPluginsColumnSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CatTypesCatPluginsColumnSchema),
            ),
          ])
          .exactOptional(),
        s: z
          .union([
            TypesNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesNameSchema),
            ),
          ])
          .exactOptional(),
        include_bootstrap: z.stringbool().default(false).exactOptional(),
        local: z.stringbool().default(false).exactOptional(),
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.stringbool().default(false).exactOptional(),
        v: z.stringbool().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/recovery',
    sValidator(
      'query',
      z.object({
        active_only: z.stringbool().default(false).exactOptional(),
        detailed: z.stringbool().default(false).exactOptional(),
        index: z
          .union([
            TypesIndexNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesIndexNameSchema),
            ),
          ])
          .exactOptional(),
        h: z
          .union([
            CatTypesCatRecoveryColumnSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CatTypesCatRecoveryColumnSchema),
            ),
          ])
          .exactOptional(),
        s: z
          .union([
            TypesNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesNameSchema),
            ),
          ])
          .exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.stringbool().default(false).exactOptional(),
        v: z.stringbool().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/recovery/:index',
    sValidator(
      'param',
      z.object({
        index: z.union([
          TypesIndexNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      z.object({
        active_only: z.stringbool().default(false).exactOptional(),
        detailed: z.stringbool().default(false).exactOptional(),
        index: z
          .union([
            TypesIndexNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesIndexNameSchema),
            ),
          ])
          .exactOptional(),
        h: z
          .union([
            CatTypesCatRecoveryColumnSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CatTypesCatRecoveryColumnSchema),
            ),
          ])
          .exactOptional(),
        s: z
          .union([
            TypesNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesNameSchema),
            ),
          ])
          .exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.stringbool().default(false).exactOptional(),
        v: z.stringbool().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/repositories',
    sValidator(
      'query',
      z.object({
        h: z
          .union([
            TypesNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesNameSchema),
            ),
          ])
          .exactOptional(),
        s: z
          .union([
            TypesNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesNameSchema),
            ),
          ])
          .exactOptional(),
        local: z.stringbool().default(false).exactOptional(),
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.stringbool().default(false).exactOptional(),
        v: z.stringbool().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/segments',
    sValidator(
      'query',
      z.object({
        h: z
          .union([
            CatTypesCatSegmentsColumnSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CatTypesCatSegmentsColumnSchema),
            ),
          ])
          .default(
            'index,shard,prirep,ip,segment,generation,docs.count,docs.deleted,size,size.memory,committed,searchable,version,compound',
          )
          .exactOptional(),
        s: z
          .union([
            TypesNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesNameSchema),
            ),
          ])
          .exactOptional(),
        local: z.stringbool().default(false).exactOptional(),
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        expand_wildcards: z
          .union([
            TypesExpandWildcardSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesExpandWildcardSchema),
            ),
          ])
          .default('open')
          .exactOptional(),
        allow_no_indices: z.stringbool().default(true).exactOptional(),
        ignore_throttled: z.stringbool().default(false).exactOptional(),
        ignore_unavailable: z.stringbool().default(false).exactOptional(),
        allow_closed: z.stringbool().default(false).exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.stringbool().default(false).exactOptional(),
        v: z.stringbool().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/segments/:index',
    sValidator(
      'param',
      z.object({
        index: z.union([
          TypesIndexNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      z.object({
        h: z
          .union([
            CatTypesCatSegmentsColumnSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CatTypesCatSegmentsColumnSchema),
            ),
          ])
          .default(
            'index,shard,prirep,ip,segment,generation,docs.count,docs.deleted,size,size.memory,committed,searchable,version,compound',
          )
          .exactOptional(),
        s: z
          .union([
            TypesNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesNameSchema),
            ),
          ])
          .exactOptional(),
        local: z.stringbool().default(false).exactOptional(),
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        expand_wildcards: z
          .union([
            TypesExpandWildcardSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesExpandWildcardSchema),
            ),
          ])
          .default('open')
          .exactOptional(),
        allow_no_indices: z.stringbool().default(true).exactOptional(),
        ignore_throttled: z.stringbool().default(false).exactOptional(),
        ignore_unavailable: z.stringbool().default(false).exactOptional(),
        allow_closed: z.stringbool().default(false).exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.stringbool().default(false).exactOptional(),
        v: z.stringbool().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/shards',
    sValidator(
      'query',
      z.object({
        h: z
          .union([
            CatTypesCatShardColumnSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CatTypesCatShardColumnSchema),
            ),
          ])
          .exactOptional(),
        s: z
          .union([
            TypesNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesNameSchema),
            ),
          ])
          .exactOptional(),
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.stringbool().default(false).exactOptional(),
        v: z.stringbool().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/shards/:index',
    sValidator(
      'param',
      z.object({
        index: z.union([
          TypesIndexNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      z.object({
        h: z
          .union([
            CatTypesCatShardColumnSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CatTypesCatShardColumnSchema),
            ),
          ])
          .exactOptional(),
        s: z
          .union([
            TypesNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesNameSchema),
            ),
          ])
          .exactOptional(),
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.stringbool().default(false).exactOptional(),
        v: z.stringbool().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/snapshots',
    sValidator(
      'query',
      z.object({
        ignore_unavailable: z.stringbool().default(false).exactOptional(),
        h: z
          .union([
            CatTypesCatSnapshotsColumnSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CatTypesCatSnapshotsColumnSchema),
            ),
          ])
          .default(
            'id,repository,status,start_epoch,start_time,end_epoch,end_time,duration,indices,successful_shards,failed_shards,total_shards',
          )
          .exactOptional(),
        s: z
          .union([
            TypesNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesNameSchema),
            ),
          ])
          .exactOptional(),
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.stringbool().default(false).exactOptional(),
        v: z.stringbool().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/snapshots/:repository',
    sValidator(
      'param',
      z.object({
        repository: z.union([
          TypesNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      z.object({
        ignore_unavailable: z.stringbool().default(false).exactOptional(),
        h: z
          .union([
            CatTypesCatSnapshotsColumnSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CatTypesCatSnapshotsColumnSchema),
            ),
          ])
          .default(
            'id,repository,status,start_epoch,start_time,end_epoch,end_time,duration,indices,successful_shards,failed_shards,total_shards',
          )
          .exactOptional(),
        s: z
          .union([
            TypesNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesNameSchema),
            ),
          ])
          .exactOptional(),
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.stringbool().default(false).exactOptional(),
        v: z.stringbool().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/tasks',
    sValidator(
      'query',
      z.object({
        actions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        detailed: z.stringbool().default(false).exactOptional(),
        nodes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        parent_task_id: z.string().exactOptional(),
        h: z
          .union([
            CatTypesCatTasksColumnSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CatTypesCatTasksColumnSchema),
            ),
          ])
          .exactOptional(),
        s: z
          .union([
            TypesNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesNameSchema),
            ),
          ])
          .exactOptional(),
        timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        wait_for_completion: z.stringbool().default(false).exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.stringbool().default(false).exactOptional(),
        v: z.stringbool().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/templates',
    sValidator(
      'query',
      z.object({
        h: z
          .union([
            CatTypesCatTemplatesColumnSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CatTypesCatTemplatesColumnSchema),
            ),
          ])
          .exactOptional(),
        s: z
          .union([
            TypesNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesNameSchema),
            ),
          ])
          .exactOptional(),
        local: z.stringbool().default(false).exactOptional(),
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.stringbool().default(false).exactOptional(),
        v: z.stringbool().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/templates/:name',
    sValidator('param', z.object({ name: TypesNameSchema })),
    sValidator(
      'query',
      z.object({
        h: z
          .union([
            CatTypesCatTemplatesColumnSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CatTypesCatTemplatesColumnSchema),
            ),
          ])
          .exactOptional(),
        s: z
          .union([
            TypesNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesNameSchema),
            ),
          ])
          .exactOptional(),
        local: z.stringbool().default(false).exactOptional(),
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.stringbool().default(false).exactOptional(),
        v: z.stringbool().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/thread_pool',
    sValidator(
      'query',
      z.object({
        h: z
          .union([
            CatTypesCatThreadPoolColumnSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CatTypesCatThreadPoolColumnSchema),
            ),
          ])
          .exactOptional(),
        s: z
          .union([
            TypesNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesNameSchema),
            ),
          ])
          .exactOptional(),
        local: z.stringbool().default(false).exactOptional(),
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.stringbool().default(false).exactOptional(),
        v: z.stringbool().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/thread_pool/:thread_pool_patterns',
    sValidator(
      'param',
      z.object({
        thread_pool_patterns: z.union([
          TypesNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      z.object({
        h: z
          .union([
            CatTypesCatThreadPoolColumnSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CatTypesCatThreadPoolColumnSchema),
            ),
          ])
          .exactOptional(),
        s: z
          .union([
            TypesNameSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TypesNameSchema),
            ),
          ])
          .exactOptional(),
        local: z.stringbool().default(false).exactOptional(),
        master_timeout: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .default('30s')
          .exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.stringbool().default(false).exactOptional(),
        v: z.stringbool().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/transforms',
    sValidator(
      'query',
      z.object({
        allow_no_match: z.stringbool().default(true).exactOptional(),
        from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
        h: z
          .union([
            CatTypesCatTransformColumnSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CatTypesCatTransformColumnSchema),
            ),
          ])
          .default(
            'changes_last_detection_time,checkpoint,checkpoint_progress,documents_processed,id,last_search_time,state',
          )
          .exactOptional(),
        s: z
          .union([
            CatTypesCatTransformColumnSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CatTypesCatTransformColumnSchema),
            ),
          ])
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(100)
          .exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.stringbool().default(false).exactOptional(),
        v: z.stringbool().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_cat/transforms/:transform_id',
    sValidator('param', z.object({ transform_id: TypesIdSchema })),
    sValidator(
      'query',
      z.object({
        allow_no_match: z.stringbool().default(true).exactOptional(),
        from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
        h: z
          .union([
            CatTypesCatTransformColumnSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CatTypesCatTransformColumnSchema),
            ),
          ])
          .default(
            'changes_last_detection_time,checkpoint,checkpoint_progress,documents_processed,id,last_search_time,state',
          )
          .exactOptional(),
        s: z
          .union([
            CatTypesCatTransformColumnSchema,
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CatTypesCatTransformColumnSchema),
            ),
          ])
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(100)
          .exactOptional(),
        format: z.string().default('text').exactOptional(),
        help: z.stringbool().default(false).exactOptional(),
        v: z.stringbool().default(false).exactOptional(),
        bytes: TypesBytesSchema.exactOptional(),
        time: TypesTimeUnitSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
