import { Elysia, t } from 'elysia'
import {
  APIKeySchema,
  ActivitySchema,
  AssetSchema,
  AssigneeSchema,
  BasicAuthSchema,
  ChangedBySchema,
  CookiesSchema,
  CreatedBySchema,
  DefinitionSchema,
  EventSchema,
  EventContentSchema,
  FindingSchema,
  FindingBulkIdsSchema,
  FindingBulkRetestSchema,
  FindingBulkUpdateSchema,
  FindingUpdateSchema,
  FormLoginSchema,
  HeadersSchema,
  IntegrationFieldsSchema,
  IntegrationsSchema,
  JiraFindingSchema,
  JiraScopeSchema,
  KeySchema,
  ReporterSchema,
  RequestsSchema,
  ScanSchema,
  ScheduledSchema,
  SiteSchema,
  SlackSchema,
  StackSchema,
  TargetSchema,
  TargetSimpleSchema,
  UserSchema,
  WebhookSchema,
  WebhookListSchema,
  WhitelistSchema,
  BasicAuthUsernameSchema,
  ChangedSchema,
  ConnectedTargetSchema,
  CreatedSchema,
  DescSchema,
  EnabledSchema,
  EnvironmentSchema,
  EventObjectTypeSchema,
  EventOccurredAtSchema,
  EventTypeSchema,
  FindingCVSSScoreSchema,
  FindingCVSSVectorSchema,
  FindingInsertionPointSchema,
  FindingSeveritySchema,
  FindingStateSchema,
  FormLoginCheckPatternSchema,
  FormLoginUrlSchema,
  FrameworkNamesSchema,
  HasBasicAuthSchema,
  HasFormLoginSchema,
  HostSchema,
  IdSchema,
  IncludeSchema,
  JiraAllowJiraSchema,
  JiraAutoSyncSchema,
  JiraIssueIdSchema,
  JiraIssueTypeIdSchema,
  JiraPriorityMappingSchema,
  JiraProjectIdSchema,
  JiraSelectiveSyncSchema,
  JiraStatusMappingSchema,
  MethodSchema,
  NameSchema,
  PaginationCountSchema,
  PaginationLengthSchema,
  PaginationPageSchema,
  PaginationPageTotalSchema,
  PasswordSchema,
  RecurrenceSchema,
  ReportTypeSchema,
  ScanCompletedSchema,
  ScanDateTimeSchema,
  ScanProfileSchema,
  ScanStartedSchema,
  ScanStatusSchema,
  SiteHostSchema,
  SiteUrlSchema,
  TargetIdsSchema,
  TargetTypeSchema,
  TokenSchema,
  UserEmailSchema,
  UserIdSchema,
  UserIsActiveSchema,
  UserIsAdminSchema,
  UserIsBillingAdminSchema,
  UserNameSchema,
  UserTitleSchema,
  VerificationDateSchema,
  VerificationLastErrorSchema,
  VerificationMethodSchema,
  VerificationTokenSchema,
  VerificationTypeSchema,
  VerifiedSchema,
  WebhookApiVersionSchema,
  WebhookCheckCertSchema,
  WebhookURLSchema,
} from '../../components/schemas'
import { TargetsModel } from './model'

