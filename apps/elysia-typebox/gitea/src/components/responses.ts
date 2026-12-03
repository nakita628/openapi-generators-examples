import { t } from 'elysia'
import {
  APIErrorSchema,
  AccessTokenSchema,
  ActionArtifactSchema,
  ActionArtifactsResponseSchema,
  ActionRunnerSchema,
  ActionRunnersResponseSchema,
  ActionTaskResponseSchema,
  ActionVariableSchema,
  ActionWorkflowJobSchema,
  ActionWorkflowJobsResponseSchema,
  ActionWorkflowRunSchema,
  ActionWorkflowRunsResponseSchema,
  ActionWorkflowSchema,
  ActivitySchema,
  AnnotatedTagSchema,
  AttachmentSchema,
  BadgeSchema,
  BranchProtectionSchema,
  BranchSchema,
  ChangedFileSchema,
  CodeSearchResultsSchema,
  CombinedStatusSchema,
  CommentSchema,
  CommitSchema,
  CommitStatusSchema,
  CompareSchema,
  ContentsExtResponseSchema,
  ContentsResponseSchema,
  CronSchema,
  CurrentAccessTokenSchema,
  DeployKeySchema,
  EmailSchema,
  FileDeleteResponseSchema,
  FileResponseSchema,
  FilesResponseSchema,
  GPGKeySchema,
  GeneralAPISettingsSchema,
  GeneralAttachmentSettingsSchema,
  GeneralRepoSettingsSchema,
  GeneralUISettingsSchema,
  GitBlobResponseSchema,
  GitHookSchema,
  GitTreeResponseSchema,
  GitignoreTemplateInfoSchema,
  HookDeliverySchema,
  HookSchema,
  IssueConfigSchema,
  IssueConfigValidationSchema,
  IssueDeadlineSchema,
  IssueSchema,
  IssueTemplateSchema,
  LabelSchema,
  LabelTemplateSchema,
  LicenseTemplateInfoSchema,
  LicensesTemplateListEntrySchema,
  MergeQueueEntrySchema,
  MergeUpstreamResponseSchema,
  MilestoneSchema,
  NewIssuePinsAllowedSchema,
  NoteSchema,
  NotificationCountSchema,
  NotificationThreadSchema,
  OAuth2ApplicationSchema,
  OrganizationPermissionsSchema,
  OrganizationSchema,
  PackageFileSchema,
  PackageSchema,
  ProjectColumnSchema,
  ProjectSchema,
  ProjectWorkflowSchema,
  PublicKeySchema,
  PullRequestSchema,
  PullReviewCommentSchema,
  PullReviewSchema,
  PushMirrorSchema,
  ReactionSchema,
  ReferenceSchema,
  ReleaseSchema,
  RepoCollaboratorPermissionSchema,
  RepositorySchema,
  RunDetailsSchema,
  SearchResultsSchema,
  SecretSchema,
  ServerVersionSchema,
  StopWatchSchema,
  TagProtectionSchema,
  TagSchema,
  TeamSchema,
  TimelineCommentSchema,
  TopicListResponseSchema,
  TopicNameSchema,
  TrackedTimeSchema,
  UserHeatmapDataSchema,
  UserSchema,
  UserSettingsSchema,
  WatchInfoSchema,
  WikiCommitListSchema,
  WikiPageMetaDataSchema,
  WikiPageSchema,
} from './schemas'

export const AccessTokenResponseSchema = AccessTokenSchema

export const AccessTokenListResponseSchema = t.Array(AccessTokenSchema)

export const ActionVariableResponseSchema = ActionVariableSchema

export const ActionWorkflowResponseSchema = ActionWorkflowSchema

export const ActionWorkflowListResponseSchema = ActionWorkflowResponseSchema

export const ActivityFeedsListResponseSchema = t.Array(ActivitySchema)

export const AnnotatedTagResponseSchema = AnnotatedTagSchema

export const ArtifactResponseSchema = ActionArtifactSchema

export const ArtifactsListResponseSchema = ActionArtifactsResponseSchema

export const AttachmentResponseSchema = AttachmentSchema

export const AttachmentListResponseSchema = t.Array(AttachmentSchema)

export const BadgeListResponseSchema = t.Array(BadgeSchema)

export const BranchResponseSchema = BranchSchema

export const BranchListResponseSchema = t.Array(BranchSchema)

export const BranchProtectionResponseSchema = BranchProtectionSchema

export const BranchProtectionListResponseSchema = t.Array(BranchProtectionSchema)

export const ChangedFileListResponseSchema = t.Array(ChangedFileSchema)

