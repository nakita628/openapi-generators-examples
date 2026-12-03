import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.object({
        transform_id: v.union([
          TypesNameSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      v.object({
        allow_no_match: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        from: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        exclude_generated: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_transform/:transform_id',
    sValidator('param', v.object({ transform_id: TypesIdSchema })),
    sValidator(
      'query',
      v.object({
        defer_validation: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    ),
    sValidator(
      'json',
      v.object({
        dest: v.pipe(
          TransformTypesDestinationSchema,
          v.description('The destination for the transform.'),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('Free text description of the transform.')),
        ),
        frequency: v.pipe(
          v.optional(TypesDurationSchema, '1m'),
          v.description(
            'The interval between checks for changes in the source indices when the transform is running continuously. Also\ndetermines the retry interval in the event of transient failures while the transform is searching or indexing.\nThe minimum value is `1s` and the maximum is `1h`.',
          ),
        ),
        latest: v.optional(
          v.pipe(
            TransformTypesLatestSchema,
            v.description(
              'The latest method transforms the data by finding the latest document for each unique key.',
            ),
          ),
        ),
        _meta: v.optional(
          v.pipe(TypesMetadataSchema, v.description('Defines optional transform metadata.')),
        ),
        pivot: v.optional(
          v.pipe(
            TransformTypesPivotSchema,
            v.description(
              'The pivot method transforms the data by aggregating and grouping it. These objects define the group by fields\nand the aggregation to reduce the data.',
            ),
          ),
        ),
        retention_policy: v.optional(
          v.pipe(
            TransformTypesRetentionPolicyContainerSchema,
            v.description(
              'Defines a retention policy for the transform. Data that meets the defined criteria is deleted from the\ndestination index.',
            ),
          ),
        ),
        settings: v.optional(
          v.pipe(
            TransformTypesSettingsSchema,
            v.description('Defines optional transform settings.'),
          ),
        ),
        source: v.pipe(
          TransformTypesSourceSchema,
          v.description('The source of the data for the transform.'),
        ),
        sync: v.optional(
          v.pipe(
            TransformTypesSyncContainerSchema,
            v.description('Defines the properties transforms require to run continuously.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_transform/:transform_id',
    sValidator('param', v.object({ transform_id: TypesIdSchema })),
    sValidator(
      'query',
      v.object({
        force: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        delete_dest_index: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/_transform/_node_stats', (c) => { throw new Error('Not implemented') })
  .get(
    '/_transform',
    sValidator(
      'query',
      v.object({
        allow_no_match: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        from: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        exclude_generated: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_transform/:transform_id/_stats',
    sValidator(
      'param',
      v.object({
        transform_id: v.union([
          TypesNameSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesNameSchema),
          ),
        ]),
      }),
    ),
    sValidator(
      'query',
      v.object({
        allow_no_match: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        basic: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        from: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_transform/:transform_id/_preview',
    sValidator('param', v.object({ transform_id: TypesIdSchema })),
    sValidator('query', v.object({ timeout: v.optional(TypesDurationSchema, '30s') })),
    sValidator(
      'json',
      v.object({
        dest: v.optional(
          v.pipe(
            TransformTypesDestinationSchema,
            v.description('The destination for the transform.'),
          ),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('Free text description of the transform.')),
        ),
        frequency: v.pipe(
          v.optional(TypesDurationSchema, '1m'),
          v.description(
            'The interval between checks for changes in the source indices when the\ntransform is running continuously. Also determines the retry interval in\nthe event of transient failures while the transform is searching or\nindexing. The minimum value is 1s and the maximum is 1h.',
          ),
        ),
        pivot: v.optional(
          v.pipe(
            TransformTypesPivotSchema,
            v.description(
              'The pivot method transforms the data by aggregating and grouping it.\nThese objects define the group by fields and the aggregation to reduce\nthe data.',
            ),
          ),
        ),
        source: v.optional(
          v.pipe(
            TransformTypesSourceSchema,
            v.description('The source of the data for the transform.'),
          ),
        ),
        settings: v.optional(
          v.pipe(
            TransformTypesSettingsSchema,
            v.description('Defines optional transform settings.'),
          ),
        ),
        sync: v.optional(
          v.pipe(
            TransformTypesSyncContainerSchema,
            v.description('Defines the properties transforms require to run continuously.'),
          ),
        ),
        retention_policy: v.optional(
          v.pipe(
            TransformTypesRetentionPolicyContainerSchema,
            v.description(
              'Defines a retention policy for the transform. Data that meets the defined\ncriteria is deleted from the destination index.',
            ),
          ),
        ),
        latest: v.optional(
          v.pipe(
            TransformTypesLatestSchema,
            v.description(
              'The latest method transforms the data by finding the latest document for\neach unique key.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_transform/:transform_id/_preview',
    sValidator('param', v.object({ transform_id: TypesIdSchema })),
    sValidator('query', v.object({ timeout: v.optional(TypesDurationSchema, '30s') })),
    sValidator(
      'json',
      v.object({
        dest: v.optional(
          v.pipe(
            TransformTypesDestinationSchema,
            v.description('The destination for the transform.'),
          ),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('Free text description of the transform.')),
        ),
        frequency: v.pipe(
          v.optional(TypesDurationSchema, '1m'),
          v.description(
            'The interval between checks for changes in the source indices when the\ntransform is running continuously. Also determines the retry interval in\nthe event of transient failures while the transform is searching or\nindexing. The minimum value is 1s and the maximum is 1h.',
          ),
        ),
        pivot: v.optional(
          v.pipe(
            TransformTypesPivotSchema,
            v.description(
              'The pivot method transforms the data by aggregating and grouping it.\nThese objects define the group by fields and the aggregation to reduce\nthe data.',
            ),
          ),
        ),
        source: v.optional(
          v.pipe(
            TransformTypesSourceSchema,
            v.description('The source of the data for the transform.'),
          ),
        ),
        settings: v.optional(
          v.pipe(
            TransformTypesSettingsSchema,
            v.description('Defines optional transform settings.'),
          ),
        ),
        sync: v.optional(
          v.pipe(
            TransformTypesSyncContainerSchema,
            v.description('Defines the properties transforms require to run continuously.'),
          ),
        ),
        retention_policy: v.optional(
          v.pipe(
            TransformTypesRetentionPolicyContainerSchema,
            v.description(
              'Defines a retention policy for the transform. Data that meets the defined\ncriteria is deleted from the destination index.',
            ),
          ),
        ),
        latest: v.optional(
          v.pipe(
            TransformTypesLatestSchema,
            v.description(
              'The latest method transforms the data by finding the latest document for\neach unique key.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_transform/_preview',
    sValidator('query', v.object({ timeout: v.optional(TypesDurationSchema, '30s') })),
    sValidator(
      'json',
      v.object({
        dest: v.optional(
          v.pipe(
            TransformTypesDestinationSchema,
            v.description('The destination for the transform.'),
          ),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('Free text description of the transform.')),
        ),
        frequency: v.pipe(
          v.optional(TypesDurationSchema, '1m'),
          v.description(
            'The interval between checks for changes in the source indices when the\ntransform is running continuously. Also determines the retry interval in\nthe event of transient failures while the transform is searching or\nindexing. The minimum value is 1s and the maximum is 1h.',
          ),
        ),
        pivot: v.optional(
          v.pipe(
            TransformTypesPivotSchema,
            v.description(
              'The pivot method transforms the data by aggregating and grouping it.\nThese objects define the group by fields and the aggregation to reduce\nthe data.',
            ),
          ),
        ),
        source: v.optional(
          v.pipe(
            TransformTypesSourceSchema,
            v.description('The source of the data for the transform.'),
          ),
        ),
        settings: v.optional(
          v.pipe(
            TransformTypesSettingsSchema,
            v.description('Defines optional transform settings.'),
          ),
        ),
        sync: v.optional(
          v.pipe(
            TransformTypesSyncContainerSchema,
            v.description('Defines the properties transforms require to run continuously.'),
          ),
        ),
        retention_policy: v.optional(
          v.pipe(
            TransformTypesRetentionPolicyContainerSchema,
            v.description(
              'Defines a retention policy for the transform. Data that meets the defined\ncriteria is deleted from the destination index.',
            ),
          ),
        ),
        latest: v.optional(
          v.pipe(
            TransformTypesLatestSchema,
            v.description(
              'The latest method transforms the data by finding the latest document for\neach unique key.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_transform/_preview',
    sValidator('query', v.object({ timeout: v.optional(TypesDurationSchema, '30s') })),
    sValidator(
      'json',
      v.object({
        dest: v.optional(
          v.pipe(
            TransformTypesDestinationSchema,
            v.description('The destination for the transform.'),
          ),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('Free text description of the transform.')),
        ),
        frequency: v.pipe(
          v.optional(TypesDurationSchema, '1m'),
          v.description(
            'The interval between checks for changes in the source indices when the\ntransform is running continuously. Also determines the retry interval in\nthe event of transient failures while the transform is searching or\nindexing. The minimum value is 1s and the maximum is 1h.',
          ),
        ),
        pivot: v.optional(
          v.pipe(
            TransformTypesPivotSchema,
            v.description(
              'The pivot method transforms the data by aggregating and grouping it.\nThese objects define the group by fields and the aggregation to reduce\nthe data.',
            ),
          ),
        ),
        source: v.optional(
          v.pipe(
            TransformTypesSourceSchema,
            v.description('The source of the data for the transform.'),
          ),
        ),
        settings: v.optional(
          v.pipe(
            TransformTypesSettingsSchema,
            v.description('Defines optional transform settings.'),
          ),
        ),
        sync: v.optional(
          v.pipe(
            TransformTypesSyncContainerSchema,
            v.description('Defines the properties transforms require to run continuously.'),
          ),
        ),
        retention_policy: v.optional(
          v.pipe(
            TransformTypesRetentionPolicyContainerSchema,
            v.description(
              'Defines a retention policy for the transform. Data that meets the defined\ncriteria is deleted from the destination index.',
            ),
          ),
        ),
        latest: v.optional(
          v.pipe(
            TransformTypesLatestSchema,
            v.description(
              'The latest method transforms the data by finding the latest document for\neach unique key.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_transform/:transform_id/_reset',
    sValidator('param', v.object({ transform_id: TypesIdSchema })),
    sValidator(
      'query',
      v.object({
        force: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_transform/:transform_id/_schedule_now',
    sValidator('param', v.object({ transform_id: TypesIdSchema })),
    sValidator(
      'query',
      v.object({
        timeout: v.optional(TypesDurationSchema, '30s'),
        defer: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_transform/set_upgrade_mode',
    sValidator(
      'query',
      v.object({
        enabled: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_transform/:transform_id/_start',
    sValidator('param', v.object({ transform_id: TypesIdSchema })),
    sValidator(
      'query',
      v.object({
        timeout: v.optional(TypesDurationSchema, '30s'),
        from: v.optional(v.string()),
        initial_delay: v.optional(TypesDurationSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_transform/:transform_id/_stop',
    sValidator('param', v.object({ transform_id: TypesNameSchema })),
    sValidator(
      'query',
      v.object({
        allow_no_match: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        force: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        timeout: v.optional(TypesDurationSchema, '30s'),
        wait_for_checkpoint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        wait_for_completion: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_transform/:transform_id/_update',
    sValidator('param', v.object({ transform_id: TypesIdSchema })),
    sValidator(
      'query',
      v.object({
        defer_validation: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    ),
    sValidator(
      'json',
      v.object({
        dest: v.optional(
          v.pipe(
            TransformTypesDestinationSchema,
            v.description('The destination for the transform.'),
          ),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('Free text description of the transform.')),
        ),
        frequency: v.pipe(
          v.optional(TypesDurationSchema, '1m'),
          v.description(
            'The interval between checks for changes in the source indices when the\ntransform is running continuously. Also determines the retry interval in\nthe event of transient failures while the transform is searching or\nindexing. The minimum value is 1s and the maximum is 1h.',
          ),
        ),
        _meta: v.optional(
          v.pipe(TypesMetadataSchema, v.description('Defines optional transform metadata.')),
        ),
        source: v.optional(
          v.pipe(
            TransformTypesSourceSchema,
            v.description('The source of the data for the transform.'),
          ),
        ),
        settings: v.optional(
          v.pipe(
            TransformTypesSettingsSchema,
            v.description('Defines optional transform settings.'),
          ),
        ),
        sync: v.optional(
          v.pipe(
            TransformTypesSyncContainerSchema,
            v.description('Defines the properties transforms require to run continuously.'),
          ),
        ),
        retention_policy: v.optional(
          v.pipe(
            v.union([TransformTypesRetentionPolicyContainerSchema, v.nullable(v.string())]),
            v.description(
              'Defines a retention policy for the transform. Data that meets the defined\ncriteria is deleted from the destination index.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_transform/_upgrade',
    sValidator(
      'query',
      v.object({
        dry_run: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
