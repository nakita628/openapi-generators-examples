import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AWSAccountsSchema,
  AWSServicesSchema,
  AssessmentReportDestinationTypeSchema,
  AssociateAssessmentReportEvidenceFolderResponseSchema,
  BatchAssociateAssessmentReportEvidenceResponseSchema,
  BatchCreateDelegationByAssessmentResponseSchema,
  BatchDeleteDelegationByAssessmentResponseSchema,
  BatchDisassociateAssessmentReportEvidenceResponseSchema,
  BatchImportEvidenceToAssessmentControlResponseSchema,
  CreateAssessmentReportResponseSchema,
  CreateAssessmentResponseSchema,
  CreateDelegationRequestSchema,
  DeleteAssessmentReportResponseSchema,
  DeleteAssessmentResponseSchema,
  DisassociateAssessmentReportEvidenceFolderResponseSchema,
  GetAssessmentReportUrlResponseSchema,
  GetAssessmentResponseSchema,
  GetChangeLogsResponseSchema,
  GetEvidenceByEvidenceFolderResponseSchema,
  GetEvidenceFolderResponseSchema,
  GetEvidenceFoldersByAssessmentControlResponseSchema,
  GetEvidenceFoldersByAssessmentResponseSchema,
  GetEvidenceResponseSchema,
  ListAssessmentsResponseSchema,
  ManualEvidenceSchema,
  RoleSchema,
  S3UrlSchema,
  TagValueSchema,
  UUIDSchema,
  UpdateAssessmentControlResponseSchema,
  UpdateAssessmentControlSetStatusResponseSchema,
  UpdateAssessmentResponseSchema,
  UpdateAssessmentStatusResponseSchema,
} from '../components'

const t = initTRPC.create()

