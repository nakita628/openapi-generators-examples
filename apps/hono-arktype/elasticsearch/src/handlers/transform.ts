import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
      type({
        transform_id: type('unknown').pipe((data, ctx) => {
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
        'allow_no_match?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
        'exclude_generated?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_transform/:transform_id',
    sValidator('param', type({ transform_id: TypesIdSchema })),
    sValidator(
      'query',
      type({
        'defer_validation?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'timeout?': TypesDurationSchema,
      }),
    ),
    sValidator(
      'json',
      type({
        dest: TransformTypesDestinationSchema.describe('The destination for the transform.'),
        'description?': type('string').describe('Free text description of the transform.'),
        'frequency?': TypesDurationSchema.describe(
          'The interval between checks for changes in the source indices when the transform is running continuously. Also\ndetermines the retry interval in the event of transient failures while the transform is searching or indexing.\nThe minimum value is `1s` and the maximum is `1h`.',
        ),
        'latest?': TransformTypesLatestSchema.describe(
          'The latest method transforms the data by finding the latest document for each unique key.',
        ),
        '_meta?': TypesMetadataSchema.describe('Defines optional transform metadata.'),
        'pivot?': TransformTypesPivotSchema.describe(
          'The pivot method transforms the data by aggregating and grouping it. These objects define the group by fields\nand the aggregation to reduce the data.',
        ),
        'retention_policy?': TransformTypesRetentionPolicyContainerSchema.describe(
          'Defines a retention policy for the transform. Data that meets the defined criteria is deleted from the\ndestination index.',
        ),
        'settings?': TransformTypesSettingsSchema.describe('Defines optional transform settings.'),
        source: TransformTypesSourceSchema.describe('The source of the data for the transform.'),
        'sync?': TransformTypesSyncContainerSchema.describe(
          'Defines the properties transforms require to run continuously.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_transform/:transform_id',
    sValidator('param', type({ transform_id: TypesIdSchema })),
    sValidator(
      'query',
      type({
        'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'delete_dest_index?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'timeout?': TypesDurationSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/_transform/_node_stats', (c) => { throw new Error('Not implemented') })
  .get(
    '/_transform',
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
        'size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'exclude_generated?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_transform/:transform_id/_stats',
    sValidator(
      'param',
      type({
        transform_id: type('unknown').pipe((data, ctx) => {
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
        'allow_no_match?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'basic?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
        'timeout?': TypesDurationSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_transform/:transform_id/_preview',
    sValidator('param', type({ transform_id: TypesIdSchema })),
    sValidator('query', type({ 'timeout?': TypesDurationSchema })),
    sValidator(
      'json',
      type({
        'dest?': TransformTypesDestinationSchema.describe('The destination for the transform.'),
        'description?': type('string').describe('Free text description of the transform.'),
        'frequency?': TypesDurationSchema.describe(
          'The interval between checks for changes in the source indices when the\ntransform is running continuously. Also determines the retry interval in\nthe event of transient failures while the transform is searching or\nindexing. The minimum value is 1s and the maximum is 1h.',
        ),
        'pivot?': TransformTypesPivotSchema.describe(
          'The pivot method transforms the data by aggregating and grouping it.\nThese objects define the group by fields and the aggregation to reduce\nthe data.',
        ),
        'source?': TransformTypesSourceSchema.describe('The source of the data for the transform.'),
        'settings?': TransformTypesSettingsSchema.describe('Defines optional transform settings.'),
        'sync?': TransformTypesSyncContainerSchema.describe(
          'Defines the properties transforms require to run continuously.',
        ),
        'retention_policy?': TransformTypesRetentionPolicyContainerSchema.describe(
          'Defines a retention policy for the transform. Data that meets the defined\ncriteria is deleted from the destination index.',
        ),
        'latest?': TransformTypesLatestSchema.describe(
          'The latest method transforms the data by finding the latest document for\neach unique key.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_transform/:transform_id/_preview',
    sValidator('param', type({ transform_id: TypesIdSchema })),
    sValidator('query', type({ 'timeout?': TypesDurationSchema })),
    sValidator(
      'json',
      type({
        'dest?': TransformTypesDestinationSchema.describe('The destination for the transform.'),
        'description?': type('string').describe('Free text description of the transform.'),
        'frequency?': TypesDurationSchema.describe(
          'The interval between checks for changes in the source indices when the\ntransform is running continuously. Also determines the retry interval in\nthe event of transient failures while the transform is searching or\nindexing. The minimum value is 1s and the maximum is 1h.',
        ),
        'pivot?': TransformTypesPivotSchema.describe(
          'The pivot method transforms the data by aggregating and grouping it.\nThese objects define the group by fields and the aggregation to reduce\nthe data.',
        ),
        'source?': TransformTypesSourceSchema.describe('The source of the data for the transform.'),
        'settings?': TransformTypesSettingsSchema.describe('Defines optional transform settings.'),
        'sync?': TransformTypesSyncContainerSchema.describe(
          'Defines the properties transforms require to run continuously.',
        ),
        'retention_policy?': TransformTypesRetentionPolicyContainerSchema.describe(
          'Defines a retention policy for the transform. Data that meets the defined\ncriteria is deleted from the destination index.',
        ),
        'latest?': TransformTypesLatestSchema.describe(
          'The latest method transforms the data by finding the latest document for\neach unique key.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_transform/_preview',
    sValidator('query', type({ 'timeout?': TypesDurationSchema })),
    sValidator(
      'json',
      type({
        'dest?': TransformTypesDestinationSchema.describe('The destination for the transform.'),
        'description?': type('string').describe('Free text description of the transform.'),
        'frequency?': TypesDurationSchema.describe(
          'The interval between checks for changes in the source indices when the\ntransform is running continuously. Also determines the retry interval in\nthe event of transient failures while the transform is searching or\nindexing. The minimum value is 1s and the maximum is 1h.',
        ),
        'pivot?': TransformTypesPivotSchema.describe(
          'The pivot method transforms the data by aggregating and grouping it.\nThese objects define the group by fields and the aggregation to reduce\nthe data.',
        ),
        'source?': TransformTypesSourceSchema.describe('The source of the data for the transform.'),
        'settings?': TransformTypesSettingsSchema.describe('Defines optional transform settings.'),
        'sync?': TransformTypesSyncContainerSchema.describe(
          'Defines the properties transforms require to run continuously.',
        ),
        'retention_policy?': TransformTypesRetentionPolicyContainerSchema.describe(
          'Defines a retention policy for the transform. Data that meets the defined\ncriteria is deleted from the destination index.',
        ),
        'latest?': TransformTypesLatestSchema.describe(
          'The latest method transforms the data by finding the latest document for\neach unique key.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_transform/_preview',
    sValidator('query', type({ 'timeout?': TypesDurationSchema })),
    sValidator(
      'json',
      type({
        'dest?': TransformTypesDestinationSchema.describe('The destination for the transform.'),
        'description?': type('string').describe('Free text description of the transform.'),
        'frequency?': TypesDurationSchema.describe(
          'The interval between checks for changes in the source indices when the\ntransform is running continuously. Also determines the retry interval in\nthe event of transient failures while the transform is searching or\nindexing. The minimum value is 1s and the maximum is 1h.',
        ),
        'pivot?': TransformTypesPivotSchema.describe(
          'The pivot method transforms the data by aggregating and grouping it.\nThese objects define the group by fields and the aggregation to reduce\nthe data.',
        ),
        'source?': TransformTypesSourceSchema.describe('The source of the data for the transform.'),
        'settings?': TransformTypesSettingsSchema.describe('Defines optional transform settings.'),
        'sync?': TransformTypesSyncContainerSchema.describe(
          'Defines the properties transforms require to run continuously.',
        ),
        'retention_policy?': TransformTypesRetentionPolicyContainerSchema.describe(
          'Defines a retention policy for the transform. Data that meets the defined\ncriteria is deleted from the destination index.',
        ),
        'latest?': TransformTypesLatestSchema.describe(
          'The latest method transforms the data by finding the latest document for\neach unique key.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_transform/:transform_id/_reset',
    sValidator('param', type({ transform_id: TypesIdSchema })),
    sValidator(
      'query',
      type({
        'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'timeout?': TypesDurationSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_transform/:transform_id/_schedule_now',
    sValidator('param', type({ transform_id: TypesIdSchema })),
    sValidator(
      'query',
      type({
        'timeout?': TypesDurationSchema,
        'defer?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_transform/set_upgrade_mode',
    sValidator(
      'query',
      type({
        'enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'timeout?': TypesDurationSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_transform/:transform_id/_start',
    sValidator('param', type({ transform_id: TypesIdSchema })),
    sValidator(
      'query',
      type({
        'timeout?': TypesDurationSchema,
        'from?': 'string',
        'initial_delay?': TypesDurationSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_transform/:transform_id/_stop',
    sValidator('param', type({ transform_id: TypesNameSchema })),
    sValidator(
      'query',
      type({
        'allow_no_match?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'timeout?': TypesDurationSchema,
        'wait_for_checkpoint?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'wait_for_completion?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_transform/:transform_id/_update',
    sValidator('param', type({ transform_id: TypesIdSchema })),
    sValidator(
      'query',
      type({
        'defer_validation?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'timeout?': TypesDurationSchema,
      }),
    ),
    sValidator(
      'json',
      type({
        'dest?': TransformTypesDestinationSchema.describe('The destination for the transform.'),
        'description?': type('string').describe('Free text description of the transform.'),
        'frequency?': TypesDurationSchema.describe(
          'The interval between checks for changes in the source indices when the\ntransform is running continuously. Also determines the retry interval in\nthe event of transient failures while the transform is searching or\nindexing. The minimum value is 1s and the maximum is 1h.',
        ),
        '_meta?': TypesMetadataSchema.describe('Defines optional transform metadata.'),
        'source?': TransformTypesSourceSchema.describe('The source of the data for the transform.'),
        'settings?': TransformTypesSettingsSchema.describe('Defines optional transform settings.'),
        'sync?': TransformTypesSyncContainerSchema.describe(
          'Defines the properties transforms require to run continuously.',
        ),
        'retention_policy?': type(TransformTypesRetentionPolicyContainerSchema)
          .or('string | null')
          .describe(
            'Defines a retention policy for the transform. Data that meets the defined\ncriteria is deleted from the destination index.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_transform/_upgrade',
    sValidator(
      'query',
      type({
        'dry_run?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'timeout?': TypesDurationSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
