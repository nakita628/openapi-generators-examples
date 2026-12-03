import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  APIKeySchema,
  ActivitySchema,
  AssetSchema,
  AssigneeSchema,
  BasicAuthSchema,
  ChangedBySchema,
  ChangedSchema,
  ConnectedTargetSchema,
  CookiesSchema,
  DefinitionSchema,
  DescSchema,
  EnabledSchema,
  EnvironmentSchema,
  EventSchema,
  FindingBulkRetestSchema,
  FindingBulkUpdateSchema,
  FindingCVSSScoreSchema,
  FindingCVSSVectorSchema,
  FindingInsertionPointSchema,
  FindingSchema,
  FindingSeveritySchema,
  FindingStateSchema,
  FormLoginCheckPatternSchema,
  FormLoginSchema,
  FormLoginUrlSchema,
  HasBasicAuthSchema,
  HasFormLoginSchema,
  HeadersSchema,
  HostSchema,
  IdSchema,
  IncludeSchema,
  IntegrationsSchema,
  JiraAllowJiraSchema,
  JiraAutoSyncSchema,
  JiraFindingSchema,
  JiraIssueIdSchema,
  JiraIssueTypeIdSchema,
  JiraPriorityMappingSchema,
  JiraProjectIdSchema,
  JiraScopeSchema,
  JiraSelectiveSyncSchema,
  JiraStatusMappingSchema,
  KeySchema,
  MethodSchema,
  NameSchema,
  PaginationCountSchema,
  PaginationLengthSchema,
  PaginationPageSchema,
  PaginationPageTotalSchema,
  RecurrenceSchema,
  ReportTypeSchema,
  ReporterSchema,
  RequestsSchema,
  ScanDateTimeSchema,
  ScanProfileSchema,
  ScanSchema,
  ScanStatusSchema,
  ScheduledSchema,
  SiteHostSchema,
  SiteSchema,
  SiteUrlSchema,
  SlackSchema,
  StackSchema,
  TargetIdsSchema,
  TargetSchema,
  TargetSimpleSchema,
  TargetTypeSchema,
  TokenSchema,
  VerificationDateSchema,
  VerificationLastErrorSchema,
  VerificationMethodSchema,
  VerificationTokenSchema,
  VerificationTypeSchema,
  VerifiedSchema,
  WebhookApiVersionSchema,
  WebhookCheckCertSchema,
  WebhookSchema,
  WebhookURLSchema,
  WhitelistSchema,
} from '../components'

const t = initTRPC.create()