export const targets = new Elysia()
  .model({
    APIKey: APIKeySchema,
    Activity: ActivitySchema,
    Asset: AssetSchema,
    Assignee: AssigneeSchema,
    BasicAuth: BasicAuthSchema,
    ChangedBy: ChangedBySchema,
    Cookies: CookiesSchema,
    CreatedBy: CreatedBySchema,
    Definition: DefinitionSchema,
    Event: EventSchema,
    EventContent: EventContentSchema,
    Finding: FindingSchema,
    FindingBulkIds: FindingBulkIdsSchema,
    FindingBulkRetest: FindingBulkRetestSchema,
    FindingBulkUpdate: FindingBulkUpdateSchema,
    FindingUpdate: FindingUpdateSchema,
    FormLogin: FormLoginSchema,
    Headers: HeadersSchema,
    IntegrationFields: IntegrationFieldsSchema,
    Integrations: IntegrationsSchema,
    JiraFinding: JiraFindingSchema,
    JiraScope: JiraScopeSchema,
    Key: KeySchema,
    Reporter: ReporterSchema,
    Requests: RequestsSchema,
    Scan: ScanSchema,
    Scheduled: ScheduledSchema,
    Site: SiteSchema,
    Slack: SlackSchema,
    Stack: StackSchema,
    Target: TargetSchema,
    TargetSimple: TargetSimpleSchema,
    User: UserSchema,
    Webhook: WebhookSchema,
    WebhookList: WebhookListSchema,
    Whitelist: WhitelistSchema,
    BasicAuthUsername: BasicAuthUsernameSchema,
    Changed: ChangedSchema,
    ConnectedTarget: ConnectedTargetSchema,
    Created: CreatedSchema,
    Desc: DescSchema,
    Enabled: EnabledSchema,
    Environment: EnvironmentSchema,
    EventObjectType: EventObjectTypeSchema,
    EventOccurredAt: EventOccurredAtSchema,
    EventType: EventTypeSchema,
    FindingCVSSScore: FindingCVSSScoreSchema,
    FindingCVSSVector: FindingCVSSVectorSchema,
    FindingInsertionPoint: FindingInsertionPointSchema,
    FindingSeverity: FindingSeveritySchema,
    FindingState: FindingStateSchema,
    FormLoginCheckPattern: FormLoginCheckPatternSchema,
    FormLoginUrl: FormLoginUrlSchema,
    FrameworkNames: FrameworkNamesSchema,
    HasBasicAuth: HasBasicAuthSchema,
    HasFormLogin: HasFormLoginSchema,
    Host: HostSchema,
    Id: IdSchema,
    Include: IncludeSchema,
    JiraAllowJira: JiraAllowJiraSchema,
    JiraAutoSync: JiraAutoSyncSchema,
    JiraIssueId: JiraIssueIdSchema,
    JiraIssueTypeId: JiraIssueTypeIdSchema,
    JiraPriorityMapping: JiraPriorityMappingSchema,
    JiraProjectId: JiraProjectIdSchema,
    JiraSelectiveSync: JiraSelectiveSyncSchema,
    JiraStatusMapping: JiraStatusMappingSchema,
    Method: MethodSchema,
    Name: NameSchema,
    PaginationCount: PaginationCountSchema,
    PaginationLength: PaginationLengthSchema,
    PaginationPage: PaginationPageSchema,
    PaginationPageTotal: PaginationPageTotalSchema,
    Password: PasswordSchema,
    Recurrence: RecurrenceSchema,
    ReportType: ReportTypeSchema,
    ScanCompleted: ScanCompletedSchema,
    ScanDateTime: ScanDateTimeSchema,
    ScanProfile: ScanProfileSchema,
    ScanStarted: ScanStartedSchema,
    ScanStatus: ScanStatusSchema,
    SiteHost: SiteHostSchema,
    SiteUrl: SiteUrlSchema,
    TargetIds: TargetIdsSchema,
    TargetType: TargetTypeSchema,
    Token: TokenSchema,
    UserEmail: UserEmailSchema,
    UserId: UserIdSchema,
    UserIsActive: UserIsActiveSchema,
    UserIsAdmin: UserIsAdminSchema,
    UserIsBillingAdmin: UserIsBillingAdminSchema,
    UserName: UserNameSchema,
    UserTitle: UserTitleSchema,
    VerificationDate: VerificationDateSchema,
    VerificationLastError: VerificationLastErrorSchema,
    VerificationMethod: VerificationMethodSchema,
    VerificationToken: VerificationTokenSchema,
    VerificationType: VerificationTypeSchema,
    Verified: VerifiedSchema,
    WebhookApiVersion: WebhookApiVersionSchema,
    WebhookCheckCert: WebhookCheckCertSchema,
    WebhookURL: WebhookURLSchema,
  })
  .get('/targets', ({ query }) => { throw new Error('Not implemented') }, {
    query: TargetsModel.getTargetsQuery,
    response: {
      200: TargetsModel.getTargetsResponse200,
      401: TargetsModel.getTargetsResponse401,
      404: TargetsModel.getTargetsResponse404,
      500: TargetsModel.getTargetsResponse500,
    },
    detail: { tags: ['Targets'], summary: 'List targets', operationId: 'getTargets' },
  })
  .post('/targets', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Target',
    response: {
      201: 'Target',
      400: TargetsModel.postTargetsResponse400,
      401: TargetsModel.postTargetsResponse401,
      403: TargetsModel.postTargetsResponse403,
      500: TargetsModel.postTargetsResponse500,
    },
    detail: { tags: ['Targets'], summary: 'Create target', operationId: 'postTargets' },
  })
  .post('/targets/activate', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TargetIds',
    response: {
      200: 'TargetIds',
      400: TargetsModel.postTargetsActivateResponse400,
      401: TargetsModel.postTargetsActivateResponse401,
      403: TargetsModel.postTargetsActivateResponse403,
    },
    detail: { tags: ['Archive'], summary: 'Activate targets', operationId: 'postTargetsActivate' },
  })
  .get('/targets/all/average_fix_time', () => { throw new Error('Not implemented') }, {
    response: { 200: TargetsModel.getTargetsAllAverage_fix_timeResponse200 },
    detail: {
      tags: ['Statistics'],
      summary: 'Average fix time graph data (all targets)',
      operationId: 'getTargetsAllAverage_fix_time',
    },
  })
  .get('/targets/all/needs_attention_pie', () => { throw new Error('Not implemented') }, {
    response: { 200: TargetsModel.getTargetsAllNeeds_attention_pieResponse200 },
    detail: {
      tags: ['Statistics'],
      summary: 'Targets with open vulnerabilities pie chart data',
      operationId: 'getTargetsAllNeeds_attention_pie',
    },
  })
  .get('/targets/all/needs_attention_top', () => { throw new Error('Not implemented') }, {
    response: { 200: TargetsModel.getTargetsAllNeeds_attention_topResponse200 },
    detail: {
      tags: ['Statistics'],
      summary: 'Targets with open vulnerabilities',
      operationId: 'getTargetsAllNeeds_attention_top',
    },
  })
  .get('/targets/all/risk_trend', () => { throw new Error('Not implemented') }, {
    response: { 200: TargetsModel.getTargetsAllRisk_trendResponse200 },
    detail: {
      tags: ['Statistics'],
      summary: 'Risk trend graph data (all targets)',
      operationId: 'getTargetsAllRisk_trend',
    },
  })
  .get('/targets/all/scans', ({ query }) => { throw new Error('Not implemented') }, {
    query: TargetsModel.getTargetsAllScansQuery,
    response: {
      200: TargetsModel.getTargetsAllScansResponse200,
      401: TargetsModel.getTargetsAllScansResponse401,
    },
    detail: {
      tags: ['Scans'],
      summary: 'List scans for all targets',
      operationId: 'getTargetsAllScans',
    },
  })
  .get('/targets/all/scheduledscans/expanded', ({ query }) => { throw new Error('Not implemented') }, {
    query: TargetsModel.getTargetsAllScheduledscansExpandedQuery,
    response: {
      200: TargetsModel.getTargetsAllScheduledscansExpandedResponse200,
      404: TargetsModel.getTargetsAllScheduledscansExpandedResponse404,
    },
    detail: {
      tags: ['Scheduled'],
      summary: 'List scheduled scans for all targets expanding recurrence',
      operationId: 'getTargetsAllScheduledscansExpanded',
    },
  })
  .get('/targets/all/severity_trend', () => { throw new Error('Not implemented') }, {
    response: { 200: TargetsModel.getTargetsAllSeverity_trendResponse200 },
    detail: {
      tags: ['Statistics'],
      summary: 'Severity trend graph data (all targets)',
      operationId: 'getTargetsAllSeverity_trend',
    },
  })
  .get('/targets/all/top_vulns', () => { throw new Error('Not implemented') }, {
    response: { 200: TargetsModel.getTargetsAllTop_vulnsResponse200 },
    detail: {
      tags: ['Statistics'],
      summary: 'Top 5 vulnerabilities (all targets).',
      operationId: 'getTargetsAllTop_vulns',
    },
  })
  .post('/targets/archive', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TargetIds',
    response: {
      200: 'TargetIds',
      400: TargetsModel.postTargetsArchiveResponse400,
      401: TargetsModel.postTargetsArchiveResponse401,
      403: TargetsModel.postTargetsArchiveResponse403,
    },
    detail: { tags: ['Archive'], summary: 'Archive targets', operationId: 'postTargetsArchive' },
  })
  .post('/targets/archived', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TargetIds',
    response: {
      200: TargetsModel.postTargetsArchivedResponse200,
      400: TargetsModel.postTargetsArchivedResponse400,
      401: TargetsModel.postTargetsArchivedResponse401,
      403: TargetsModel.postTargetsArchivedResponse403,
    },
    detail: {
      tags: ['Archive'],
      summary: 'List archived targets',
      operationId: 'postTargetsArchived',
    },
  })
  .get('/targets/:target_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: TargetsModel.getTargetsByTarget_idParams,
    response: {
      200: 'Target',
      401: TargetsModel.getTargetsByTarget_idResponse401,
      404: TargetsModel.getTargetsByTarget_idResponse404,
      500: TargetsModel.getTargetsByTarget_idResponse500,
    },
    detail: { tags: ['Targets'], summary: 'Retrieve target', operationId: 'getTargetsByTarget_id' },
  })
  .put('/targets/:target_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TargetsModel.putTargetsByTarget_idParams,
    body: 'Target',
    response: {
      200: 'Target',
      400: TargetsModel.putTargetsByTarget_idResponse400,
      401: TargetsModel.putTargetsByTarget_idResponse401,
      403: TargetsModel.putTargetsByTarget_idResponse403,
      404: TargetsModel.putTargetsByTarget_idResponse404,
    },
    detail: { tags: ['Targets'], summary: 'Update target', operationId: 'putTargetsByTarget_id' },
  })
  .delete('/targets/:target_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: TargetsModel.deleteTargetsByTarget_idParams,
    response: {
      204: t.Void(),
      401: TargetsModel.deleteTargetsByTarget_idResponse401,
      403: TargetsModel.deleteTargetsByTarget_idResponse403,
      404: TargetsModel.deleteTargetsByTarget_idResponse404,
    },
    detail: {
      tags: ['Targets'],
      summary: 'Delete target',
      operationId: 'deleteTargetsByTarget_id',
    },
  })
  .patch('/targets/:target_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TargetsModel.patchTargetsByTarget_idParams,
    body: 'Target',
    response: {
      200: 'Target',
      400: TargetsModel.patchTargetsByTarget_idResponse400,
      401: TargetsModel.patchTargetsByTarget_idResponse401,
      403: TargetsModel.patchTargetsByTarget_idResponse403,
      404: TargetsModel.patchTargetsByTarget_idResponse404,
    },
    detail: {
      tags: ['Targets'],
      summary: 'Partial update target',
      operationId: 'patchTargetsByTarget_id',
    },
  })
  .get('/targets/:target_id/assets', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TargetsModel.getTargetsByTarget_idAssetsParams,
    query: TargetsModel.getTargetsByTarget_idAssetsQuery,
    response: {
      200: TargetsModel.getTargetsByTarget_idAssetsResponse200,
      401: TargetsModel.getTargetsByTarget_idAssetsResponse401,
      404: TargetsModel.getTargetsByTarget_idAssetsResponse404,
    },
    detail: {
      tags: ['Assets'],
      summary: "List target's assets",
      operationId: 'getTargetsByTarget_idAssets',
    },
  })
  .post('/targets/:target_id/assets', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TargetsModel.postTargetsByTarget_idAssetsParams,
    body: 'Asset',
    response: {
      201: 'Asset',
      400: TargetsModel.postTargetsByTarget_idAssetsResponse400,
      401: TargetsModel.postTargetsByTarget_idAssetsResponse401,
      403: TargetsModel.postTargetsByTarget_idAssetsResponse403,
      404: TargetsModel.postTargetsByTarget_idAssetsResponse404,
    },
    detail: {
      tags: ['Assets'],
      summary: 'Create new asset',
      operationId: 'postTargetsByTarget_idAssets',
    },
  })
  .get('/targets/:target_id/assets/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: TargetsModel.getTargetsByTarget_idAssetsByIdParams,
    response: {
      200: 'Asset',
      400: TargetsModel.getTargetsByTarget_idAssetsByIdResponse400,
      401: TargetsModel.getTargetsByTarget_idAssetsByIdResponse401,
      404: TargetsModel.getTargetsByTarget_idAssetsByIdResponse404,
    },
    detail: {
      tags: ['Assets'],
      summary: 'Retrieve asset',
      operationId: 'getTargetsByTarget_idAssetsById',
    },
  })
  .put('/targets/:target_id/assets/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TargetsModel.putTargetsByTarget_idAssetsByIdParams,
    body: 'Asset',
    response: {
      200: 'Asset',
      400: TargetsModel.putTargetsByTarget_idAssetsByIdResponse400,
      401: TargetsModel.putTargetsByTarget_idAssetsByIdResponse401,
      403: TargetsModel.putTargetsByTarget_idAssetsByIdResponse403,
      404: TargetsModel.putTargetsByTarget_idAssetsByIdResponse404,
    },
    detail: {
      tags: ['Assets'],
      summary: 'Update asset',
      operationId: 'putTargetsByTarget_idAssetsById',
    },
  })
  .delete('/targets/:target_id/assets/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: TargetsModel.deleteTargetsByTarget_idAssetsByIdParams,
    response: {
      204: t.Void(),
      401: TargetsModel.deleteTargetsByTarget_idAssetsByIdResponse401,
      403: TargetsModel.deleteTargetsByTarget_idAssetsByIdResponse403,
      404: TargetsModel.deleteTargetsByTarget_idAssetsByIdResponse404,
    },
    detail: {
      tags: ['Assets'],
      summary: 'Delete asset',
      operationId: 'deleteTargetsByTarget_idAssetsById',
    },
  })
  .patch('/targets/:target_id/assets/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TargetsModel.patchTargetsByTarget_idAssetsByIdParams,
    body: 'Asset',
    response: {
      200: 'Asset',
      400: TargetsModel.patchTargetsByTarget_idAssetsByIdResponse400,
      401: TargetsModel.patchTargetsByTarget_idAssetsByIdResponse401,
      403: TargetsModel.patchTargetsByTarget_idAssetsByIdResponse403,
      404: TargetsModel.patchTargetsByTarget_idAssetsByIdResponse404,
    },
    detail: {
      tags: ['Assets'],
      summary: 'Partial update assets',
      operationId: 'patchTargetsByTarget_idAssetsById',
    },
  })
  .post('/targets/:target_id/assets/:id/verify', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TargetsModel.postTargetsByTarget_idAssetsByIdVerifyParams,
    body: TargetsModel.postTargetsByTarget_idAssetsByIdVerifyBody,
    response: {
      200: TargetsModel.postTargetsByTarget_idAssetsByIdVerifyResponse200,
      400: TargetsModel.postTargetsByTarget_idAssetsByIdVerifyResponse400,
      401: TargetsModel.postTargetsByTarget_idAssetsByIdVerifyResponse401,
      403: TargetsModel.postTargetsByTarget_idAssetsByIdVerifyResponse403,
      404: TargetsModel.postTargetsByTarget_idAssetsByIdVerifyResponse404,
    },
    detail: {
      tags: ['Assets'],
      summary: 'Verify asset ownership',
      operationId: 'postTargetsByTarget_idAssetsByIdVerify',
    },
  })
  .get('/targets/:target_id/average_fix_time', ({ params }) => { throw new Error('Not implemented') }, {
    params: TargetsModel.getTargetsByTarget_idAverage_fix_timeParams,
    response: { 200: TargetsModel.getTargetsByTarget_idAverage_fix_timeResponse200 },
    detail: {
      tags: ['Statistics'],
      summary: 'Average vulnerability trend graph data',
      operationId: 'getTargetsByTarget_idAverage_fix_time',
    },
  })
  .get('/targets/:target_id/events', ({ params }) => { throw new Error('Not implemented') }, {
    params: TargetsModel.getTargetsByTarget_idEventsParams,
    response: {
      200: TargetsModel.getTargetsByTarget_idEventsResponse200,
      401: TargetsModel.getTargetsByTarget_idEventsResponse401,
      403: TargetsModel.getTargetsByTarget_idEventsResponse403,
      404: TargetsModel.getTargetsByTarget_idEventsResponse404,
    },
    detail: {
      tags: ['Events'],
      summary: 'List target events',
      operationId: 'getTargetsByTarget_idEvents',
    },
  })
  .get('/targets/:target_id/events/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: TargetsModel.getTargetsByTarget_idEventsByIdParams,
    response: {
      200: 'Event',
      401: TargetsModel.getTargetsByTarget_idEventsByIdResponse401,
      403: TargetsModel.getTargetsByTarget_idEventsByIdResponse403,
      404: TargetsModel.getTargetsByTarget_idEventsByIdResponse404,
    },
    detail: {
      tags: ['Events'],
      summary: 'Retrieve target event',
      operationId: 'getTargetsByTarget_idEventsById',
    },
  })
  .get('/targets/:target_id/findings', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TargetsModel.getTargetsByTarget_idFindingsParams,
    query: TargetsModel.getTargetsByTarget_idFindingsQuery,
    response: {
      200: TargetsModel.getTargetsByTarget_idFindingsResponse200,
      401: TargetsModel.getTargetsByTarget_idFindingsResponse401,
      404: TargetsModel.getTargetsByTarget_idFindingsResponse404,
    },
    detail: {
      tags: ['Findings'],
      summary: 'List target findings',
      operationId: 'getTargetsByTarget_idFindings',
    },
  })
  .post('/targets/:target_id/findings/bulk/report', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TargetsModel.postTargetsByTarget_idFindingsBulkReportParams,
    body: 'FindingBulkIds',
    response: {
      200: t.Void(),
      400: TargetsModel.postTargetsByTarget_idFindingsBulkReportResponse400,
      401: TargetsModel.postTargetsByTarget_idFindingsBulkReportResponse401,
      404: TargetsModel.postTargetsByTarget_idFindingsBulkReportResponse404,
    },
    detail: {
      tags: ['Findings'],
      summary: 'Finding report',
      operationId: 'postTargetsByTarget_idFindingsBulkReport',
    },
  })
  .post('/targets/:target_id/findings/bulk/retest', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TargetsModel.postTargetsByTarget_idFindingsBulkRetestParams,
    body: 'FindingBulkRetest',
    response: {
      200: t.Void(),
      400: TargetsModel.postTargetsByTarget_idFindingsBulkRetestResponse400,
      401: TargetsModel.postTargetsByTarget_idFindingsBulkRetestResponse401,
      404: TargetsModel.postTargetsByTarget_idFindingsBulkRetestResponse404,
    },
    detail: {
      tags: ['Findings'],
      summary: 'Bulk retest findings',
      operationId: 'postTargetsByTarget_idFindingsBulkRetest',
    },
  })
  .patch('/targets/:target_id/findings/bulk/update', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TargetsModel.patchTargetsByTarget_idFindingsBulkUpdateParams,
    body: 'FindingBulkUpdate',
    response: {
      200: t.Void(),
      400: TargetsModel.patchTargetsByTarget_idFindingsBulkUpdateResponse400,
      401: TargetsModel.patchTargetsByTarget_idFindingsBulkUpdateResponse401,
      404: TargetsModel.patchTargetsByTarget_idFindingsBulkUpdateResponse404,
    },
    detail: {
      tags: ['Findings'],
      summary: 'Bulk update findings',
      operationId: 'patchTargetsByTarget_idFindingsBulkUpdate',
    },
  })
  .get('/targets/:target_id/findings/report', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TargetsModel.getTargetsByTarget_idFindingsReportParams,
    query: TargetsModel.getTargetsByTarget_idFindingsReportQuery,
    response: {
      200: t.Void(),
      400: TargetsModel.getTargetsByTarget_idFindingsReportResponse400,
      401: TargetsModel.getTargetsByTarget_idFindingsReportResponse401,
      404: TargetsModel.getTargetsByTarget_idFindingsReportResponse404,
    },
    detail: {
      tags: ['Findings'],
      summary: 'Retrieve finding report PDF format',
      operationId: 'getTargetsByTarget_idFindingsReport',
    },
  })
  .get('/targets/:target_id/findings/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: TargetsModel.getTargetsByTarget_idFindingsByIdParams,
    response: {
      200: 'Finding',
      401: TargetsModel.getTargetsByTarget_idFindingsByIdResponse401,
      404: TargetsModel.getTargetsByTarget_idFindingsByIdResponse404,
    },
    detail: {
      tags: ['Findings'],
      summary: 'Retrieve finding',
      operationId: 'getTargetsByTarget_idFindingsById',
    },
  })
  .put('/targets/:target_id/findings/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TargetsModel.putTargetsByTarget_idFindingsByIdParams,
    body: 'FindingUpdate',
    response: {
      200: 'Finding',
      400: TargetsModel.putTargetsByTarget_idFindingsByIdResponse400,
      401: TargetsModel.putTargetsByTarget_idFindingsByIdResponse401,
      403: TargetsModel.putTargetsByTarget_idFindingsByIdResponse403,
      404: TargetsModel.putTargetsByTarget_idFindingsByIdResponse404,
    },
    detail: {
      tags: ['Findings'],
      summary: 'Update finding',
      operationId: 'putTargetsByTarget_idFindingsById',
    },
  })
  .patch('/targets/:target_id/findings/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TargetsModel.patchTargetsByTarget_idFindingsByIdParams,
    body: 'FindingUpdate',
    response: {
      200: 'Finding',
      400: TargetsModel.patchTargetsByTarget_idFindingsByIdResponse400,
      401: TargetsModel.patchTargetsByTarget_idFindingsByIdResponse401,
      403: TargetsModel.patchTargetsByTarget_idFindingsByIdResponse403,
      404: TargetsModel.patchTargetsByTarget_idFindingsByIdResponse404,
    },
    detail: {
      tags: ['Findings'],
      summary: 'Partial update finding',
      operationId: 'patchTargetsByTarget_idFindingsById',
    },
  })
  .get('/targets/:target_id/findings/:id/integrations/jira-cloud', ({ params }) => { throw new Error('Not implemented') }, {
    params: TargetsModel.getTargetsByTarget_idFindingsByIdIntegrationsJiraCloudParams,
    response: {
      200: 'JiraFinding',
      401: TargetsModel.getTargetsByTarget_idFindingsByIdIntegrationsJiraCloudResponse401,
      403: TargetsModel.getTargetsByTarget_idFindingsByIdIntegrationsJiraCloudResponse403,
    },
    detail: {
      tags: ['Jira Cloud Integration'],
      summary: 'Retrieve Jira Cloud finding configuration',
      operationId: 'getTargetsByTarget_idFindingsByIdIntegrationsJiraCloud',
    },
  })
  .put('/targets/:target_id/findings/:id/integrations/jira-cloud', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TargetsModel.putTargetsByTarget_idFindingsByIdIntegrationsJiraCloudParams,
    body: 'JiraFinding',
    response: {
      200: 'JiraFinding',
      401: TargetsModel.putTargetsByTarget_idFindingsByIdIntegrationsJiraCloudResponse401,
      403: TargetsModel.putTargetsByTarget_idFindingsByIdIntegrationsJiraCloudResponse403,
      404: TargetsModel.putTargetsByTarget_idFindingsByIdIntegrationsJiraCloudResponse404,
    },
    detail: {
      tags: ['Jira Cloud Integration'],
      summary: 'Update Jira Cloud finding configuration',
      operationId: 'putTargetsByTarget_idFindingsByIdIntegrationsJiraCloud',
    },
  })
  .patch('/targets/:target_id/findings/:id/integrations/jira-cloud', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TargetsModel.patchTargetsByTarget_idFindingsByIdIntegrationsJiraCloudParams,
    body: 'JiraFinding',
    response: {
      200: 'JiraFinding',
      401: TargetsModel.patchTargetsByTarget_idFindingsByIdIntegrationsJiraCloudResponse401,
      403: TargetsModel.patchTargetsByTarget_idFindingsByIdIntegrationsJiraCloudResponse403,
      404: TargetsModel.patchTargetsByTarget_idFindingsByIdIntegrationsJiraCloudResponse404,
    },
    detail: {
      tags: ['Jira Cloud Integration'],
      summary: 'Update Jira Cloud finding configuration',
      operationId: 'patchTargetsByTarget_idFindingsByIdIntegrationsJiraCloud',
    },
  })
  .get('/targets/:target_id/findings/:id/integrations/jira-server', ({ params }) => { throw new Error('Not implemented') }, {
    params: TargetsModel.getTargetsByTarget_idFindingsByIdIntegrationsJiraServerParams,
    response: {
      200: 'JiraFinding',
      401: TargetsModel.getTargetsByTarget_idFindingsByIdIntegrationsJiraServerResponse401,
      403: TargetsModel.getTargetsByTarget_idFindingsByIdIntegrationsJiraServerResponse403,
    },
    detail: {
      tags: ['Jira Server Integration'],
      summary: 'Retrieve Jira Server finding configuration',
      operationId: 'getTargetsByTarget_idFindingsByIdIntegrationsJiraServer',
    },
  })
  .put('/targets/:target_id/findings/:id/integrations/jira-server', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TargetsModel.putTargetsByTarget_idFindingsByIdIntegrationsJiraServerParams,
    body: 'JiraFinding',
    response: {
      200: 'JiraFinding',
      401: TargetsModel.putTargetsByTarget_idFindingsByIdIntegrationsJiraServerResponse401,
      403: TargetsModel.putTargetsByTarget_idFindingsByIdIntegrationsJiraServerResponse403,
      404: TargetsModel.putTargetsByTarget_idFindingsByIdIntegrationsJiraServerResponse404,
    },
    detail: {
      tags: ['Jira Server Integration'],
      summary: 'Update Jira Server finding configuration',
      operationId: 'putTargetsByTarget_idFindingsByIdIntegrationsJiraServer',
    },
  })
  .patch('/targets/:target_id/findings/:id/integrations/jira-server', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TargetsModel.patchTargetsByTarget_idFindingsByIdIntegrationsJiraServerParams,
    body: 'JiraFinding',
    response: {
      200: 'JiraFinding',
      401: TargetsModel.patchTargetsByTarget_idFindingsByIdIntegrationsJiraServerResponse401,
      403: TargetsModel.patchTargetsByTarget_idFindingsByIdIntegrationsJiraServerResponse403,
      404: TargetsModel.patchTargetsByTarget_idFindingsByIdIntegrationsJiraServerResponse404,
    },
    detail: {
      tags: ['Jira Server Integration'],
      summary: 'Update Jira Server finding configuration',
      operationId: 'patchTargetsByTarget_idFindingsByIdIntegrationsJiraServer',
    },
  })
  .get('/targets/:target_id/findings/:id/log', ({ params }) => { throw new Error('Not implemented') }, {
    params: TargetsModel.getTargetsByTarget_idFindingsByIdLogParams,
    response: {
      200: TargetsModel.getTargetsByTarget_idFindingsByIdLogResponse200,
      401: TargetsModel.getTargetsByTarget_idFindingsByIdLogResponse401,
      404: TargetsModel.getTargetsByTarget_idFindingsByIdLogResponse404,
    },
    detail: {
      tags: ['Findings'],
      summary: 'Finding activity log.',
      description: 'Finding activity log.',
      operationId: 'getTargetsByTarget_idFindingsByIdLog',
    },
  })
  .post('/targets/:target_id/findings/:id/retest', ({ params }) => { throw new Error('Not implemented') }, {
    params: TargetsModel.postTargetsByTarget_idFindingsByIdRetestParams,
    response: {
      201: 'Scan',
      401: TargetsModel.postTargetsByTarget_idFindingsByIdRetestResponse401,
      403: TargetsModel.postTargetsByTarget_idFindingsByIdRetestResponse403,
      404: TargetsModel.postTargetsByTarget_idFindingsByIdRetestResponse404,
    },
    detail: {
      tags: ['Findings'],
      summary: 'Retest finding',
      operationId: 'postTargetsByTarget_idFindingsByIdRetest',
    },
  })
  .get('/targets/:target_id/integrations', ({ params }) => { throw new Error('Not implemented') }, {
    params: TargetsModel.getTargetsByTarget_idIntegrationsParams,
    response: {
      200: 'Integrations',
      401: TargetsModel.getTargetsByTarget_idIntegrationsResponse401,
      403: TargetsModel.getTargetsByTarget_idIntegrationsResponse403,
    },
    detail: {
      tags: ['Integrations'],
      summary: 'Integrations available and installed for the target',
      operationId: 'getTargetsByTarget_idIntegrations',
    },
  })
  .get('/targets/:target_id/integrations/jira-cloud', ({ params }) => { throw new Error('Not implemented') }, {
    params: TargetsModel.getTargetsByTarget_idIntegrationsJiraCloudParams,
    response: {
      200: 'JiraScope',
      401: TargetsModel.getTargetsByTarget_idIntegrationsJiraCloudResponse401,
      403: TargetsModel.getTargetsByTarget_idIntegrationsJiraCloudResponse403,
    },
    detail: {
      tags: ['Jira Cloud Integration'],
      summary: 'Retrieve Jira Cloud Target configuration',
      operationId: 'getTargetsByTarget_idIntegrationsJiraCloud',
    },
  })
  .put('/targets/:target_id/integrations/jira-cloud', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TargetsModel.putTargetsByTarget_idIntegrationsJiraCloudParams,
    body: 'JiraScope',
    response: {
      200: 'JiraScope',
      401: TargetsModel.putTargetsByTarget_idIntegrationsJiraCloudResponse401,
      403: TargetsModel.putTargetsByTarget_idIntegrationsJiraCloudResponse403,
      404: TargetsModel.putTargetsByTarget_idIntegrationsJiraCloudResponse404,
    },
    detail: {
      tags: ['Jira Cloud Integration'],
      summary: 'Update Jira Cloud target configuration',
      operationId: 'putTargetsByTarget_idIntegrationsJiraCloud',
    },
  })
  .patch('/targets/:target_id/integrations/jira-cloud', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TargetsModel.patchTargetsByTarget_idIntegrationsJiraCloudParams,
    body: 'JiraScope',
    response: {
      200: 'JiraScope',
      401: TargetsModel.patchTargetsByTarget_idIntegrationsJiraCloudResponse401,
      403: TargetsModel.patchTargetsByTarget_idIntegrationsJiraCloudResponse403,
      404: TargetsModel.patchTargetsByTarget_idIntegrationsJiraCloudResponse404,
    },
    detail: {
      tags: ['Jira Cloud Integration'],
      summary: 'Update Jira Cloud target configuration',
      operationId: 'patchTargetsByTarget_idIntegrationsJiraCloud',
    },
  })
  .get('/targets/:target_id/integrations/jira-server', ({ params }) => { throw new Error('Not implemented') }, {
    params: TargetsModel.getTargetsByTarget_idIntegrationsJiraServerParams,
    response: {
      200: 'JiraScope',
      401: TargetsModel.getTargetsByTarget_idIntegrationsJiraServerResponse401,
      403: TargetsModel.getTargetsByTarget_idIntegrationsJiraServerResponse403,
    },
    detail: {
      tags: ['Jira Server Integration'],
      summary: 'Retrieve Jira Server Target configuration',
      operationId: 'getTargetsByTarget_idIntegrationsJiraServer',
    },
  })
  .put('/targets/:target_id/integrations/jira-server', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TargetsModel.putTargetsByTarget_idIntegrationsJiraServerParams,
    body: 'JiraScope',
    response: {
      200: 'JiraScope',
      401: TargetsModel.putTargetsByTarget_idIntegrationsJiraServerResponse401,
      403: TargetsModel.putTargetsByTarget_idIntegrationsJiraServerResponse403,
      404: TargetsModel.putTargetsByTarget_idIntegrationsJiraServerResponse404,
    },
    detail: {
      tags: ['Jira Server Integration'],
      summary: 'Update Jira Server target configuration',
      operationId: 'putTargetsByTarget_idIntegrationsJiraServer',
    },
  })
  .patch('/targets/:target_id/integrations/jira-server', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TargetsModel.patchTargetsByTarget_idIntegrationsJiraServerParams,
    body: 'JiraScope',
    response: {
      200: 'JiraScope',
      401: TargetsModel.patchTargetsByTarget_idIntegrationsJiraServerResponse401,
      403: TargetsModel.patchTargetsByTarget_idIntegrationsJiraServerResponse403,
      404: TargetsModel.patchTargetsByTarget_idIntegrationsJiraServerResponse404,
    },
    detail: {
      tags: ['Jira Server Integration'],
      summary: 'Update Jira Server target configuration',
      operationId: 'patchTargetsByTarget_idIntegrationsJiraServer',
    },
  })
  .get('/targets/:target_id/integrations/slack', ({ params }) => { throw new Error('Not implemented') }, {
    params: TargetsModel.getTargetsByTarget_idIntegrationsSlackParams,
    response: {
      200: 'Slack',
      401: TargetsModel.getTargetsByTarget_idIntegrationsSlackResponse401,
      403: TargetsModel.getTargetsByTarget_idIntegrationsSlackResponse403,
    },
    detail: {
      tags: ['Slack Integration'],
      summary: 'Retrieve slack integration data',
      operationId: 'getTargetsByTarget_idIntegrationsSlack',
    },
  })
  .put('/targets/:target_id/integrations/slack', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TargetsModel.putTargetsByTarget_idIntegrationsSlackParams,
    body: 'Slack',
    response: {
      200: 'Slack',
      401: TargetsModel.putTargetsByTarget_idIntegrationsSlackResponse401,
      403: TargetsModel.putTargetsByTarget_idIntegrationsSlackResponse403,
      404: TargetsModel.putTargetsByTarget_idIntegrationsSlackResponse404,
    },
    detail: {
      tags: ['Slack Integration'],
      summary: 'Update slack integration data',
      operationId: 'putTargetsByTarget_idIntegrationsSlack',
    },
  })
  .patch('/targets/:target_id/integrations/slack', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TargetsModel.patchTargetsByTarget_idIntegrationsSlackParams,
    body: 'Slack',
    response: {
      200: 'Slack',
      401: TargetsModel.patchTargetsByTarget_idIntegrationsSlackResponse401,
      403: TargetsModel.patchTargetsByTarget_idIntegrationsSlackResponse403,
      404: TargetsModel.patchTargetsByTarget_idIntegrationsSlackResponse404,
    },
    detail: {
      tags: ['Slack Integration'],
      summary: 'Update slack integration data',
      operationId: 'patchTargetsByTarget_idIntegrationsSlack',
    },
  })
  .get('/targets/:target_id/keys', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TargetsModel.getTargetsByTarget_idKeysParams,
    query: TargetsModel.getTargetsByTarget_idKeysQuery,
    response: {
      200: TargetsModel.getTargetsByTarget_idKeysResponse200,
      401: TargetsModel.getTargetsByTarget_idKeysResponse401,
      404: TargetsModel.getTargetsByTarget_idKeysResponse404,
    },
    detail: {
      tags: ['API Keys'],
      summary: 'List target specific API keys',
      operationId: 'getTargetsByTarget_idKeys',
    },
  })
  .post('/targets/:target_id/keys', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TargetsModel.postTargetsByTarget_idKeysParams,
    body: 'APIKey',
    response: {
      201: 'APIKey',
      400: TargetsModel.postTargetsByTarget_idKeysResponse400,
      401: TargetsModel.postTargetsByTarget_idKeysResponse401,
      403: TargetsModel.postTargetsByTarget_idKeysResponse403,
      404: TargetsModel.postTargetsByTarget_idKeysResponse404,
    },
    detail: {
      tags: ['API Keys'],
      summary: 'Create target API key',
      operationId: 'postTargetsByTarget_idKeys',
    },
  })
  .get('/targets/:target_id/keys/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: TargetsModel.getTargetsByTarget_idKeysByIdParams,
    response: {
      200: 'APIKey',
      403: TargetsModel.getTargetsByTarget_idKeysByIdResponse403,
      404: TargetsModel.getTargetsByTarget_idKeysByIdResponse404,
    },
    detail: {
      tags: ['API Keys'],
      summary: 'Retrieve target API key',
      operationId: 'getTargetsByTarget_idKeysById',
    },
  })
  .delete('/targets/:target_id/keys/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: TargetsModel.deleteTargetsByTarget_idKeysByIdParams,
    response: {
      204: t.Void(),
      403: TargetsModel.deleteTargetsByTarget_idKeysByIdResponse403,
      404: TargetsModel.deleteTargetsByTarget_idKeysByIdResponse404,
    },
    detail: {
      tags: ['API Keys'],
      summary: 'Delete target API key',
      operationId: 'deleteTargetsByTarget_idKeysById',
    },
  })
  .get('/targets/:target_id/risk_trend', ({ params }) => { throw new Error('Not implemented') }, {
    params: TargetsModel.getTargetsByTarget_idRisk_trendParams,
    response: { 200: TargetsModel.getTargetsByTarget_idRisk_trendResponse200 },
    detail: {
      tags: ['Statistics'],
      summary: 'Risk trend graph data',
      operationId: 'getTargetsByTarget_idRisk_trend',
    },
  })
  .post('/targets/:target_id/scan_now', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TargetsModel.postTargetsByTarget_idScan_nowParams,
    body: TargetsModel.postTargetsByTarget_idScan_nowBody,
    response: {
      200: 'Scan',
      400: TargetsModel.postTargetsByTarget_idScan_nowResponse400,
      401: TargetsModel.postTargetsByTarget_idScan_nowResponse401,
      403: TargetsModel.postTargetsByTarget_idScan_nowResponse403,
      404: TargetsModel.postTargetsByTarget_idScan_nowResponse404,
    },
    detail: {
      tags: ['Scans'],
      summary: 'Start a scan on the target',
      operationId: 'postTargetsByTarget_idScan_now',
    },
  })
  .get('/targets/:target_id/scans', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TargetsModel.getTargetsByTarget_idScansParams,
    query: TargetsModel.getTargetsByTarget_idScansQuery,
    response: {
      200: TargetsModel.getTargetsByTarget_idScansResponse200,
      401: TargetsModel.getTargetsByTarget_idScansResponse401,
      404: TargetsModel.getTargetsByTarget_idScansResponse404,
    },
    detail: { tags: ['Scans'], summary: 'List scans', operationId: 'getTargetsByTarget_idScans' },
  })
  .get('/targets/:target_id/scans/dates', ({ params }) => { throw new Error('Not implemented') }, {
    params: TargetsModel.getTargetsByTarget_idScansDatesParams,
    response: {
      200: TargetsModel.getTargetsByTarget_idScansDatesResponse200,
      401: TargetsModel.getTargetsByTarget_idScansDatesResponse401,
      404: TargetsModel.getTargetsByTarget_idScansDatesResponse404,
    },
    detail: {
      tags: ['Scans'],
      summary: 'Dates where scans have ocurred',
      operationId: 'getTargetsByTarget_idScansDates',
    },
  })
  .get('/targets/:target_id/scans/retrieve_page', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TargetsModel.getTargetsByTarget_idScansRetrieve_pageParams,
    query: TargetsModel.getTargetsByTarget_idScansRetrieve_pageQuery,
    response: {
      200: TargetsModel.getTargetsByTarget_idScansRetrieve_pageResponse200,
      400: TargetsModel.getTargetsByTarget_idScansRetrieve_pageResponse400,
      401: TargetsModel.getTargetsByTarget_idScansRetrieve_pageResponse401,
      404: TargetsModel.getTargetsByTarget_idScansRetrieve_pageResponse404,
    },
    detail: {
      tags: ['Scans'],
      summary: 'Scan page',
      description: 'Given a date return the page number',
      operationId: 'getTargetsByTarget_idScansRetrieve_page',
    },
  })
  .get('/targets/:target_id/scans/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: TargetsModel.getTargetsByTarget_idScansByIdParams,
    response: {
      200: 'Scan',
      401: TargetsModel.getTargetsByTarget_idScansByIdResponse401,
      404: TargetsModel.getTargetsByTarget_idScansByIdResponse404,
    },
    detail: {
      tags: ['Scans'],
      summary: 'Retrieve scan',
      operationId: 'getTargetsByTarget_idScansById',
    },
  })
  .post('/targets/:target_id/scans/:id/cancel', ({ params }) => { throw new Error('Not implemented') }, {
    params: TargetsModel.postTargetsByTarget_idScansByIdCancelParams,
    response: {
      200: 'Scan',
      401: TargetsModel.postTargetsByTarget_idScansByIdCancelResponse401,
      403: TargetsModel.postTargetsByTarget_idScansByIdCancelResponse403,
      404: TargetsModel.postTargetsByTarget_idScansByIdCancelResponse404,
    },
    detail: {
      tags: ['Scans'],
      summary: 'Cancel running scan',
      operationId: 'postTargetsByTarget_idScansByIdCancel',
    },
  })
  .get('/targets/:target_id/scans/:id/endpoints', ({ params }) => { throw new Error('Not implemented') }, {
    params: TargetsModel.getTargetsByTarget_idScansByIdEndpointsParams,
    response: {
      200: t.Void(),
      401: TargetsModel.getTargetsByTarget_idScansByIdEndpointsResponse401,
      404: TargetsModel.getTargetsByTarget_idScansByIdEndpointsResponse404,
    },
    detail: {
      tags: ['Scans'],
      summary: 'Scan endpoints file',
      operationId: 'getTargetsByTarget_idScansByIdEndpoints',
    },
  })
  .get('/targets/:target_id/scans/:id/report', ({ params }) => { throw new Error('Not implemented') }, {
    params: TargetsModel.getTargetsByTarget_idScansByIdReportParams,
    response: {
      200: t.Void(),
      401: TargetsModel.getTargetsByTarget_idScansByIdReportResponse401,
      404: TargetsModel.getTargetsByTarget_idScansByIdReportResponse404,
    },
    detail: {
      tags: ['Scans'],
      summary: 'Scan report PDF, using the report type specified for the target',
      operationId: 'getTargetsByTarget_idScansByIdReport',
    },
  })
  .get('/targets/:target_id/scans/:id/report/default', ({ params }) => { throw new Error('Not implemented') }, {
    params: TargetsModel.getTargetsByTarget_idScansByIdReportDefaultParams,
    response: {
      200: t.Void(),
      401: TargetsModel.getTargetsByTarget_idScansByIdReportDefaultResponse401,
      404: TargetsModel.getTargetsByTarget_idScansByIdReportDefaultResponse404,
    },
    detail: {
      tags: ['Scans'],
      summary: 'Scan report PDF, using the default report type',
      operationId: 'getTargetsByTarget_idScansByIdReportDefault',
    },
  })
  .get('/targets/:target_id/scans/:id/report/owasp', ({ params }) => { throw new Error('Not implemented') }, {
    params: TargetsModel.getTargetsByTarget_idScansByIdReportOwaspParams,
    response: {
      200: t.Void(),
      401: TargetsModel.getTargetsByTarget_idScansByIdReportOwaspResponse401,
      404: TargetsModel.getTargetsByTarget_idScansByIdReportOwaspResponse404,
    },
    detail: {
      tags: ['Scans'],
      summary: 'Scan report PDF, using the OWASP report type',
      operationId: 'getTargetsByTarget_idScansByIdReportOwasp',
    },
  })
  .get('/targets/:target_id/scans/:id/report/pci', ({ params }) => { throw new Error('Not implemented') }, {
    params: TargetsModel.getTargetsByTarget_idScansByIdReportPciParams,
    response: {
      200: t.Void(),
      401: TargetsModel.getTargetsByTarget_idScansByIdReportPciResponse401,
      404: TargetsModel.getTargetsByTarget_idScansByIdReportPciResponse404,
    },
    detail: {
      tags: ['Scans'],
      summary: 'Scan report PDF, using the PCI report type',
      operationId: 'getTargetsByTarget_idScansByIdReportPci',
    },
  })
  .get('/targets/:target_id/scheduledscans', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TargetsModel.getTargetsByTarget_idScheduledscansParams,
    query: TargetsModel.getTargetsByTarget_idScheduledscansQuery,
    response: {
      200: TargetsModel.getTargetsByTarget_idScheduledscansResponse200,
      401: TargetsModel.getTargetsByTarget_idScheduledscansResponse401,
      404: TargetsModel.getTargetsByTarget_idScheduledscansResponse404,
    },
    detail: {
      tags: ['Scheduled'],
      summary: 'List scheduled scans',
      operationId: 'getTargetsByTarget_idScheduledscans',
    },
  })
  .post('/targets/:target_id/scheduledscans', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TargetsModel.postTargetsByTarget_idScheduledscansParams,
    body: TargetsModel.postTargetsByTarget_idScheduledscansBody,
    response: {
      201: 'Scheduled',
      400: TargetsModel.postTargetsByTarget_idScheduledscansResponse400,
      401: TargetsModel.postTargetsByTarget_idScheduledscansResponse401,
      403: TargetsModel.postTargetsByTarget_idScheduledscansResponse403,
      404: TargetsModel.postTargetsByTarget_idScheduledscansResponse404,
    },
    detail: {
      tags: ['Scheduled'],
      summary: 'Create new scheduled scan',
      operationId: 'postTargetsByTarget_idScheduledscans',
    },
  })
  .get('/targets/:target_id/scheduledscans/expanded', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TargetsModel.getTargetsByTarget_idScheduledscansExpandedParams,
    query: TargetsModel.getTargetsByTarget_idScheduledscansExpandedQuery,
    response: {
      200: TargetsModel.getTargetsByTarget_idScheduledscansExpandedResponse200,
      404: TargetsModel.getTargetsByTarget_idScheduledscansExpandedResponse404,
    },
    detail: {
      tags: ['Scheduled'],
      summary: 'List scheduled scans expanding recurrence',
      operationId: 'getTargetsByTarget_idScheduledscansExpanded',
    },
  })
  .get('/targets/:target_id/scheduledscans/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: TargetsModel.getTargetsByTarget_idScheduledscansByIdParams,
    response: {
      200: 'Scheduled',
      401: TargetsModel.getTargetsByTarget_idScheduledscansByIdResponse401,
      404: TargetsModel.getTargetsByTarget_idScheduledscansByIdResponse404,
    },
    detail: {
      tags: ['Scheduled'],
      summary: 'Retrieve a scheduled scan',
      operationId: 'getTargetsByTarget_idScheduledscansById',
    },
  })
  .put('/targets/:target_id/scheduledscans/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TargetsModel.putTargetsByTarget_idScheduledscansByIdParams,
    body: TargetsModel.putTargetsByTarget_idScheduledscansByIdBody,
    response: {
      200: 'Scheduled',
      400: TargetsModel.putTargetsByTarget_idScheduledscansByIdResponse400,
      401: TargetsModel.putTargetsByTarget_idScheduledscansByIdResponse401,
      403: TargetsModel.putTargetsByTarget_idScheduledscansByIdResponse403,
      404: TargetsModel.putTargetsByTarget_idScheduledscansByIdResponse404,
    },
    detail: {
      tags: ['Scheduled'],
      summary: 'Update a scheduled scan',
      operationId: 'putTargetsByTarget_idScheduledscansById',
    },
  })
  .delete('/targets/:target_id/scheduledscans/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: TargetsModel.deleteTargetsByTarget_idScheduledscansByIdParams,
    response: {
      204: t.Void(),
      401: TargetsModel.deleteTargetsByTarget_idScheduledscansByIdResponse401,
      403: TargetsModel.deleteTargetsByTarget_idScheduledscansByIdResponse403,
    },
    detail: {
      tags: ['Scheduled'],
      summary: 'Delete',
      operationId: 'deleteTargetsByTarget_idScheduledscansById',
    },
  })
  .patch('/targets/:target_id/scheduledscans/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TargetsModel.patchTargetsByTarget_idScheduledscansByIdParams,
    body: TargetsModel.patchTargetsByTarget_idScheduledscansByIdBody,
    response: {
      200: 'Scheduled',
      400: TargetsModel.patchTargetsByTarget_idScheduledscansByIdResponse400,
      401: TargetsModel.patchTargetsByTarget_idScheduledscansByIdResponse401,
      403: TargetsModel.patchTargetsByTarget_idScheduledscansByIdResponse403,
      404: TargetsModel.patchTargetsByTarget_idScheduledscansByIdResponse404,
    },
    detail: {
      tags: ['Scheduled'],
      summary: 'Partial update',
      operationId: 'patchTargetsByTarget_idScheduledscansById',
    },
  })
  .get('/targets/:target_id/severity_trend', ({ params }) => { throw new Error('Not implemented') }, {
    params: TargetsModel.getTargetsByTarget_idSeverity_trendParams,
    response: { 200: TargetsModel.getTargetsByTarget_idSeverity_trendResponse200 },
    detail: {
      tags: ['Statistics'],
      summary: 'Severity trend graph data.',
      operationId: 'getTargetsByTarget_idSeverity_trend',
    },
  })
  .get('/targets/:target_id/site', ({ params }) => { throw new Error('Not implemented') }, {
    params: TargetsModel.getTargetsByTarget_idSiteParams,
    response: {
      200: 'Site',
      401: TargetsModel.getTargetsByTarget_idSiteResponse401,
      404: TargetsModel.getTargetsByTarget_idSiteResponse404,
    },
    detail: {
      tags: ['Site'],
      summary: "Retrieve target's site",
      operationId: 'getTargetsByTarget_idSite',
    },
  })
  .put('/targets/:target_id/site', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TargetsModel.putTargetsByTarget_idSiteParams,
    body: 'Site',
    response: {
      200: 'Site',
      400: TargetsModel.putTargetsByTarget_idSiteResponse400,
      401: TargetsModel.putTargetsByTarget_idSiteResponse401,
      403: TargetsModel.putTargetsByTarget_idSiteResponse403,
      404: TargetsModel.putTargetsByTarget_idSiteResponse404,
    },
    detail: {
      tags: ['Site'],
      summary: "Update target's site",
      description: 'Note that the URL can only be set once.',
      operationId: 'putTargetsByTarget_idSite',
    },
  })
  .patch('/targets/:target_id/site', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TargetsModel.patchTargetsByTarget_idSiteParams,
    body: 'Site',
    response: {
      200: 'Site',
      400: TargetsModel.patchTargetsByTarget_idSiteResponse400,
      401: TargetsModel.patchTargetsByTarget_idSiteResponse401,
      403: TargetsModel.patchTargetsByTarget_idSiteResponse403,
      404: TargetsModel.patchTargetsByTarget_idSiteResponse404,
    },
    detail: {
      tags: ['Site'],
      summary: "Partial update target's site",
      description: 'Note that the URL can only be set once.',
      operationId: 'patchTargetsByTarget_idSite',
    },
  })
  .post('/targets/:target_id/site/verify', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TargetsModel.postTargetsByTarget_idSiteVerifyParams,
    body: TargetsModel.postTargetsByTarget_idSiteVerifyBody,
    response: {
      200: TargetsModel.postTargetsByTarget_idSiteVerifyResponse200,
      400: TargetsModel.postTargetsByTarget_idSiteVerifyResponse400,
      401: TargetsModel.postTargetsByTarget_idSiteVerifyResponse401,
      403: TargetsModel.postTargetsByTarget_idSiteVerifyResponse403,
      404: TargetsModel.postTargetsByTarget_idSiteVerifyResponse404,
    },
    detail: {
      tags: ['Site'],
      summary: 'Verify site ownership',
      operationId: 'postTargetsByTarget_idSiteVerify',
    },
  })
  .get('/targets/:target_id/top_vulns', ({ params }) => { throw new Error('Not implemented') }, {
    params: TargetsModel.getTargetsByTarget_idTop_vulnsParams,
    response: { 200: TargetsModel.getTargetsByTarget_idTop_vulnsResponse200 },
    detail: {
      tags: ['Statistics'],
      summary: 'Top 5 vulnerabilities',
      operationId: 'getTargetsByTarget_idTop_vulns',
    },
  })
  .get('/targets/:target_id/webhooks', ({ params }) => { throw new Error('Not implemented') }, {
    params: TargetsModel.getTargetsByTarget_idWebhooksParams,
    response: {
      200: TargetsModel.getTargetsByTarget_idWebhooksResponse200,
      401: TargetsModel.getTargetsByTarget_idWebhooksResponse401,
      403: TargetsModel.getTargetsByTarget_idWebhooksResponse403,
    },
    detail: {
      tags: ['Events'],
      summary: 'List target webhooks',
      operationId: 'getTargetsByTarget_idWebhooks',
    },
  })
  .post('/targets/:target_id/webhooks', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TargetsModel.postTargetsByTarget_idWebhooksParams,
    body: 'Webhook',
    response: {
      201: 'Webhook',
      400: TargetsModel.postTargetsByTarget_idWebhooksResponse400,
      401: TargetsModel.postTargetsByTarget_idWebhooksResponse401,
      403: TargetsModel.postTargetsByTarget_idWebhooksResponse403,
      404: TargetsModel.postTargetsByTarget_idWebhooksResponse404,
    },
    detail: {
      tags: ['Events'],
      summary: 'Create new target webhook',
      operationId: 'postTargetsByTarget_idWebhooks',
    },
  })
  .get('/targets/:target_id/webhooks/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: TargetsModel.getTargetsByTarget_idWebhooksByIdParams,
    response: {
      200: 'Webhook',
      401: TargetsModel.getTargetsByTarget_idWebhooksByIdResponse401,
      403: TargetsModel.getTargetsByTarget_idWebhooksByIdResponse403,
    },
    detail: {
      tags: ['Events'],
      summary: 'Retrieve target webhook',
      operationId: 'getTargetsByTarget_idWebhooksById',
    },
  })
  .put('/targets/:target_id/webhooks/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TargetsModel.putTargetsByTarget_idWebhooksByIdParams,
    body: 'Webhook',
    response: {
      200: 'Webhook',
      400: TargetsModel.putTargetsByTarget_idWebhooksByIdResponse400,
      401: TargetsModel.putTargetsByTarget_idWebhooksByIdResponse401,
      403: TargetsModel.putTargetsByTarget_idWebhooksByIdResponse403,
      404: TargetsModel.putTargetsByTarget_idWebhooksByIdResponse404,
    },
    detail: {
      tags: ['Events'],
      summary: 'Update target webhook',
      operationId: 'putTargetsByTarget_idWebhooksById',
    },
  })
  .delete('/targets/:target_id/webhooks/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: TargetsModel.deleteTargetsByTarget_idWebhooksByIdParams,
    response: {
      204: t.Void(),
      401: TargetsModel.deleteTargetsByTarget_idWebhooksByIdResponse401,
      403: TargetsModel.deleteTargetsByTarget_idWebhooksByIdResponse403,
      404: TargetsModel.deleteTargetsByTarget_idWebhooksByIdResponse404,
    },
    detail: {
      tags: ['Events'],
      summary: 'Delete target webhook',
      operationId: 'deleteTargetsByTarget_idWebhooksById',
    },
  })
  .patch('/targets/:target_id/webhooks/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TargetsModel.patchTargetsByTarget_idWebhooksByIdParams,
    body: 'Webhook',
    response: {
      200: 'Webhook',
      400: TargetsModel.patchTargetsByTarget_idWebhooksByIdResponse400,
      401: TargetsModel.patchTargetsByTarget_idWebhooksByIdResponse401,
      403: TargetsModel.patchTargetsByTarget_idWebhooksByIdResponse403,
      404: TargetsModel.patchTargetsByTarget_idWebhooksByIdResponse404,
    },
    detail: {
      tags: ['Events'],
      summary: 'Partial update target webhook',
      operationId: 'patchTargetsByTarget_idWebhooksById',
    },
  })
