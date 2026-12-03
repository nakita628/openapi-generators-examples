import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  TypesDurationSchema,
  XpackInfoBuildInformationSchema,
  XpackInfoFeaturesSchema,
  XpackInfoMinimalLicenseInformationSchema,
  XpackInfoXPackCategorySchema,
  XpackUsageAnalyticsSchema,
  XpackUsageArchiveSchema,
  XpackUsageBaseSchema,
  XpackUsageCcrSchema,
  XpackUsageDataStreamLifecycleUsageSchema,
  XpackUsageDataStreamsSchema,
  XpackUsageDataTiersSchema,
  XpackUsageEqlSchema,
  XpackUsageEsqlSchema,
  XpackUsageFlattenedSchema,
  XpackUsageGpuVectorIndexingSchema,
  XpackUsageHealthStatisticsSchema,
  XpackUsageIlmSchema,
  XpackUsageIndexModeUsageSchema,
  XpackUsageLoggingSchema,
  XpackUsageMachineLearningSchema,
  XpackUsageMonitoringSchema,
  XpackUsageRuntimeFieldTypesSchema,
  XpackUsageSearchableSnapshotsSchema,
  XpackUsageSecuritySchema,
  XpackUsageSlmSchema,
  XpackUsageSqlSchema,
  XpackUsageVectorDbColumnarSchema,
  XpackUsageVectorDbDocumentSchema,
  XpackUsageVectorSchema,
  XpackUsageWatcherSchema,
} from '../components'

const t = initTRPC.create()

export const xpackRouter = t.router({
  getXpack: t.procedure
    .input(
      type({
        'categories?': type(XpackInfoXPackCategorySchema).array(),
        'accept_enterprise?': 'boolean',
        'human?': 'boolean',
      }),
    )
    .output(
      type({
        build: XpackInfoBuildInformationSchema,
        features: XpackInfoFeaturesSchema,
        license: XpackInfoMinimalLicenseInformationSchema,
        tagline: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getXpackUsage: t.procedure
    .input(type({ 'master_timeout?': TypesDurationSchema }))
    .output(
      type({
        aggregate_metric: XpackUsageBaseSchema,
        analytics: XpackUsageAnalyticsSchema,
        archive: XpackUsageArchiveSchema,
        watcher: XpackUsageWatcherSchema,
        ccr: XpackUsageCcrSchema,
        'columnar?': XpackUsageIndexModeUsageSchema.describe(
          'Usage of the indices with `index.mode` set to `columnar`.',
        ),
        'data_frame?': XpackUsageBaseSchema,
        'data_science?': XpackUsageBaseSchema,
        'data_lifecycle?': XpackUsageDataStreamLifecycleUsageSchema,
        'data_streams?': XpackUsageDataStreamsSchema,
        data_tiers: XpackUsageDataTiersSchema,
        'enrich?': XpackUsageBaseSchema,
        eql: XpackUsageEqlSchema,
        esql: XpackUsageEsqlSchema,
        'flattened?': XpackUsageFlattenedSchema,
        graph: XpackUsageBaseSchema,
        'gpu_vector_indexing?': XpackUsageGpuVectorIndexingSchema,
        'health_api?': XpackUsageHealthStatisticsSchema,
        ilm: XpackUsageIlmSchema,
        'logging?': XpackUsageLoggingSchema,
        'logsdb_columnar?': XpackUsageIndexModeUsageSchema.describe(
          'Usage of the indices with `index.mode` set to `logsdb_columnar`.',
        ),
        logstash: XpackUsageBaseSchema,
        ml: XpackUsageMachineLearningSchema,
        monitoring: XpackUsageMonitoringSchema,
        rollup: XpackUsageBaseSchema,
        'runtime_fields?': XpackUsageRuntimeFieldTypesSchema,
        spatial: XpackUsageBaseSchema,
        searchable_snapshots: XpackUsageSearchableSnapshotsSchema,
        security: XpackUsageSecuritySchema,
        slm: XpackUsageSlmSchema,
        sql: XpackUsageSqlSchema,
        transform: XpackUsageBaseSchema,
        'vectors?': XpackUsageVectorSchema,
        'vectordb_document?': XpackUsageVectorDbDocumentSchema,
        'vectordb_columnar?': XpackUsageVectorDbColumnarSchema.describe(
          'The `vectordb_columnar` index mode is behind a feature flag.\nWithout the flag, this section is still returned, disabled and with zero counts.',
        ),
        voting_only: XpackUsageBaseSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
