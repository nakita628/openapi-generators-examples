import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  GlobalReindexSourceSchema,
  IndicesTypesIndexStateSchema,
  MlTypesTransformAuthorizationSchema,
  TransformGetNodeStatsTransformNodeFullStatsSchema,
  TransformGetTransformStatsTransformStatsSchema,
  TransformGetTransformTransformSummarySchema,
  TransformTypesDestinationSchema,
  TransformTypesLatestSchema,
  TransformTypesPivotSchema,
  TransformTypesRetentionPolicyContainerSchema,
  TransformTypesSettingsSchema,
  TransformTypesSourceSchema,
  TransformTypesSyncContainerSchema,
  TypesAcknowledgedResponseBaseSchema,
  TypesDurationSchema,
  TypesIdSchema,
  TypesMetadataSchema,
  TypesNameSchema,
  TypesNamesSchema,
  TypesVersionStringSchema,
} from '../components'

const t = initTRPC.create()

export const transformRouter = t.router({
  getTransformTransformId: t.procedure
    .input(
      type({
        transform_id: TypesNamesSchema,
        'allow_no_match?': 'boolean',
        'from?': 'number',
        'size?': 'number',
        'exclude_generated?': 'boolean',
      }),
    )
    .output(
      type({
        count: 'number',
        transforms: type(TransformGetTransformTransformSummarySchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTransformTransformId: t.procedure
    .input(
      type({
        transform_id: TypesIdSchema,
        'defer_validation?': 'boolean',
        'timeout?': TypesDurationSchema,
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
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTransformTransformId: t.procedure
    .input(
      type({
        transform_id: TypesIdSchema,
        'force?': 'boolean',
        'delete_dest_index?': 'boolean',
        'timeout?': TypesDurationSchema,
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTransformNodeStats: t.procedure
    .output(TransformGetNodeStatsTransformNodeFullStatsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTransform: t.procedure
    .input(
      type({
        'allow_no_match?': 'boolean',
        'from?': 'number',
        'size?': 'number',
        'exclude_generated?': 'boolean',
      }),
    )
    .output(
      type({
        count: 'number',
        transforms: type(TransformGetTransformTransformSummarySchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTransformTransformIdStats: t.procedure
    .input(
      type({
        transform_id: TypesNamesSchema,
        'allow_no_match?': 'boolean',
        'basic?': 'boolean',
        'from?': 'number',
        'size?': 'number',
        'timeout?': TypesDurationSchema,
      }),
    )
    .output(
      type({
        count: 'number',
        transforms: type(TransformGetTransformStatsTransformStatsSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTransformTransformIdPreview: t.procedure
    .input(
      type({
        transform_id: TypesIdSchema,
        'timeout?': TypesDurationSchema,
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
    )
    .output(
      type({ generated_dest_index: IndicesTypesIndexStateSchema, preview: type(type({})).array() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransformTransformIdPreview: t.procedure
    .input(
      type({
        transform_id: TypesIdSchema,
        'timeout?': TypesDurationSchema,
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
    )
    .output(
      type({ generated_dest_index: IndicesTypesIndexStateSchema, preview: type(type({})).array() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTransformPreview: t.procedure
    .input(
      type({
        'timeout?': TypesDurationSchema,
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
    )
    .output(
      type({ generated_dest_index: IndicesTypesIndexStateSchema, preview: type(type({})).array() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransformPreview: t.procedure
    .input(
      type({
        'timeout?': TypesDurationSchema,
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
    )
    .output(
      type({ generated_dest_index: IndicesTypesIndexStateSchema, preview: type(type({})).array() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransformTransformIdReset: t.procedure
    .input(
      type({ transform_id: TypesIdSchema, 'force?': 'boolean', 'timeout?': TypesDurationSchema }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransformTransformIdScheduleNow: t.procedure
    .input(
      type({ transform_id: TypesIdSchema, 'timeout?': TypesDurationSchema, 'defer?': 'boolean' }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransformSetUpgradeMode: t.procedure
    .input(type({ 'enabled?': 'boolean', 'timeout?': TypesDurationSchema }))
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransformTransformIdStart: t.procedure
    .input(
      type({
        transform_id: TypesIdSchema,
        'timeout?': TypesDurationSchema,
        'from?': 'string',
        'initial_delay?': TypesDurationSchema,
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransformTransformIdStop: t.procedure
    .input(
      type({
        transform_id: TypesNameSchema,
        'allow_no_match?': 'boolean',
        'force?': 'boolean',
        'timeout?': TypesDurationSchema,
        'wait_for_checkpoint?': 'boolean',
        'wait_for_completion?': 'boolean',
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransformTransformIdUpdate: t.procedure
    .input(
      type({
        transform_id: TypesIdSchema,
        'defer_validation?': 'boolean',
        'timeout?': TypesDurationSchema,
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
    )
    .output(
      type({
        'authorization?': MlTypesTransformAuthorizationSchema,
        create_time: 'number',
        'description?': 'string',
        dest: TransformTypesDestinationSchema,
        'frequency?': TypesDurationSchema,
        id: TypesIdSchema,
        'latest?': TransformTypesLatestSchema,
        'pivot?': TransformTypesPivotSchema,
        'retention_policy?': TransformTypesRetentionPolicyContainerSchema,
        settings: TransformTypesSettingsSchema,
        source: GlobalReindexSourceSchema,
        'sync?': TransformTypesSyncContainerSchema,
        version: TypesVersionStringSchema,
        '_meta?': TypesMetadataSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransformUpgrade: t.procedure
    .input(type({ 'dry_run?': 'boolean', 'timeout?': TypesDurationSchema }))
    .output(
      type({
        needs_update: type('number').describe('The number of transforms that need to be upgraded.'),
        no_action: type('number').describe(
          'The number of transforms that don’t require upgrading.',
        ),
        updated: type('number').describe('The number of transforms that have been upgraded.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
