import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        transform_id: z.union([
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
        exclude_generated: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_transform/:transform_id',
    sValidator('param', z.object({ transform_id: TypesIdSchema })),
    sValidator(
      'query',
      z.object({
        defer_validation: z.stringbool().default(false).exactOptional(),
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
      }),
    ),
    sValidator(
      'json',
      z.object({
        dest: TransformTypesDestinationSchema.meta({
          description: 'The destination for the transform.',
        }),
        description: z
          .string()
          .meta({ description: 'Free text description of the transform.' })
          .exactOptional(),
        frequency: TypesDurationSchema.default('1m')
          .meta({
            description:
              'The interval between checks for changes in the source indices when the transform is running continuously. Also\ndetermines the retry interval in the event of transient failures while the transform is searching or indexing.\nThe minimum value is `1s` and the maximum is `1h`.',
          })
          .exactOptional(),
        latest: TransformTypesLatestSchema.meta({
          description:
            'The latest method transforms the data by finding the latest document for each unique key.',
        }).exactOptional(),
        _meta: TypesMetadataSchema.meta({
          description: 'Defines optional transform metadata.',
        }).exactOptional(),
        pivot: TransformTypesPivotSchema.meta({
          description:
            'The pivot method transforms the data by aggregating and grouping it. These objects define the group by fields\nand the aggregation to reduce the data.',
        }).exactOptional(),
        retention_policy: TransformTypesRetentionPolicyContainerSchema.meta({
          description:
            'Defines a retention policy for the transform. Data that meets the defined criteria is deleted from the\ndestination index.',
        }).exactOptional(),
        settings: TransformTypesSettingsSchema.meta({
          description: 'Defines optional transform settings.',
        }).exactOptional(),
        source: TransformTypesSourceSchema.meta({
          description: 'The source of the data for the transform.',
        }),
        sync: TransformTypesSyncContainerSchema.meta({
          description: 'Defines the properties transforms require to run continuously.',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_transform/:transform_id',
    sValidator('param', z.object({ transform_id: TypesIdSchema })),
    sValidator(
      'query',
      z.object({
        force: z.stringbool().default(false).exactOptional(),
        delete_dest_index: z.stringbool().default(false).exactOptional(),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/_transform/_node_stats', (c) => { throw new Error('Not implemented') })
  .get(
    '/_transform',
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
        exclude_generated: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_transform/:transform_id/_stats',
    sValidator(
      'param',
      z.object({
        transform_id: z.union([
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
        allow_no_match: z.stringbool().default(true).exactOptional(),
        basic: z.stringbool().default(false).exactOptional(),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_transform/:transform_id/_preview',
    sValidator('param', z.object({ transform_id: TypesIdSchema })),
    sValidator(
      'query',
      z.object({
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
      }),
    ),
    sValidator(
      'json',
      z.object({
        dest: TransformTypesDestinationSchema.meta({
          description: 'The destination for the transform.',
        }).exactOptional(),
        description: z
          .string()
          .meta({ description: 'Free text description of the transform.' })
          .exactOptional(),
        frequency: TypesDurationSchema.default('1m')
          .meta({
            description:
              'The interval between checks for changes in the source indices when the\ntransform is running continuously. Also determines the retry interval in\nthe event of transient failures while the transform is searching or\nindexing. The minimum value is 1s and the maximum is 1h.',
          })
          .exactOptional(),
        pivot: TransformTypesPivotSchema.meta({
          description:
            'The pivot method transforms the data by aggregating and grouping it.\nThese objects define the group by fields and the aggregation to reduce\nthe data.',
        }).exactOptional(),
        source: TransformTypesSourceSchema.meta({
          description: 'The source of the data for the transform.',
        }).exactOptional(),
        settings: TransformTypesSettingsSchema.meta({
          description: 'Defines optional transform settings.',
        }).exactOptional(),
        sync: TransformTypesSyncContainerSchema.meta({
          description: 'Defines the properties transforms require to run continuously.',
        }).exactOptional(),
        retention_policy: TransformTypesRetentionPolicyContainerSchema.meta({
          description:
            'Defines a retention policy for the transform. Data that meets the defined\ncriteria is deleted from the destination index.',
        }).exactOptional(),
        latest: TransformTypesLatestSchema.meta({
          description:
            'The latest method transforms the data by finding the latest document for\neach unique key.',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_transform/:transform_id/_preview',
    sValidator('param', z.object({ transform_id: TypesIdSchema })),
    sValidator(
      'query',
      z.object({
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
      }),
    ),
    sValidator(
      'json',
      z.object({
        dest: TransformTypesDestinationSchema.meta({
          description: 'The destination for the transform.',
        }).exactOptional(),
        description: z
          .string()
          .meta({ description: 'Free text description of the transform.' })
          .exactOptional(),
        frequency: TypesDurationSchema.default('1m')
          .meta({
            description:
              'The interval between checks for changes in the source indices when the\ntransform is running continuously. Also determines the retry interval in\nthe event of transient failures while the transform is searching or\nindexing. The minimum value is 1s and the maximum is 1h.',
          })
          .exactOptional(),
        pivot: TransformTypesPivotSchema.meta({
          description:
            'The pivot method transforms the data by aggregating and grouping it.\nThese objects define the group by fields and the aggregation to reduce\nthe data.',
        }).exactOptional(),
        source: TransformTypesSourceSchema.meta({
          description: 'The source of the data for the transform.',
        }).exactOptional(),
        settings: TransformTypesSettingsSchema.meta({
          description: 'Defines optional transform settings.',
        }).exactOptional(),
        sync: TransformTypesSyncContainerSchema.meta({
          description: 'Defines the properties transforms require to run continuously.',
        }).exactOptional(),
        retention_policy: TransformTypesRetentionPolicyContainerSchema.meta({
          description:
            'Defines a retention policy for the transform. Data that meets the defined\ncriteria is deleted from the destination index.',
        }).exactOptional(),
        latest: TransformTypesLatestSchema.meta({
          description:
            'The latest method transforms the data by finding the latest document for\neach unique key.',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_transform/_preview',
    sValidator(
      'query',
      z.object({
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
      }),
    ),
    sValidator(
      'json',
      z.object({
        dest: TransformTypesDestinationSchema.meta({
          description: 'The destination for the transform.',
        }).exactOptional(),
        description: z
          .string()
          .meta({ description: 'Free text description of the transform.' })
          .exactOptional(),
        frequency: TypesDurationSchema.default('1m')
          .meta({
            description:
              'The interval between checks for changes in the source indices when the\ntransform is running continuously. Also determines the retry interval in\nthe event of transient failures while the transform is searching or\nindexing. The minimum value is 1s and the maximum is 1h.',
          })
          .exactOptional(),
        pivot: TransformTypesPivotSchema.meta({
          description:
            'The pivot method transforms the data by aggregating and grouping it.\nThese objects define the group by fields and the aggregation to reduce\nthe data.',
        }).exactOptional(),
        source: TransformTypesSourceSchema.meta({
          description: 'The source of the data for the transform.',
        }).exactOptional(),
        settings: TransformTypesSettingsSchema.meta({
          description: 'Defines optional transform settings.',
        }).exactOptional(),
        sync: TransformTypesSyncContainerSchema.meta({
          description: 'Defines the properties transforms require to run continuously.',
        }).exactOptional(),
        retention_policy: TransformTypesRetentionPolicyContainerSchema.meta({
          description:
            'Defines a retention policy for the transform. Data that meets the defined\ncriteria is deleted from the destination index.',
        }).exactOptional(),
        latest: TransformTypesLatestSchema.meta({
          description:
            'The latest method transforms the data by finding the latest document for\neach unique key.',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_transform/_preview',
    sValidator(
      'query',
      z.object({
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
      }),
    ),
    sValidator(
      'json',
      z.object({
        dest: TransformTypesDestinationSchema.meta({
          description: 'The destination for the transform.',
        }).exactOptional(),
        description: z
          .string()
          .meta({ description: 'Free text description of the transform.' })
          .exactOptional(),
        frequency: TypesDurationSchema.default('1m')
          .meta({
            description:
              'The interval between checks for changes in the source indices when the\ntransform is running continuously. Also determines the retry interval in\nthe event of transient failures while the transform is searching or\nindexing. The minimum value is 1s and the maximum is 1h.',
          })
          .exactOptional(),
        pivot: TransformTypesPivotSchema.meta({
          description:
            'The pivot method transforms the data by aggregating and grouping it.\nThese objects define the group by fields and the aggregation to reduce\nthe data.',
        }).exactOptional(),
        source: TransformTypesSourceSchema.meta({
          description: 'The source of the data for the transform.',
        }).exactOptional(),
        settings: TransformTypesSettingsSchema.meta({
          description: 'Defines optional transform settings.',
        }).exactOptional(),
        sync: TransformTypesSyncContainerSchema.meta({
          description: 'Defines the properties transforms require to run continuously.',
        }).exactOptional(),
        retention_policy: TransformTypesRetentionPolicyContainerSchema.meta({
          description:
            'Defines a retention policy for the transform. Data that meets the defined\ncriteria is deleted from the destination index.',
        }).exactOptional(),
        latest: TransformTypesLatestSchema.meta({
          description:
            'The latest method transforms the data by finding the latest document for\neach unique key.',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_transform/:transform_id/_reset',
    sValidator('param', z.object({ transform_id: TypesIdSchema })),
    sValidator(
      'query',
      z.object({
        force: z.stringbool().default(false).exactOptional(),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_transform/:transform_id/_schedule_now',
    sValidator('param', z.object({ transform_id: TypesIdSchema })),
    sValidator(
      'query',
      z.object({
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
        defer: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_transform/set_upgrade_mode',
    sValidator(
      'query',
      z.object({
        enabled: z.stringbool().default(false).exactOptional(),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_transform/:transform_id/_start',
    sValidator('param', z.object({ transform_id: TypesIdSchema })),
    sValidator(
      'query',
      z.object({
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
        from: z.string().exactOptional(),
        initial_delay: z
          .union([z.string(), z.literal('-1'), z.literal('0')])
          .meta({
            description:
              'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
            },
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_transform/:transform_id/_stop',
    sValidator('param', z.object({ transform_id: TypesNameSchema })),
    sValidator(
      'query',
      z.object({
        allow_no_match: z.stringbool().default(true).exactOptional(),
        force: z.stringbool().default(false).exactOptional(),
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
        wait_for_checkpoint: z.stringbool().default(false).exactOptional(),
        wait_for_completion: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_transform/:transform_id/_update',
    sValidator('param', z.object({ transform_id: TypesIdSchema })),
    sValidator(
      'query',
      z.object({
        defer_validation: z.stringbool().exactOptional(),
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
      }),
    ),
    sValidator(
      'json',
      z.object({
        dest: TransformTypesDestinationSchema.meta({
          description: 'The destination for the transform.',
        }).exactOptional(),
        description: z
          .string()
          .meta({ description: 'Free text description of the transform.' })
          .exactOptional(),
        frequency: TypesDurationSchema.default('1m')
          .meta({
            description:
              'The interval between checks for changes in the source indices when the\ntransform is running continuously. Also determines the retry interval in\nthe event of transient failures while the transform is searching or\nindexing. The minimum value is 1s and the maximum is 1h.',
          })
          .exactOptional(),
        _meta: TypesMetadataSchema.meta({
          description: 'Defines optional transform metadata.',
        }).exactOptional(),
        source: TransformTypesSourceSchema.meta({
          description: 'The source of the data for the transform.',
        }).exactOptional(),
        settings: TransformTypesSettingsSchema.meta({
          description: 'Defines optional transform settings.',
        }).exactOptional(),
        sync: TransformTypesSyncContainerSchema.meta({
          description: 'Defines the properties transforms require to run continuously.',
        }).exactOptional(),
        retention_policy: z
          .xor([TransformTypesRetentionPolicyContainerSchema, z.string().nullable()])
          .meta({
            description:
              'Defines a retention policy for the transform. Data that meets the defined\ncriteria is deleted from the destination index.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_transform/_upgrade',
    sValidator(
      'query',
      z.object({
        dry_run: z.stringbool().default(false).exactOptional(),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