export const targetsRouter = t.router({
  getTargets: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'length?': 'number.integer',
        'ordering?': 'string',
        'search?': 'string',
      }),
    )
    .output(
      type({
        'length?': PaginationLengthSchema,
        'page?': PaginationPageSchema,
        'page_total?': PaginationPageTotalSchema,
        'pagination_count?': PaginationCountSchema,
        'results?': type(TargetSchema).array().describe('Target objects'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTargets: t.procedure
    .input(TargetSchema)
    .output(TargetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTargetsActivate: t.procedure
    .input(TargetIdsSchema)
    .output(TargetIdsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsAllAverageFixTime: t.procedure
    .output(
      type({
        'results?': type({
          'high?': type('number.integer').describe(
            'Average fix time in seconds for high severity findings',
          ),
          'low?': type('number.integer').describe(
            'Average fix time in seconds for low severity findings',
          ),
          'medium?': type('number.integer').describe(
            'Average fix time in seconds for medium severity findings',
          ),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsAllNeedsAttentionPie: t.procedure
    .output(
      type({
        '0?': type({
          '0?': type('string').describe('needing attention'),
          '1?': type('number.integer').describe('Number of targets'),
          '2?': type('string').describe('needs_atention'),
        }).describe(
          'These are arrays, they are being displayed as objects with numerical indexes due to limitations of the framework.\n',
        ),
        '1?': type({
          '0?': type('string').describe('no issues found'),
          '1?': type('number.integer').describe('Number of targets'),
          '2?': type('string').describe('no_issues_found'),
        }).describe(
          'These are arrays, they are being displayed as objects with numerical indexes due to limitations of the framework.\n',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsAllNeedsAttentionTop: t.procedure
    .output(
      type(
        type({
          'highs?': type('number.integer').describe('Number of high severity findings'),
          'id?': type('string').describe('Target id'),
          'lows?': type('number.integer').describe('Number of low severity findings'),
          'mediums?': type('number.integer').describe('Number of medium severity findings'),
          'name?': type('string').describe('Name'),
          'url?': type('string').describe("Target's site URL"),
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsAllRiskTrend: t.procedure
    .output(
      type(
        type({
          '0?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Date time'),
          '1?': type('number.integer').describe('Risk score'),
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsAllScans: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'length?': 'number.integer',
        'ordering?': 'string',
        'search?': 'string',
        'started?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).array(),
        'status?': ScanStatusSchema,
      }),
    )
    .output(
      type({
        'count?': PaginationCountSchema,
        'length?': PaginationLengthSchema,
        'page?': PaginationPageSchema,
        'page_total?': PaginationPageTotalSchema,
        'results?': type(ScanSchema).array().describe('Scan objects'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsAllScheduledscansExpanded: t.procedure
    .input(type({ 'length?': 'number.integer' }))
    .output(type({ 'results?': type(ScheduledSchema).array().describe('Scheduled scan objects') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsAllSeverityTrend: t.procedure
    .output(
      type({
        'results?': type({
          'high?': type(
            type({
              '0?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe('Date time'),
              '1?': type('number.integer').describe('Risk score'),
            }),
          ).array(),
          'low?': type(
            type({
              '0?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe('Date time'),
              '1?': type('number.integer').describe('Risk score'),
            }),
          ).array(),
          'medium?': type(
            type({
              '0?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe('Date time'),
              '1?': type('number.integer').describe('Risk score'),
            }),
          ).array(),
        }),
        'step?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe(''),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsAllTopVulns: t.procedure
    .output(
      type(
        type({
          '0?': type('string').describe('Vulnerability name'),
          '1?': type('string').describe('Vulnerability count'),
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTargetsArchive: t.procedure
    .input(TargetIdsSchema)
    .output(TargetIdsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTargetsArchived: t.procedure
    .input(TargetIdsSchema)
    .output(
      type({
        'length?': PaginationLengthSchema,
        'page?': PaginationPageSchema,
        'page_total?': PaginationPageTotalSchema,
        'pagination_count?': PaginationCountSchema,
        'results?': type(TargetSchema).array().describe('Target objects'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsId: t.procedure
    .input(type({ id: IdSchema }))
    .output(TargetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTargetsId: t.procedure
    .input(
      type({
        id: IdSchema,
        'allowed_scan_profiles?': type(
          type({
            'id?': ScanProfileSchema,
            'name?': type('string').describe('Name of the scan profile.'),
          }),
        )
          .array()
          .describe('Valid scan profiles for the target.'),
        'assets?': type(AssetSchema).array().describe('Secondary domains that should be scanned'),
        'changed?': ChangedSchema,
        'changed_by?': ChangedBySchema,
        'connected_target?': ConnectedTargetSchema,
        'enabled?': EnabledSchema,
        'environment?': EnvironmentSchema,
        'labels?': type('string[]').describe(
          'User labels for the scope. (This feature is currently only available for certain accounts,\nplease contact our support if you are interested in using it)\n',
        ),
        'name?': NameSchema,
        'report_type?': ReportTypeSchema,
        'scan_profile?': ScanProfileSchema,
        'site?': SiteSchema,
        'type?': TargetTypeSchema,
      }),
    )
    .output(TargetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTargetsId: t.procedure.input(type({ id: IdSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchTargetsId: t.procedure
    .input(
      type({
        id: IdSchema,
        'allowed_scan_profiles?': type(
          type({
            'id?': ScanProfileSchema,
            'name?': type('string').describe('Name of the scan profile.'),
          }),
        )
          .array()
          .describe('Valid scan profiles for the target.'),
        'assets?': type(AssetSchema).array().describe('Secondary domains that should be scanned'),
        'changed?': ChangedSchema,
        'changed_by?': ChangedBySchema,
        'connected_target?': ConnectedTargetSchema,
        'enabled?': EnabledSchema,
        'environment?': EnvironmentSchema,
        'labels?': type('string[]').describe(
          'User labels for the scope. (This feature is currently only available for certain accounts,\nplease contact our support if you are interested in using it)\n',
        ),
        'name?': NameSchema,
        'report_type?': ReportTypeSchema,
        'scan_profile?': ScanProfileSchema,
        'site?': SiteSchema,
        'type?': TargetTypeSchema,
      }),
    )
    .output(TargetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdAssets: t.procedure
    .input(
      type({
        target_id: IdSchema,
        'page?': 'number.integer',
        'length?': 'number.integer',
        'ordering?': 'string',
        'search?': 'string',
      }),
    )
    .output(
      type({
        'count?': PaginationCountSchema,
        'length?': PaginationLengthSchema,
        'page?': PaginationPageSchema,
        'page_total?': PaginationPageTotalSchema,
        'results?': type(AssetSchema).array().describe('Asset objects.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTargetsTargetIdAssets: t.procedure
    .input(
      type({
        target_id: IdSchema,
        'changed?': ChangedSchema,
        'changed_by?': ChangedBySchema,
        'cookies?': CookiesSchema,
        'desc?': DescSchema,
        'headers?': HeadersSchema,
        'host?': HostSchema,
        'id?': IdSchema,
        'include?': IncludeSchema,
        'name?': NameSchema,
        'stack?': StackSchema,
        'verification_date?': VerificationDateSchema,
        'verification_last_error?': VerificationLastErrorSchema,
        'verification_method?': VerificationMethodSchema,
        'verification_token?': VerificationTokenSchema,
        'verified?': VerifiedSchema,
      }),
    )
    .output(AssetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdAssetsId: t.procedure
    .input(type({ target_id: IdSchema, id: IdSchema }))
    .output(AssetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTargetsTargetIdAssetsId: t.procedure
    .input(
      type({
        target_id: IdSchema,
        id: IdSchema,
        'changed?': ChangedSchema,
        'changed_by?': ChangedBySchema,
        'cookies?': CookiesSchema,
        'desc?': DescSchema,
        'headers?': HeadersSchema,
        'host?': HostSchema,
        'include?': IncludeSchema,
        'name?': NameSchema,
        'stack?': StackSchema,
        'verification_date?': VerificationDateSchema,
        'verification_last_error?': VerificationLastErrorSchema,
        'verification_method?': VerificationMethodSchema,
        'verification_token?': VerificationTokenSchema,
        'verified?': VerifiedSchema,
      }),
    )
    .output(AssetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTargetsTargetIdAssetsId: t.procedure
    .input(type({ target_id: IdSchema, id: IdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTargetsTargetIdAssetsId: t.procedure
    .input(
      type({
        target_id: IdSchema,
        id: IdSchema,
        'changed?': ChangedSchema,
        'changed_by?': ChangedBySchema,
        'cookies?': CookiesSchema,
        'desc?': DescSchema,
        'headers?': HeadersSchema,
        'host?': HostSchema,
        'include?': IncludeSchema,
        'name?': NameSchema,
        'stack?': StackSchema,
        'verification_date?': VerificationDateSchema,
        'verification_last_error?': VerificationLastErrorSchema,
        'verification_method?': VerificationMethodSchema,
        'verification_token?': VerificationTokenSchema,
        'verified?': VerifiedSchema,
      }),
    )
    .output(AssetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTargetsTargetIdAssetsIdVerify: t.procedure
    .input(type({ target_id: IdSchema, id: IdSchema, type: VerificationTypeSchema }))
    .output(type({ 'message?': type('string').describe('Message') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdAverageFixTime: t.procedure
    .input(type({ target_id: IdSchema }))
    .output(
      type({
        'results?': type({
          'high?': type('number.integer').describe(
            'Average fix time in seconds for high severity findings',
          ),
          'low?': type('number.integer').describe(
            'Average fix time in seconds for low severity findings',
          ),
          'medium?': type('number.integer').describe(
            'Average fix time in seconds for medium severity findings',
          ),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdEvents: t.procedure
    .input(type({ target_id: IdSchema }))
    .output(
      type({
        'count?': PaginationCountSchema,
        'length?': PaginationLengthSchema,
        'page?': PaginationPageSchema,
        'page_total?': PaginationPageTotalSchema,
        'results?': type(EventSchema).array().describe('Event objects'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdEventsId: t.procedure
    .input(type({ target_id: IdSchema, id: IdSchema }))
    .output(EventSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdFindings: t.procedure
    .input(
      type({
        target_id: IdSchema,
        'scan?': 'string[]',
        'severity?': FindingSeveritySchema,
        'state?': FindingStateSchema,
        'assignee?': 'string[]',
        'label?': 'string[]',
        'page?': 'number.integer',
        'length?': 'number.integer',
        'ordering?': 'string',
        'search?': 'string',
      }),
    )
    .output(
      type({
        'count?': PaginationCountSchema,
        'length?': PaginationLengthSchema,
        'page?': PaginationPageSchema,
        'page_total?': PaginationPageTotalSchema,
        'results?': type(FindingSchema).array().describe('Finding objects.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTargetsTargetIdFindingsBulkReport: t.procedure
    .input(type({ target_id: IdSchema, ids: type('string[]').describe('Array of finding ids') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTargetsTargetIdFindingsBulkRetest: t.procedure
    .input(type({ target_id: IdSchema, body: FindingBulkRetestSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTargetsTargetIdFindingsBulkUpdate: t.procedure
    .input(type({ target_id: IdSchema, body: FindingBulkUpdateSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdFindingsReport: t.procedure
    .input(type({ target_id: IdSchema, token: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdFindingsId: t.procedure
    .input(type({ target_id: IdSchema, id: IdSchema }))
    .output(FindingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTargetsTargetIdFindingsId: t.procedure
    .input(
      type({
        target_id: IdSchema,
        id: IdSchema,
        'assignee?': AssigneeSchema,
        'changed?': ChangedSchema,
        'changed_by?': ChangedBySchema,
        'comment?': type('string').describe('User comment left on the finding.'),
        'cvss_score?': FindingCVSSScoreSchema,
        'cvss_vector?': FindingCVSSVectorSchema,
        'definition?': DefinitionSchema,
        'evidence?': type('string').describe('Evidence for the finding.'),
        'extra?': type('string').describe('Extra data for the finding.'),
        'fix?': type('string').describe('Fix sugestion for the vulnerability and framework'),
        'insertion_point?': FindingInsertionPointSchema,
        'labels?': type('string[]').describe('User labels for the finding.'),
        'last_found?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Date time of the last time the vulnerability was found.'),
        'method?': MethodSchema,
        'parameter?': type('string').describe('Vulnerable paramenter.'),
        'params?': type('string').describe('Request parameters'),
        'path?': type('string').describe('Finding path.'),
        'reporter?': ReporterSchema,
        'requests?': RequestsSchema,
        'scans?': type('string[]').describe('Scan ids where this finding was present.'),
        'severity?': FindingSeveritySchema,
        'state?': FindingStateSchema,
        'target?': TargetSimpleSchema,
        'url?': type('string').describe('Full finding URL'),
        'value?': type('string').describe('Value for parameter.'),
      }),
    )
    .output(FindingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTargetsTargetIdFindingsId: t.procedure
    .input(
      type({
        target_id: IdSchema,
        id: IdSchema,
        'assignee?': AssigneeSchema,
        'changed?': ChangedSchema,
        'changed_by?': ChangedBySchema,
        'comment?': type('string').describe('User comment left on the finding.'),
        'cvss_score?': FindingCVSSScoreSchema,
        'cvss_vector?': FindingCVSSVectorSchema,
        'definition?': DefinitionSchema,
        'evidence?': type('string').describe('Evidence for the finding.'),
        'extra?': type('string').describe('Extra data for the finding.'),
        'fix?': type('string').describe('Fix sugestion for the vulnerability and framework'),
        'insertion_point?': FindingInsertionPointSchema,
        'labels?': type('string[]').describe('User labels for the finding.'),
        'last_found?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Date time of the last time the vulnerability was found.'),
        'method?': MethodSchema,
        'parameter?': type('string').describe('Vulnerable paramenter.'),
        'params?': type('string').describe('Request parameters'),
        'path?': type('string').describe('Finding path.'),
        'reporter?': ReporterSchema,
        'requests?': RequestsSchema,
        'scans?': type('string[]').describe('Scan ids where this finding was present.'),
        'severity?': FindingSeveritySchema,
        'state?': FindingStateSchema,
        'target?': TargetSimpleSchema,
        'url?': type('string').describe('Full finding URL'),
        'value?': type('string').describe('Value for parameter.'),
      }),
    )
    .output(FindingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdFindingsIdIntegrationsJiraCloud: t.procedure
    .input(type({ target_id: IdSchema, id: IdSchema }))
    .output(JiraFindingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTargetsTargetIdFindingsIdIntegrationsJiraCloud: t.procedure
    .input(
      type({
        target_id: IdSchema,
        id: IdSchema,
        'issue_id?': JiraIssueIdSchema,
        'selective_sync?': JiraSelectiveSyncSchema,
      }),
    )
    .output(JiraFindingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTargetsTargetIdFindingsIdIntegrationsJiraCloud: t.procedure
    .input(
      type({
        target_id: IdSchema,
        id: IdSchema,
        'issue_id?': JiraIssueIdSchema,
        'selective_sync?': JiraSelectiveSyncSchema,
      }),
    )
    .output(JiraFindingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdFindingsIdIntegrationsJiraServer: t.procedure
    .input(type({ target_id: IdSchema, id: IdSchema }))
    .output(JiraFindingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTargetsTargetIdFindingsIdIntegrationsJiraServer: t.procedure
    .input(
      type({
        target_id: IdSchema,
        id: IdSchema,
        'issue_id?': JiraIssueIdSchema,
        'selective_sync?': JiraSelectiveSyncSchema,
      }),
    )
    .output(JiraFindingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTargetsTargetIdFindingsIdIntegrationsJiraServer: t.procedure
    .input(
      type({
        target_id: IdSchema,
        id: IdSchema,
        'issue_id?': JiraIssueIdSchema,
        'selective_sync?': JiraSelectiveSyncSchema,
      }),
    )
    .output(JiraFindingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdFindingsIdLog: t.procedure
    .input(type({ target_id: IdSchema, id: IdSchema }))
    .output(type(ActivitySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTargetsTargetIdFindingsIdRetest: t.procedure
    .input(type({ target_id: IdSchema, id: IdSchema }))
    .output(ScanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdIntegrations: t.procedure
    .input(type({ target_id: IdSchema }))
    .output(IntegrationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdIntegrationsJiraCloud: t.procedure
    .input(type({ target_id: IdSchema }))
    .output(JiraScopeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTargetsTargetIdIntegrationsJiraCloud: t.procedure
    .input(
      type({
        target_id: IdSchema,
        'allow_jira?': JiraAllowJiraSchema,
        'auto_sync?': JiraAutoSyncSchema,
        'issue_type_id?': JiraIssueTypeIdSchema,
        'priority_mapping?': JiraPriorityMappingSchema,
        'project_id?': JiraProjectIdSchema,
        'status_mapping?': JiraStatusMappingSchema,
      }),
    )
    .output(JiraScopeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTargetsTargetIdIntegrationsJiraCloud: t.procedure
    .input(
      type({
        target_id: IdSchema,
        'allow_jira?': JiraAllowJiraSchema,
        'auto_sync?': JiraAutoSyncSchema,
        'issue_type_id?': JiraIssueTypeIdSchema,
        'priority_mapping?': JiraPriorityMappingSchema,
        'project_id?': JiraProjectIdSchema,
        'status_mapping?': JiraStatusMappingSchema,
      }),
    )
    .output(JiraScopeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdIntegrationsJiraServer: t.procedure
    .input(type({ target_id: IdSchema }))
    .output(JiraScopeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTargetsTargetIdIntegrationsJiraServer: t.procedure
    .input(
      type({
        target_id: IdSchema,
        'allow_jira?': JiraAllowJiraSchema,
        'auto_sync?': JiraAutoSyncSchema,
        'issue_type_id?': JiraIssueTypeIdSchema,
        'priority_mapping?': JiraPriorityMappingSchema,
        'project_id?': JiraProjectIdSchema,
        'status_mapping?': JiraStatusMappingSchema,
      }),
    )
    .output(JiraScopeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTargetsTargetIdIntegrationsJiraServer: t.procedure
    .input(
      type({
        target_id: IdSchema,
        'allow_jira?': JiraAllowJiraSchema,
        'auto_sync?': JiraAutoSyncSchema,
        'issue_type_id?': JiraIssueTypeIdSchema,
        'priority_mapping?': JiraPriorityMappingSchema,
        'project_id?': JiraProjectIdSchema,
        'status_mapping?': JiraStatusMappingSchema,
      }),
    )
    .output(JiraScopeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdIntegrationsSlack: t.procedure
    .input(type({ target_id: IdSchema }))
    .output(SlackSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTargetsTargetIdIntegrationsSlack: t.procedure
    .input(
      type({
        target_id: IdSchema,
        'notify_finding_fixed?': type('boolean').describe('Notify of fixed findings.'),
        'notify_high_findings?': type('boolean').describe('Notify of new high severity findings.'),
        'notify_low_findings?': type('boolean').describe('Notify of new low severity findings.'),
        'notify_medium_findings?': type('boolean').describe(
          'Notify of new medium severity findings.',
        ),
        'notify_scan_completed?': type('boolean').describe('Notify of completed scans.'),
        'notify_scan_started?': type('boolean').describe('Notify of started scans.'),
        'webhook_url?': type('string').describe('Slack notification webhook url.'),
      }),
    )
    .output(SlackSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTargetsTargetIdIntegrationsSlack: t.procedure
    .input(
      type({
        target_id: IdSchema,
        'notify_finding_fixed?': type('boolean').describe('Notify of fixed findings.'),
        'notify_high_findings?': type('boolean').describe('Notify of new high severity findings.'),
        'notify_low_findings?': type('boolean').describe('Notify of new low severity findings.'),
        'notify_medium_findings?': type('boolean').describe(
          'Notify of new medium severity findings.',
        ),
        'notify_scan_completed?': type('boolean').describe('Notify of completed scans.'),
        'notify_scan_started?': type('boolean').describe('Notify of started scans.'),
        'webhook_url?': type('string').describe('Slack notification webhook url.'),
      }),
    )
    .output(SlackSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdKeys: t.procedure
    .input(
      type({
        target_id: IdSchema,
        'page?': 'number.integer',
        'length?': 'number.integer',
        'ordering?': 'string',
        'search?': 'string',
      }),
    )
    .output(
      type({
        'count?': PaginationCountSchema,
        'length?': PaginationLengthSchema,
        'page?': PaginationPageSchema,
        'page_total?': PaginationPageTotalSchema,
        'results?': type(KeySchema).array().describe('API key objects'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTargetsTargetIdKeys: t.procedure
    .input(type({ target_id: IdSchema, 'id?': IdSchema, 'key?': TokenSchema, 'name?': NameSchema }))
    .output(APIKeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdKeysId: t.procedure
    .input(type({ target_id: IdSchema, id: IdSchema }))
    .output(APIKeySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTargetsTargetIdKeysId: t.procedure
    .input(type({ target_id: IdSchema, id: IdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdRiskTrend: t.procedure
    .input(type({ target_id: IdSchema }))
    .output(
      type(
        type({
          '0?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Date time'),
          '1?': type('number.integer').describe('Risk score'),
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTargetsTargetIdScanNow: t.procedure
    .input(
      type({
        target_id: IdSchema,
        'scan_profile?': type("'safe' | 'normal' | 'full' | 'lightning'").describe(
          "Override the target's `scan_profile`.\n",
        ),
      }),
    )
    .output(ScanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdScans: t.procedure
    .input(
      type({
        target_id: IdSchema,
        'page?': 'number.integer',
        'length?': 'number.integer',
        'ordering?': 'string',
        'search?': 'string',
        'started?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).array(),
        'status?': ScanStatusSchema,
      }),
    )
    .output(
      type({
        'count?': PaginationCountSchema,
        'length?': PaginationLengthSchema,
        'page?': PaginationPageSchema,
        'page_total?': PaginationPageTotalSchema,
        'results?': type(ScanSchema).array().describe('Scan objects'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdScansDates: t.procedure
    .input(type({ target_id: IdSchema }))
    .output(
      type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      )
        .array()
        .describe('Dates for which there are scans'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdScansRetrievePage: t.procedure
    .input(
      type({
        target_id: IdSchema,
        'length?': 'number.integer',
        date: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    )
    .output(type({ 'page?': type('number.integer').describe('Page number') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdScansId: t.procedure
    .input(type({ target_id: IdSchema, id: IdSchema }))
    .output(ScanSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTargetsTargetIdScansIdCancel: t.procedure
    .input(type({ target_id: IdSchema, id: IdSchema }))
    .output(ScanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdScansIdEndpoints: t.procedure
    .input(type({ target_id: IdSchema, id: IdSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdScansIdReport: t.procedure
    .input(type({ target_id: IdSchema, id: IdSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdScansIdReportDefault: t.procedure
    .input(type({ target_id: IdSchema, id: IdSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdScansIdReportOwasp: t.procedure
    .input(type({ target_id: IdSchema, id: IdSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdScansIdReportPci: t.procedure
    .input(type({ target_id: IdSchema, id: IdSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdScheduledscans: t.procedure
    .input(
      type({
        target_id: IdSchema,
        'page?': 'number.integer',
        'length?': 'number.integer',
        'ordering?': 'string',
        'search?': 'string',
      }),
    )
    .output(
      type({
        'count?': PaginationCountSchema,
        'length?': PaginationLengthSchema,
        'page?': PaginationPageSchema,
        'page_total?': PaginationPageTotalSchema,
        'results?': type(ScheduledSchema).array().describe('Scheduled scan objects'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTargetsTargetIdScheduledscans: t.procedure
    .input(
      type({ target_id: IdSchema, date_time: ScanDateTimeSchema, 'recurrence?': RecurrenceSchema }),
    )
    .output(ScheduledSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdScheduledscansExpanded: t.procedure
    .input(type({ target_id: IdSchema, 'length?': 'number.integer' }))
    .output(type({ 'results?': type(ScheduledSchema).array().describe('Scheduled scan objects') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdScheduledscansId: t.procedure
    .input(type({ target_id: IdSchema, id: IdSchema }))
    .output(ScheduledSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTargetsTargetIdScheduledscansId: t.procedure
    .input(
      type({
        target_id: IdSchema,
        id: IdSchema,
        date_time: ScanDateTimeSchema,
        'recurrence?': RecurrenceSchema,
      }),
    )
    .output(ScheduledSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTargetsTargetIdScheduledscansId: t.procedure
    .input(type({ target_id: IdSchema, id: IdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTargetsTargetIdScheduledscansId: t.procedure
    .input(
      type({
        target_id: IdSchema,
        id: IdSchema,
        date_time: ScanDateTimeSchema,
        'recurrence?': RecurrenceSchema,
      }),
    )
    .output(ScheduledSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdSeverityTrend: t.procedure
    .input(type({ target_id: IdSchema }))
    .output(
      type({
        'results?': type({
          'high?': type(
            type({
              '0?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe('Date time'),
              '1?': type('number.integer').describe('Risk score'),
            }),
          ).array(),
          'low?': type(
            type({
              '0?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe('Date time'),
              '1?': type('number.integer').describe('Risk score'),
            }),
          ).array(),
          'medium?': type(
            type({
              '0?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe('Date time'),
              '1?': type('number.integer').describe('Risk score'),
            }),
          ).array(),
        }),
        'step?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe(''),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdSite: t.procedure
    .input(type({ target_id: IdSchema }))
    .output(SiteSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTargetsTargetIdSite: t.procedure
    .input(
      type({
        target_id: IdSchema,
        'basic_auth?': BasicAuthSchema,
        'changed?': ChangedSchema,
        'changed_by?': ChangedBySchema,
        'cookies?': CookiesSchema,
        'desc?': DescSchema,
        'form_login?': FormLoginSchema,
        'form_login_check_pattern?': FormLoginCheckPatternSchema,
        'form_login_url?': FormLoginUrlSchema,
        'has_basic_auth?': HasBasicAuthSchema,
        'has_form_login?': HasFormLoginSchema,
        'headers?': HeadersSchema,
        'host?': SiteHostSchema,
        'id?': IdSchema,
        'name?': NameSchema,
        'stack?': StackSchema,
        'url?': SiteUrlSchema,
        'verification_date?': VerificationDateSchema,
        'verification_last_error?': VerificationLastErrorSchema,
        'verification_method?': VerificationMethodSchema,
        'verification_token?': VerificationTokenSchema,
        'verified?': VerifiedSchema,
        'whitelist?': WhitelistSchema,
      }),
    )
    .output(SiteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTargetsTargetIdSite: t.procedure
    .input(
      type({
        target_id: IdSchema,
        'basic_auth?': BasicAuthSchema,
        'changed?': ChangedSchema,
        'changed_by?': ChangedBySchema,
        'cookies?': CookiesSchema,
        'desc?': DescSchema,
        'form_login?': FormLoginSchema,
        'form_login_check_pattern?': FormLoginCheckPatternSchema,
        'form_login_url?': FormLoginUrlSchema,
        'has_basic_auth?': HasBasicAuthSchema,
        'has_form_login?': HasFormLoginSchema,
        'headers?': HeadersSchema,
        'host?': SiteHostSchema,
        'id?': IdSchema,
        'name?': NameSchema,
        'stack?': StackSchema,
        'url?': SiteUrlSchema,
        'verification_date?': VerificationDateSchema,
        'verification_last_error?': VerificationLastErrorSchema,
        'verification_method?': VerificationMethodSchema,
        'verification_token?': VerificationTokenSchema,
        'verified?': VerifiedSchema,
        'whitelist?': WhitelistSchema,
      }),
    )
    .output(SiteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTargetsTargetIdSiteVerify: t.procedure
    .input(type({ target_id: IdSchema, type: VerificationTypeSchema }))
    .output(type({ 'message?': type('string').describe('Message') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdTopVulns: t.procedure
    .input(type({ target_id: IdSchema }))
    .output(
      type(
        type({
          '0?': type('string').describe('Vulnerability name'),
          '1?': type('string').describe('Vulnerability count'),
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdWebhooks: t.procedure
    .input(type({ target_id: IdSchema }))
    .output(
      type({
        'count?': PaginationCountSchema,
        'length?': PaginationLengthSchema,
        'page?': PaginationPageSchema,
        'page_total?': PaginationPageTotalSchema,
        'results?': type(WebhookSchema).array().describe('Webhook objects'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTargetsTargetIdWebhooks: t.procedure
    .input(
      type({
        target_id: IdSchema,
        'api_version?': WebhookApiVersionSchema,
        'changed?': ChangedSchema,
        'changed_by?': ChangedBySchema,
        'check_cert?': WebhookCheckCertSchema,
        'created?': ChangedSchema,
        'created_by?': ChangedBySchema,
        'id?': IdSchema,
        'name?': NameSchema,
        url: WebhookURLSchema,
      }),
    )
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetsTargetIdWebhooksId: t.procedure
    .input(type({ target_id: IdSchema, id: IdSchema }))
    .output(WebhookSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTargetsTargetIdWebhooksId: t.procedure
    .input(
      type({
        target_id: IdSchema,
        id: IdSchema,
        'api_version?': WebhookApiVersionSchema,
        'changed?': ChangedSchema,
        'changed_by?': ChangedBySchema,
        'check_cert?': WebhookCheckCertSchema,
        'created?': ChangedSchema,
        'created_by?': ChangedBySchema,
        'name?': NameSchema,
        url: WebhookURLSchema,
      }),
    )
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTargetsTargetIdWebhooksId: t.procedure
    .input(type({ target_id: IdSchema, id: IdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTargetsTargetIdWebhooksId: t.procedure
    .input(
      type({
        target_id: IdSchema,
        id: IdSchema,
        'api_version?': WebhookApiVersionSchema,
        'changed?': ChangedSchema,
        'changed_by?': ChangedBySchema,
        'check_cert?': WebhookCheckCertSchema,
        'created?': ChangedSchema,
        'created_by?': ChangedBySchema,
        'name?': NameSchema,
        url: WebhookURLSchema,
      }),
    )
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