export const CodeSearchResultsResponseSchema = CodeSearchResultsSchema

export const CombinedStatusResponseSchema = CombinedStatusSchema

export const CommentResponseSchema = CommentSchema

export const CommentListResponseSchema = t.Array(CommentSchema)

export const CommitResponseSchema = CommitSchema

export const CommitListResponseSchema = t.Array(CommitSchema)

export const CommitStatusResponseSchema = CommitStatusSchema

export const CommitStatusListResponseSchema = t.Array(CommitStatusSchema)

export const CompareResponseSchema = CompareSchema

export const ContentsExtResponseResponseSchema = ContentsExtResponseSchema

export const ContentsListResponseResponseSchema = t.Array(ContentsResponseSchema)

export const ContentsResponseResponseSchema = ContentsResponseSchema

export const CronListResponseSchema = t.Array(CronSchema)

export const CurrentAccessTokenResponseSchema = CurrentAccessTokenSchema

export const DeployKeyResponseSchema = DeployKeySchema

export const DeployKeyListResponseSchema = t.Array(DeployKeySchema)

export const EmailListResponseSchema = t.Array(EmailSchema)

export const FileDeleteResponseResponseSchema = FileDeleteResponseSchema

export const FileResponseResponseSchema = FileResponseSchema

export const FilesResponseResponseSchema = FilesResponseSchema

export const GPGKeyResponseSchema = GPGKeySchema

export const GPGKeyListResponseSchema = t.Array(GPGKeySchema)

export const GeneralAPISettingsResponseSchema = GeneralAPISettingsSchema

export const GeneralAttachmentSettingsResponseSchema = GeneralAttachmentSettingsSchema

export const GeneralRepoSettingsResponseSchema = GeneralRepoSettingsSchema

export const GeneralUISettingsResponseSchema = GeneralUISettingsSchema

export const GitBlobResponseResponseSchema = GitBlobResponseSchema

export const GitHookResponseSchema = GitHookSchema

export const GitHookListResponseSchema = t.Array(GitHookSchema)

export const GitTreeResponseResponseSchema = GitTreeResponseSchema

export const GitignoreTemplateInfoResponseSchema = GitignoreTemplateInfoSchema

export const GitignoreTemplateListResponseSchema = t.Array(t.String())

export const HookResponseSchema = HookSchema

export const HookDeliveryResponseSchema = HookDeliverySchema

export const HookDeliveryListResponseSchema = t.Array(HookDeliverySchema)

export const HookListResponseSchema = t.Array(HookSchema)

export const IssueResponseSchema = IssueSchema

export const IssueDeadlineResponseSchema = IssueDeadlineSchema

export const IssueListResponseSchema = t.Array(IssueSchema)

export const IssueTemplatesResponseSchema = t.Array(IssueTemplateSchema)

export const LabelResponseSchema = LabelSchema

export const LabelListResponseSchema = t.Array(LabelSchema)

export const LabelTemplateInfoResponseSchema = t.Array(LabelTemplateSchema)

export const LabelTemplateListResponseSchema = t.Array(t.String())

export const LanguageStatisticsResponseSchema = t.Record(
  t.String(),
  t.Integer({ format: 'int64', maximum: 9007199254740991 }),
)

export const LicenseTemplateInfoResponseSchema = LicenseTemplateInfoSchema

export const LicenseTemplateListResponseSchema = t.Array(LicensesTemplateListEntrySchema)

export const LicensesListResponseSchema = t.Array(t.String())

export const MarkdownRenderResponseSchema = t.String()

export const MarkupRenderResponseSchema = t.String()

export const MergeQueueEntryResponseSchema = MergeQueueEntrySchema

export const MergeQueueEntryListResponseSchema = t.Array(MergeQueueEntrySchema)

export const MergeUpstreamResponseResponseSchema = MergeUpstreamResponseSchema

export const MilestoneResponseSchema = MilestoneSchema

export const MilestoneListResponseSchema = t.Array(MilestoneSchema)

export const NoteResponseSchema = NoteSchema

export const NotificationCountResponseSchema = NotificationCountSchema

export const NotificationThreadResponseSchema = NotificationThreadSchema

export const NotificationThreadListResponseSchema = t.Array(NotificationThreadSchema)

export const OAuth2ApplicationResponseSchema = OAuth2ApplicationSchema

export const OAuth2ApplicationListResponseSchema = t.Array(OAuth2ApplicationSchema)

export const OrganizationResponseSchema = OrganizationSchema

export const OrganizationListResponseSchema = t.Array(OrganizationSchema)

export const OrganizationPermissionsResponseSchema = OrganizationPermissionsSchema