export const assessmentsRouter = t.router({
  putAssessmentsAssessmentIdAssociateToAssessmentReport: t.procedure
    .input(
      type({
        assessmentId: type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
        evidenceFolderId: type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))
          .describe(' The identifier for the folder that the evidence is stored in. '),
      }),
    )
    .output(AssociateAssessmentReportEvidenceFolderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAssessmentsAssessmentIdBatchAssociateToAssessmentReport: t.procedure
    .input(
      type({
        assessmentId: type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
        evidenceFolderId: type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))
          .describe(' The identifier for the folder that the evidence is stored in. '),
        evidenceIds: type(type(UUIDSchema).array())
          .and(type('0 <= unknown[] <= 50'))
          .describe(' The list of evidence identifiers. '),
      }),
    )
    .output(BatchAssociateAssessmentReportEvidenceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAssessmentsAssessmentIdDelegations: t.procedure
    .input(
      type({
        assessmentId: type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
        delegationIds: type(type(UUIDSchema).array())
          .and(type('1 <= unknown[] <= 50'))
          .describe(' The identifiers for the delegations. '),
      }),
    )
    .output(BatchDeleteDelegationByAssessmentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssessmentsAssessmentIdDelegations: t.procedure
    .input(
      type({
        assessmentId: type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
        createDelegationRequests: type(type(CreateDelegationRequestSchema).array())
          .and(type('1 <= unknown[] <= 50'))
          .describe(' The API request to batch create delegations in Audit Manager. '),
      }),
    )
    .output(BatchCreateDelegationByAssessmentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAssessmentsAssessmentIdBatchDisassociateFromAssessmentReport: t.procedure
    .input(
      type({
        assessmentId: type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
        evidenceFolderId: type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))
          .describe(' The identifier for the folder that the evidence is stored in. '),
        evidenceIds: type(type(UUIDSchema).array())
          .and(type('0 <= unknown[] <= 50'))
          .describe(' The list of evidence identifiers. '),
      }),
    )
    .output(BatchDisassociateAssessmentReportEvidenceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssessmentsAssessmentIdControlSetsControlSetIdControlsControlIdEvidence: t.procedure
    .input(
      type({
        assessmentId: type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
        controlSetId: type('string')
          .and(/^[\w\W\s\S]*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
        controlId: type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
        manualEvidence: type(type(ManualEvidenceSchema).array())
          .and(type('1 <= unknown[] <= 50'))
          .describe(' The list of manual evidence objects. '),
      }),
    )
    .output(BatchImportEvidenceToAssessmentControlResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAssessments: t.procedure
    .input(
      type({
        'status?': "'ACTIVE' | 'INACTIVE'",
        'nextToken?': type('string')
          .and(/^[A-Za-z0-9+\/=]*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
        'maxResults?': type('number.integer >= 1 & number.integer <= 1000').describe(
          'Max results in the page.',
        ),
      }),
    )
    .output(ListAssessmentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssessments: t.procedure
    .input(
      type({
        name: type('string')
          .and(/^[^\\]*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
          .describe(' The name of the assessment to be created. '),
        'description?': type('string')
          .and(/^[\w\W\s\S]*$/)
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe(' The optional description of the assessment to be created. '),
        assessmentReportsDestination: type({
          'destinationType?': type(AssessmentReportDestinationTypeSchema).and(
            type('unknown').describe(' The destination type, such as Amazon S3. '),
          ),
          'destination?': type(S3UrlSchema).and(
            type('unknown').describe(' The destination of the assessment report. '),
          ),
        }).describe(
          ' The location where Audit Manager saves assessment reports for the given assessment. ',
        ),
        scope: type({
          'awsAccounts?': type(AWSAccountsSchema).and(
            type('unknown').describe(
              ' The Amazon Web Services accounts that are included in the scope of the assessment. ',
            ),
          ),
          'awsServices?': type(AWSServicesSchema).and(
            type('unknown').describe(
              ' The Amazon Web Services services that are included in the scope of the assessment. ',
            ),
          ),
        }).describe(
          ' The wrapper that contains the Amazon Web Services accounts and services that are in scope for the assessment. ',
        ),
        roles: type(RoleSchema).array().describe(' The list of roles for the assessment. '),
        frameworkId: type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))
          .describe(' The identifier for the framework that the assessment will be created from. '),
        'tags?': type({ '[string]': TagValueSchema }).describe(
          ' The tags that are associated with the assessment. ',
        ),
      }),
    )
    .output(CreateAssessmentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssessmentsAssessmentIdReports: t.procedure
    .input(
      type({
        assessmentId: type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
        name: type('string')
          .and(/^[a-zA-Z0-9-_\.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
          .describe(' The name of the new assessment report. '),
        'description?': type('string')
          .and(/^[\w\W\s\S]*$/)
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe(' The description of the assessment report. '),
        'queryStatement?': type('string')
          .and(/\(\?s\).*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow(
            (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
          )
          .describe(
            '<p>A SQL statement that represents an evidence finder query.</p> <p>Provide this parameter when you want to generate an assessment report from the results of an evidence finder search query. When you use this parameter, Audit Manager generates a one-time report using only the evidence from the query output. This report does not include any assessment evidence that was manually <a href="https://docs.aws.amazon.com/audit-manager/latest/userguide/generate-assessment-report.html#generate-assessment-report-include-evidence">added to a report using the console</a>, or <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_BatchAssociateAssessmentReportEvidence.html">associated with a report using the API</a>. </p> <p>To use this parameter, the <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_EvidenceFinderEnablement.html#auditmanager-Type-EvidenceFinderEnablement-enablementStatus">enablementStatus</a> of evidence finder must be <code>ENABLED</code>. </p> <p> For examples and help resolving <code>queryStatement</code> validation exceptions, see <a href="https://docs.aws.amazon.com/audit-manager/latest/userguide/evidence-finder-issues.html#querystatement-exceptions">Troubleshooting evidence finder issues</a> in the <i>Audit Manager User Guide.</i> </p>',
          ),
      }),
    )
    .output(CreateAssessmentReportResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAssessmentsAssessmentId: t.procedure
    .input(
      type({
        assessmentId: type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
      }),
    )
    .output(GetAssessmentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAssessmentsAssessmentId: t.procedure
    .input(
      type({
        assessmentId: type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
        'assessmentName?': type('string')
          .and(/^[^\\]*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
          .describe(' The name of the assessment to be updated. '),
        'assessmentDescription?': type('string')
          .and(/^[\w\W\s\S]*$/)
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe(' The description of the assessment. '),
        scope: type({
          'awsAccounts?': type(AWSAccountsSchema).and(
            type('unknown').describe(
              ' The Amazon Web Services accounts that are included in the scope of the assessment. ',
            ),
          ),
          'awsServices?': type(AWSServicesSchema).and(
            type('unknown').describe(
              ' The Amazon Web Services services that are included in the scope of the assessment. ',
            ),
          ),
        }).describe(
          ' The wrapper that contains the Amazon Web Services accounts and services that are in scope for the assessment. ',
        ),
        'assessmentReportsDestination?': type({
          'destinationType?': type(AssessmentReportDestinationTypeSchema).and(
            type('unknown').describe(' The destination type, such as Amazon S3. '),
          ),
          'destination?': type(S3UrlSchema).and(
            type('unknown').describe(' The destination of the assessment report. '),
          ),
        }).describe(
          ' The location where Audit Manager saves assessment reports for the given assessment. ',
        ),
        'roles?': type(RoleSchema).array().describe(' The list of roles for the assessment. '),
      }),
    )
    .output(UpdateAssessmentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAssessmentsAssessmentId: t.procedure
    .input(
      type({
        assessmentId: type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
      }),
    )
    .output(DeleteAssessmentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAssessmentsAssessmentIdReportsAssessmentReportId: t.procedure
    .input(
      type({
        assessmentId: type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
        assessmentReportId: type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
      }),
    )
    .output(DeleteAssessmentReportResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAssessmentsAssessmentIdDisassociateFromAssessmentReport: t.procedure
    .input(
      type({
        assessmentId: type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
        evidenceFolderId: type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))
          .describe(' The unique identifier for the folder that the evidence is stored in. '),
      }),
    )
    .output(DisassociateAssessmentReportEvidenceFolderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAssessmentsAssessmentIdReportsAssessmentReportIdUrl: t.procedure
    .input(
      type({
        assessmentReportId: type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
        assessmentId: type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
      }),
    )
    .output(GetAssessmentReportUrlResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAssessmentsAssessmentIdChangelogs: t.procedure
    .input(
      type({
        assessmentId: type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
        'controlSetId?': type('string')
          .and(/^[\w\W\s\S]*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
        'controlId?': type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
        'nextToken?': type('string')
          .and(/^[A-Za-z0-9+\/=]*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
        'maxResults?': type('number.integer >= 1 & number.integer <= 1000').describe(
          'Max results in the page.',
        ),
      }),
    )
    .output(GetChangeLogsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAssessmentsAssessmentIdControlSetsControlSetIdEvidenceFoldersEvidenceFolderIdEvidenceEvidenceId:
    t.procedure
      .input(
        type({
          assessmentId: type('string')
            .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
            .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
          controlSetId: type('string')
            .and(/^[\w\W\s\S]*$/)
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
          evidenceFolderId: type('string')
            .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
            .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
          evidenceId: type('string')
            .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
            .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
        }),
      )
      .output(GetEvidenceResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getAssessmentsAssessmentIdControlSetsControlSetIdEvidenceFoldersEvidenceFolderIdEvidence:
    t.procedure
      .input(
        type({
          assessmentId: type('string')
            .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
            .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
          controlSetId: type('string')
            .and(/^[\w\W\s\S]*$/)
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
          evidenceFolderId: type('string')
            .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
            .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
          'nextToken?': type('string')
            .and(/^[A-Za-z0-9+\/=]*$/)
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow(
              (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
            ),
          'maxResults?': type('number.integer >= 1 & number.integer <= 1000').describe(
            'Max results in the page.',
          ),
        }),
      )
      .output(GetEvidenceByEvidenceFolderResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getAssessmentsAssessmentIdControlSetsControlSetIdEvidenceFoldersEvidenceFolderId: t.procedure
    .input(
      type({
        assessmentId: type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
        controlSetId: type('string')
          .and(/^[\w\W\s\S]*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
        evidenceFolderId: type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
      }),
    )
    .output(GetEvidenceFolderResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAssessmentsAssessmentIdEvidenceFolders: t.procedure
    .input(
      type({
        assessmentId: type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
        'nextToken?': type('string')
          .and(/^[A-Za-z0-9+\/=]*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
        'maxResults?': type('number.integer >= 1 & number.integer <= 1000').describe(
          'Max results in the page.',
        ),
      }),
    )
    .output(GetEvidenceFoldersByAssessmentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAssessmentsAssessmentIdEvidenceFoldersByAssessmentControlControlSetIdControlId: t.procedure
    .input(
      type({
        assessmentId: type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
        controlSetId: type('string')
          .and(/^[\w\W\s\S]*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
        controlId: type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
        'nextToken?': type('string')
          .and(/^[A-Za-z0-9+\/=]*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
        'maxResults?': type('number.integer >= 1 & number.integer <= 1000').describe(
          'Max results in the page.',
        ),
      }),
    )
    .output(GetEvidenceFoldersByAssessmentControlResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAssessmentsAssessmentIdControlSetsControlSetIdControlsControlId: t.procedure
    .input(
      type({
        assessmentId: type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
        controlSetId: type('string')
          .and(/^[\w\W\s\S]*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters')),
        controlId: type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
        'controlStatus?': type("'UNDER_REVIEW' | 'REVIEWED' | 'INACTIVE'").describe(
          ' The status of the control. ',
        ),
        'commentBody?': type('string')
          .and(/^[\w\W\s\S]*$/)
          .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
          .describe(' The comment body text for the control. '),
      }),
    )
    .output(UpdateAssessmentControlResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAssessmentsAssessmentIdControlSetsControlSetIdStatus: t.procedure
    .input(
      type({
        assessmentId: type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
        controlSetId: type('string')
          .and(/.*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        status: type("'ACTIVE' | 'UNDER_REVIEW' | 'REVIEWED'").describe(
          " The status of the control set that's being updated. ",
        ),
        comment: type('string')
          .and(/^[\w\W\s\S]*$/)
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(" The comment that's related to the status update. "),
      }),
    )
    .output(UpdateAssessmentControlSetStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAssessmentsAssessmentIdStatus: t.procedure
    .input(
      type({
        assessmentId: type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
        status: type("'ACTIVE' | 'INACTIVE'").describe(' The current status of the assessment. '),
      }),
    )
    .output(UpdateAssessmentStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
