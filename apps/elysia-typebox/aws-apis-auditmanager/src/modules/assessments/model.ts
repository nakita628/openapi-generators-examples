import { t, type UnwrapSchema } from 'elysia'
import {
  AWSAccountsSchema,
  AWSServicesSchema,
  AssessmentReportDestinationTypeSchema,
  CreateDelegationRequestSchema,
  ManualEvidenceSchema,
  RoleSchema,
  S3UrlSchema,
  TagValueSchema,
  UUIDSchema,
} from '../../components/schemas'

export const AssessmentsModel = {
  AssociateAssessmentReportEvidenceFolderParams: t.Object({
    assessmentId: t.String({
      pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
      minLength: 36,
      maxLength: 36,
    }),
  }),
  AssociateAssessmentReportEvidenceFolderHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  AssociateAssessmentReportEvidenceFolderBody: t.Object({
    evidenceFolderId: t.String({
      pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
      minLength: 36,
      maxLength: 36,
      description: ' The identifier for the folder that the evidence is stored in. ',
    }),
  }),
  BatchAssociateAssessmentReportEvidenceParams: t.Object({
    assessmentId: t.String({
      pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
      minLength: 36,
      maxLength: 36,
    }),
  }),
  BatchAssociateAssessmentReportEvidenceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  BatchAssociateAssessmentReportEvidenceBody: t.Object({
    evidenceFolderId: t.String({
      pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
      minLength: 36,
      maxLength: 36,
      description: ' The identifier for the folder that the evidence is stored in. ',
    }),
    evidenceIds: t.Array(UUIDSchema, {
      minItems: 0,
      maxItems: 50,
      description: ' The list of evidence identifiers. ',
    }),
  }),
  BatchDeleteDelegationByAssessmentParams: t.Object({
    assessmentId: t.String({
      pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
      minLength: 36,
      maxLength: 36,
    }),
  }),
  BatchDeleteDelegationByAssessmentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  BatchDeleteDelegationByAssessmentBody: t.Object({
    delegationIds: t.Array(UUIDSchema, {
      minItems: 1,
      maxItems: 50,
      description: ' The identifiers for the delegations. ',
    }),
  }),
  BatchCreateDelegationByAssessmentParams: t.Object({
    assessmentId: t.String({
      pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
      minLength: 36,
      maxLength: 36,
    }),
  }),
  BatchCreateDelegationByAssessmentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  BatchCreateDelegationByAssessmentBody: t.Object({
    createDelegationRequests: t.Array(CreateDelegationRequestSchema, {
      minItems: 1,
      maxItems: 50,
      description: ' The API request to batch create delegations in Audit Manager. ',
    }),
  }),
  BatchDisassociateAssessmentReportEvidenceParams: t.Object({
    assessmentId: t.String({
      pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
      minLength: 36,
      maxLength: 36,
    }),
  }),
  BatchDisassociateAssessmentReportEvidenceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  BatchDisassociateAssessmentReportEvidenceBody: t.Object({
    evidenceFolderId: t.String({
      pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
      minLength: 36,
      maxLength: 36,
      description: ' The identifier for the folder that the evidence is stored in. ',
    }),
    evidenceIds: t.Array(UUIDSchema, {
      minItems: 0,
      maxItems: 50,
      description: ' The list of evidence identifiers. ',
    }),
  }),
  BatchImportEvidenceToAssessmentControlParams: t.Object({
    assessmentId: t.String({
      pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
      minLength: 36,
      maxLength: 36,
    }),
    controlSetId: t.String({ pattern: '^[\\w\\W\\s\\S]*$', minLength: 1, maxLength: 300 }),
    controlId: t.String({
      pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
      minLength: 36,
      maxLength: 36,
    }),
  }),
  BatchImportEvidenceToAssessmentControlHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  BatchImportEvidenceToAssessmentControlBody: t.Object({
    manualEvidence: t.Array(ManualEvidenceSchema, {
      minItems: 1,
      maxItems: 50,
      description: ' The list of manual evidence objects. ',
    }),
  }),
  ListAssessmentsQuery: t.Object({
    status: t.Optional(t.UnionEnum(['ACTIVE', 'INACTIVE'], { default: undefined })),
    nextToken: t.Optional(
      t.String({ pattern: '^[A-Za-z0-9+\\/=]*$', minLength: 1, maxLength: 1000 }),
    ),
    maxResults: t.Optional(
      t.Integer({ minimum: 1, maximum: 1000, description: 'Max results in the page.' }),
    ),
  }),
  ListAssessmentsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateAssessmentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateAssessmentBody: t.Object({
    name: t.String({
      pattern: '^[^\\\\]*$',
      minLength: 1,
      maxLength: 300,
      description: ' The name of the assessment to be created. ',
    }),
    description: t.Optional(
      t.String({
        pattern: '^[\\w\\W\\s\\S]*$',
        maxLength: 1000,
        description: ' The optional description of the assessment to be created. ',
      }),
    ),
    assessmentReportsDestination: t.Object(
      {
        destinationType: t.Optional(
          t.Intersect([AssessmentReportDestinationTypeSchema, t.Unknown()]),
        ),
        destination: t.Optional(t.Intersect([S3UrlSchema, t.Unknown()])),
      },
      {
        description:
          ' The location where Audit Manager saves assessment reports for the given assessment. ',
      },
    ),
    scope: t.Object(
      {
        awsAccounts: t.Optional(t.Intersect([AWSAccountsSchema, t.Unknown()])),
        awsServices: t.Optional(t.Intersect([AWSServicesSchema, t.Unknown()])),
      },
      {
        description:
          ' The wrapper that contains the Amazon Web Services accounts and services that are in scope for the assessment. ',
      },
    ),
    roles: t.Array(RoleSchema, { description: ' The list of roles for the assessment. ' }),
    frameworkId: t.String({
      pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
      minLength: 36,
      maxLength: 36,
      description: ' The identifier for the framework that the assessment will be created from. ',
    }),
    tags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        minProperties: 0,
        maxProperties: 50,
        description: ' The tags that are associated with the assessment. ',
      }),
    ),
  }),
  CreateAssessmentReportParams: t.Object({
    assessmentId: t.String({
      pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
      minLength: 36,
      maxLength: 36,
    }),
  }),
  CreateAssessmentReportHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateAssessmentReportBody: t.Object({
    name: t.String({
      pattern: '^[a-zA-Z0-9-_\\.]+$',
      minLength: 1,
      maxLength: 300,
      description: ' The name of the new assessment report. ',
    }),
    description: t.Optional(
      t.String({
        pattern: '^[\\w\\W\\s\\S]*$',
        maxLength: 1000,
        description: ' The description of the assessment report. ',
      }),
    ),
    queryStatement: t.Optional(
      t.String({
        pattern: '\\(\\?s\\).*',
        minLength: 1,
        maxLength: 10000,
        description:
          '<p>A SQL statement that represents an evidence finder query.</p> <p>Provide this parameter when you want to generate an assessment report from the results of an evidence finder search query. When you use this parameter, Audit Manager generates a one-time report using only the evidence from the query output. This report does not include any assessment evidence that was manually <a href="https://docs.aws.amazon.com/audit-manager/latest/userguide/generate-assessment-report.html#generate-assessment-report-include-evidence">added to a report using the console</a>, or <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_BatchAssociateAssessmentReportEvidence.html">associated with a report using the API</a>. </p> <p>To use this parameter, the <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_EvidenceFinderEnablement.html#auditmanager-Type-EvidenceFinderEnablement-enablementStatus">enablementStatus</a> of evidence finder must be <code>ENABLED</code>. </p> <p> For examples and help resolving <code>queryStatement</code> validation exceptions, see <a href="https://docs.aws.amazon.com/audit-manager/latest/userguide/evidence-finder-issues.html#querystatement-exceptions">Troubleshooting evidence finder issues</a> in the <i>Audit Manager User Guide.</i> </p>',
      }),
    ),
  }),
  GetAssessmentParams: t.Object({
    assessmentId: t.String({
      pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
      minLength: 36,
      maxLength: 36,
    }),
  }),
  GetAssessmentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateAssessmentParams: t.Object({
    assessmentId: t.String({
      pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
      minLength: 36,
      maxLength: 36,
    }),
  }),
  UpdateAssessmentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateAssessmentBody: t.Object({
    assessmentName: t.Optional(
      t.String({
        pattern: '^[^\\\\]*$',
        minLength: 1,
        maxLength: 300,
        description: ' The name of the assessment to be updated. ',
      }),
    ),
    assessmentDescription: t.Optional(
      t.String({
        pattern: '^[\\w\\W\\s\\S]*$',
        maxLength: 1000,
        description: ' The description of the assessment. ',
      }),
    ),
    scope: t.Object(
      {
        awsAccounts: t.Optional(t.Intersect([AWSAccountsSchema, t.Unknown()])),
        awsServices: t.Optional(t.Intersect([AWSServicesSchema, t.Unknown()])),
      },
      {
        description:
          ' The wrapper that contains the Amazon Web Services accounts and services that are in scope for the assessment. ',
      },
    ),
    assessmentReportsDestination: t.Optional(
      t.Object(
        {
          destinationType: t.Optional(
            t.Intersect([AssessmentReportDestinationTypeSchema, t.Unknown()]),
          ),
          destination: t.Optional(t.Intersect([S3UrlSchema, t.Unknown()])),
        },
        {
          description:
            ' The location where Audit Manager saves assessment reports for the given assessment. ',
        },
      ),
    ),
    roles: t.Optional(
      t.Array(RoleSchema, { description: ' The list of roles for the assessment. ' }),
    ),
  }),
  DeleteAssessmentParams: t.Object({
    assessmentId: t.String({
      pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
      minLength: 36,
      maxLength: 36,
    }),
  }),
  DeleteAssessmentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteAssessmentReportParams: t.Object({
    assessmentId: t.String({
      pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
      minLength: 36,
      maxLength: 36,
    }),
    assessmentReportId: t.String({
      pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
      minLength: 36,
      maxLength: 36,
    }),
  }),
  DeleteAssessmentReportHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DisassociateAssessmentReportEvidenceFolderParams: t.Object({
    assessmentId: t.String({
      pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
      minLength: 36,
      maxLength: 36,
    }),
  }),
  DisassociateAssessmentReportEvidenceFolderHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DisassociateAssessmentReportEvidenceFolderBody: t.Object({
    evidenceFolderId: t.String({
      pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
      minLength: 36,
      maxLength: 36,
      description: ' The unique identifier for the folder that the evidence is stored in. ',
    }),
  }),
  GetAssessmentReportUrlParams: t.Object({
    assessmentReportId: t.String({
      pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
      minLength: 36,
      maxLength: 36,
    }),
    assessmentId: t.String({
      pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
      minLength: 36,
      maxLength: 36,
    }),
  }),
  GetAssessmentReportUrlHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetChangeLogsParams: t.Object({
    assessmentId: t.String({
      pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
      minLength: 36,
      maxLength: 36,
    }),
  }),
  GetChangeLogsQuery: t.Object({
    controlSetId: t.Optional(
      t.String({ pattern: '^[\\w\\W\\s\\S]*$', minLength: 1, maxLength: 300 }),
    ),
    controlId: t.Optional(
      t.String({
        pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
        minLength: 36,
        maxLength: 36,
      }),
    ),
    nextToken: t.Optional(
      t.String({ pattern: '^[A-Za-z0-9+\\/=]*$', minLength: 1, maxLength: 1000 }),
    ),
    maxResults: t.Optional(
      t.Integer({ minimum: 1, maximum: 1000, description: 'Max results in the page.' }),
    ),
  }),
  GetChangeLogsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetEvidenceParams: t.Object({
    assessmentId: t.String({
      pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
      minLength: 36,
      maxLength: 36,
    }),
    controlSetId: t.String({ pattern: '^[\\w\\W\\s\\S]*$', minLength: 1, maxLength: 300 }),
    evidenceFolderId: t.String({
      pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
      minLength: 36,
      maxLength: 36,
    }),
    evidenceId: t.String({
      pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
      minLength: 36,
      maxLength: 36,
    }),
  }),
  GetEvidenceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetEvidenceByEvidenceFolderParams: t.Object({
    assessmentId: t.String({
      pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
      minLength: 36,
      maxLength: 36,
    }),
    controlSetId: t.String({ pattern: '^[\\w\\W\\s\\S]*$', minLength: 1, maxLength: 300 }),
    evidenceFolderId: t.String({
      pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
      minLength: 36,
      maxLength: 36,
    }),
  }),
  GetEvidenceByEvidenceFolderQuery: t.Object({
    nextToken: t.Optional(
      t.String({ pattern: '^[A-Za-z0-9+\\/=]*$', minLength: 1, maxLength: 1000 }),
    ),
    maxResults: t.Optional(
      t.Integer({ minimum: 1, maximum: 1000, description: 'Max results in the page.' }),
    ),
  }),
  GetEvidenceByEvidenceFolderHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetEvidenceFolderParams: t.Object({
    assessmentId: t.String({
      pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
      minLength: 36,
      maxLength: 36,
    }),
    controlSetId: t.String({ pattern: '^[\\w\\W\\s\\S]*$', minLength: 1, maxLength: 300 }),
    evidenceFolderId: t.String({
      pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
      minLength: 36,
      maxLength: 36,
    }),
  }),
  GetEvidenceFolderHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetEvidenceFoldersByAssessmentParams: t.Object({
    assessmentId: t.String({
      pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
      minLength: 36,
      maxLength: 36,
    }),
  }),
  GetEvidenceFoldersByAssessmentQuery: t.Object({
    nextToken: t.Optional(
      t.String({ pattern: '^[A-Za-z0-9+\\/=]*$', minLength: 1, maxLength: 1000 }),
    ),
    maxResults: t.Optional(
      t.Integer({ minimum: 1, maximum: 1000, description: 'Max results in the page.' }),
    ),
  }),
  GetEvidenceFoldersByAssessmentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetEvidenceFoldersByAssessmentControlParams: t.Object({
    assessmentId: t.String({
      pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
      minLength: 36,
      maxLength: 36,
    }),
    controlSetId: t.String({ pattern: '^[\\w\\W\\s\\S]*$', minLength: 1, maxLength: 300 }),
    controlId: t.String({
      pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
      minLength: 36,
      maxLength: 36,
    }),
  }),
  GetEvidenceFoldersByAssessmentControlQuery: t.Object({
    nextToken: t.Optional(
      t.String({ pattern: '^[A-Za-z0-9+\\/=]*$', minLength: 1, maxLength: 1000 }),
    ),
    maxResults: t.Optional(
      t.Integer({ minimum: 1, maximum: 1000, description: 'Max results in the page.' }),
    ),
  }),
  GetEvidenceFoldersByAssessmentControlHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateAssessmentControlParams: t.Object({
    assessmentId: t.String({
      pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
      minLength: 36,
      maxLength: 36,
    }),
    controlSetId: t.String({ pattern: '^[\\w\\W\\s\\S]*$', minLength: 1, maxLength: 300 }),
    controlId: t.String({
      pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
      minLength: 36,
      maxLength: 36,
    }),
  }),
  UpdateAssessmentControlHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateAssessmentControlBody: t.Object({
    controlStatus: t.Optional(
      t.UnionEnum(['UNDER_REVIEW', 'REVIEWED', 'INACTIVE'], {
        description: ' The status of the control. ',
        default: undefined,
      }),
    ),
    commentBody: t.Optional(
      t.String({
        pattern: '^[\\w\\W\\s\\S]*$',
        maxLength: 500,
        description: ' The comment body text for the control. ',
      }),
    ),
  }),
  UpdateAssessmentControlSetStatusParams: t.Object({
    assessmentId: t.String({
      pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
      minLength: 36,
      maxLength: 36,
    }),
    controlSetId: t.String({ pattern: '.*', minLength: 0, maxLength: 2048 }),
  }),
  UpdateAssessmentControlSetStatusHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateAssessmentControlSetStatusBody: t.Object({
    status: t.UnionEnum(['ACTIVE', 'UNDER_REVIEW', 'REVIEWED'], {
      description: " The status of the control set that's being updated. ",
      default: undefined,
    }),
    comment: t.String({
      pattern: '^[\\w\\W\\s\\S]*$',
      maxLength: 350,
      description: " The comment that's related to the status update. ",
    }),
  }),
  UpdateAssessmentStatusParams: t.Object({
    assessmentId: t.String({
      pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
      minLength: 36,
      maxLength: 36,
    }),
  }),
  UpdateAssessmentStatusHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateAssessmentStatusBody: t.Object({
    status: t.UnionEnum(['ACTIVE', 'INACTIVE'], {
      description: ' The current status of the assessment. ',
      default: undefined,
    }),
  }),
} as const

export type AssessmentsModel = {
  [k in keyof typeof AssessmentsModel]: UnwrapSchema<(typeof AssessmentsModel)[k]>
}