export const PackageResponseSchema = PackageSchema

export const PackageFileListResponseSchema = t.Array(PackageFileSchema)

export const PackageListResponseSchema = t.Array(PackageSchema)

export const ProjectResponseSchema = ProjectSchema

export const ProjectColumnResponseSchema = ProjectColumnSchema

export const ProjectColumnListResponseSchema = t.Array(ProjectColumnSchema)

export const ProjectListResponseSchema = t.Array(ProjectSchema)

export const ProjectWorkflowResponseSchema = ProjectWorkflowSchema

export const ProjectWorkflowListResponseSchema = t.Array(ProjectWorkflowSchema)

export const PublicKeyResponseSchema = PublicKeySchema

export const PublicKeyListResponseSchema = t.Array(PublicKeySchema)

export const PullRequestResponseSchema = PullRequestSchema

export const PullRequestListResponseSchema = t.Array(PullRequestSchema)

export const PullReviewResponseSchema = PullReviewSchema

export const PullReviewCommentResponseSchema = PullReviewCommentSchema

export const PullReviewCommentListResponseSchema = t.Array(PullReviewCommentSchema)

export const PullReviewListResponseSchema = t.Array(PullReviewSchema)

export const PushMirrorResponseSchema = PushMirrorSchema

export const PushMirrorListResponseSchema = t.Array(PushMirrorSchema)

export const ReactionResponseSchema = ReactionSchema

export const ReactionListResponseSchema = t.Array(ReactionSchema)

export const ReferenceListResponseSchema = t.Array(ReferenceSchema)

export const RegistrationTokenResponseSchema = t.Void()

export const ReleaseResponseSchema = ReleaseSchema

export const ReleaseListResponseSchema = t.Array(ReleaseSchema)

export const RepoCollaboratorPermissionResponseSchema = RepoCollaboratorPermissionSchema

export const RepoIssueConfigResponseSchema = IssueConfigSchema

export const RepoIssueConfigValidationResponseSchema = IssueConfigValidationSchema

export const RepoNewIssuePinsAllowedResponseSchema = NewIssuePinsAllowedSchema

export const RepositoryResponseSchema = RepositorySchema

export const RepositoryListResponseSchema = t.Array(RepositorySchema)

export const RunDetailsResponseSchema = RunDetailsSchema

export const RunnerResponseSchema = ActionRunnerSchema

export const RunnerListResponseSchema = ActionRunnersResponseSchema

export const SearchResultsResponseSchema = SearchResultsSchema

export const SecretListResponseSchema = t.Array(SecretSchema)

export const ServerVersionResponseSchema = ServerVersionSchema

export const StopWatchListResponseSchema = t.Array(StopWatchSchema)

export const TagResponseSchema = TagSchema

export const TagListResponseSchema = t.Array(TagSchema)

export const TagProtectionResponseSchema = TagProtectionSchema

export const TagProtectionListResponseSchema = t.Array(TagProtectionSchema)

export const TasksListResponseSchema = ActionTaskResponseSchema

export const TeamResponseSchema = TeamSchema

export const TeamListResponseSchema = t.Array(TeamSchema)

export const TimelineListResponseSchema = t.Array(TimelineCommentSchema)

export const TopicListResponseResponseSchema = TopicListResponseSchema

export const TopicNamesResponseSchema = TopicNameSchema

export const TrackedTimeResponseSchema = TrackedTimeSchema

export const TrackedTimeListResponseSchema = t.Array(TrackedTimeSchema)

export const UserResponseSchema = UserSchema

export const UserHeatmapDataResponseSchema = t.Array(UserHeatmapDataSchema)

export const UserListResponseSchema = t.Array(UserSchema)

export const UserSettingsResponseSchema = UserSettingsSchema

export const VariableListResponseSchema = t.Array(ActionVariableSchema)

export const WatchInfoResponseSchema = WatchInfoSchema

export const WikiCommitListResponseSchema = WikiCommitListSchema

export const WikiPageResponseSchema = WikiPageSchema

export const WikiPageListResponseSchema = t.Array(WikiPageMetaDataSchema)

export const WorkflowJobResponseSchema = ActionWorkflowJobSchema

export const WorkflowJobsListResponseSchema = ActionWorkflowJobsResponseSchema

export const WorkflowRunResponseSchema = ActionWorkflowRunSchema

export const WorkflowRunsListResponseSchema = ActionWorkflowRunsResponseSchema

export const EmptyResponseSchema = t.Void()

export const ErrorResponseSchema = APIErrorSchema

export const StringResponseSchema = t.String()
