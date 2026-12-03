import { t } from 'elysia'
import { RunnableTypeSchema } from './schemas'

export const GetDraftParamsSchema = t.Boolean()

export const IncludeDraftOnlyParamsSchema = t.Boolean()

export const IdParamsSchema = t.String()

export const KeyParamsSchema = t.String()

export const DangerouslyRevealSecretsParamsSchema = t.Boolean()

export const WorkspaceIdParamsSchema = t.String()

export const SkipCiTestsParamsSchema = t.Boolean()

export const TablePreviewS3ResourcePathParamsSchema = t.String()

export const TablePreviewCsvHasHeaderParamsSchema = t.Boolean()

export const TablePreviewFiltersParamsSchema = t.String()

export const HubPublishFolderParamsSchema = t.String()

export const PublicationNameParamsSchema = t.String()

export const VersionIdParamsSchema = t.Number()

export const TokenParamsSchema = t.String()

export const AccountIdParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const ClientNameParamsSchema = t.String()

export const ScriptPathParamsSchema = t.String()

export const ScriptHashParamsSchema = t.String()

export const JobIdParamsSchema = t.String({ format: 'uuid' })

export const PathParamsSchema = t.String()

export const GcpProjectIdParamsSchema = t.String()

export const S3SigParamsSchema = t.String()

export const S3ExpParamsSchema = t.String()

export const CustomPathParamsSchema = t.String()

export const SdkConsentParamsSchema = t.Boolean()

export const PathIdParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const PathVersionParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const NameParamsSchema = t.String()

export const PageParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const PerPageParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const JobTriggerKindParamsSchema = t.String()

export const OrderDescParamsSchema = t.Boolean()

export const CreatedByParamsSchema = t.String()

export const LabelParamsSchema = t.String()

export const WorkerParamsSchema = t.String()

export const ParentJobParamsSchema = t.String({ format: 'uuid' })

export const WorkerTagParamsSchema = t.String()

export const CacheTtlParamsSchema = t.String()

export const RunRetryParamsSchema = t.String()

export const NewJobIdParamsSchema = t.String({ format: 'uuid' })

export const IncludeHeaderParamsSchema = t.String()

export const QueueLimitParamsSchema = t.String()

export const SkipPreprocessorParamsSchema = t.Boolean()

export const PayloadParamsSchema = t.String()

export const ScriptStartPathParamsSchema = t.String()

export const SchedulePathParamsSchema = t.String()

export const TriggerPathParamsSchema = t.String()

export const ScriptExactPathParamsSchema = t.String()

export const ScriptExactHashParamsSchema = t.String()

export const CreatedBeforeParamsSchema = t.Date()

export const CreatedAfterParamsSchema = t.Date()

export const StartedBeforeParamsSchema = t.Date()

export const StartedAfterParamsSchema = t.Date()

export const BeforeParamsSchema = t.Date()

export const CompletedBeforeParamsSchema = t.Date()

export const CompletedAfterParamsSchema = t.Date()

export const CreatedAfterQueueParamsSchema = t.Date()

export const CreatedBeforeQueueParamsSchema = t.Date()

export const SuccessParamsSchema = t.Boolean()

export const ScheduledForBeforeNowParamsSchema = t.Boolean()

export const SuspendedParamsSchema = t.Boolean()

export const RunningParamsSchema = t.Boolean()

export const AllowWildcardsParamsSchema = t.Boolean()

export const ArgsFilterParamsSchema = t.String()

export const TagParamsSchema = t.String()

export const ResultFilterParamsSchema = t.String()

export const AfterParamsSchema = t.Date()

export const UsernameParamsSchema = t.String()

export const OperationParamsSchema = t.String()

export const ResourceNameParamsSchema = t.String()

export const ActionKindParamsSchema = t.UnionEnum(['Create', 'Update', 'Delete', 'Execute'], {
  default: undefined,
})

export const JobKindsParamsSchema = t.String()

export const RunnableIdParamsSchema = t.String()

export const RunnableTypeQueryParamsSchema = RunnableTypeSchema

export const InputIdParamsSchema = t.String()

export const GetStartedParamsSchema = t.Boolean()

export const ConcurrencyIdParamsSchema = t.String()

export const RunnableKindParamsSchema = t.UnionEnum(['script', 'flow'], { default: undefined })
