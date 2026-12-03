import { t } from 'elysia'
import {
  AdapterSchema,
  ApplicationsAPIResponseSchema,
  FiltersAPIResponseSchema,
  GrafanaBoardSchema,
  GrafanaSchema,
  K8SConfigSchema,
  K8SContextSchema,
  MesheryApplicationSchema,
  MesheryFilterSchema,
  MesheryPatternSchema,
  PatternsAPIResponseSchema,
  PerformanceProfileSchema,
  PerformanceProfilesAPIResponseSchema,
  PerformanceResultsAPIResponseSchema,
  PerformanceSpecSchema,
  PerformanceTestConfigSchema,
  PreferenceSchema,
  PrometheusSchema,
  ProviderPropertiesSchema,
  ScheduleSchema,
  SchedulesAPIResponseSchema,
  ServiceSchema,
  VersionSchema,
} from './schemas'

export const ApplicationFilesResponseWrapperResponseSchema = MesheryApplicationSchema

export const GrafanaBoardsResponseWrapperResponseSchema = t.Array(GrafanaBoardSchema)

export const GrafanaConfigResponseWrapperResponseSchema = GrafanaSchema

export const K8sConfigRespWrapperResponseSchema = K8SConfigSchema

export const K8sContextsRespWrapperResponseSchema = t.Array(K8SContextSchema)

export const ListProvidersRespWrapperResponseSchema = t.Record(t.String(), ProviderPropertiesSchema)

export const LoadTestPreferencesWrapperResponseSchema = PerformanceTestConfigSchema

export const MesheryAdaptersRespWrapperResponseSchema = t.Array(AdapterSchema)

export const MesheryApplicationResponseWrapperResponseSchema = MesheryApplicationSchema

export const MesheryApplicationsResponseWrapperResponseSchema = ApplicationsAPIResponseSchema

export const MesheryFilterResponseWrapperResponseSchema = MesheryFilterSchema

export const MesheryFiltersResponseWrapperResponseSchema = FiltersAPIResponseSchema

export const MesheryPatternResponseWrapperResponseSchema = MesheryPatternSchema

export const MesheryPatternsResponseWrapperResponseSchema = PatternsAPIResponseSchema

export const MesheryVersionRespWrapperResponseSchema = VersionSchema

export const NoContentWrapperResponseSchema = t.Void()

export const PerfSingleResultRespWrapperResponseSchema = PerformanceSpecSchema

export const PerfTestPrefsRespWrapperResponseSchema = PreferenceSchema

export const PerformanceProfileResponseWrapperResponseSchema = PerformanceProfileSchema

export const PerformanceProfilesResponseWrapperResponseSchema = PerformanceProfilesAPIResponseSchema

export const PerformanceResultsResponseWrapperResponseSchema = PerformanceResultsAPIResponseSchema

export const PrometheusBoardImportRespWrapperResponseSchema = GrafanaBoardSchema

export const PrometheusConfigResponseWrapperResponseSchema = PrometheusSchema

export const PrometheusStaticBoardRespWrapperResponseSchema = t.Record(
  t.String(),
  GrafanaBoardSchema,
)

export const SchedulesResponseWrapperResponseSchema = SchedulesAPIResponseSchema

export const SingleScheduleResponseWrapperResponseSchema = ScheduleSchema

export const SystemAdaptersRespWrapperResponseSchema = t.Array(AdapterSchema)

export const UserLoadTestPrefsRespWrapperResponseSchema = PreferenceSchema

export const V1ServicesMapResponseWrapperResponseSchema = t.Record(
  t.String(),
  t.Array(ServiceSchema),
)
