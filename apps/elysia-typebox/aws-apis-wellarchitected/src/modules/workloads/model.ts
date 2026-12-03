import { t, type UnwrapSchema } from 'elysia'
import {
  ApplicationArnSchema,
  AwsAccountIdSchema,
  AwsRegionSchema,
  ChoiceIdSchema,
  ChoiceUpdateSchema,
  LensAliasSchema,
  NotesSchema,
  PillarIdSchema,
  TagValueSchema,
  TrustedAdvisorIntegrationStatusSchema,
  WorkloadNonAwsRegionSchema,
} from '../../components/schemas'

export const WorkloadsModel = {
  AssociateLensesParams: t.Object({
    WorkloadId: t.String({
      pattern: '[0-9a-f]{32}',
      description:
        'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
    }),
  }),
  AssociateLensesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  AssociateLensesBody: t.Object({
    LensAliases: t.Array(LensAliasSchema, {
      minItems: 1,
      description:
        '<p>List of lens aliases to associate or disassociate with a workload. Up to 10 lenses can be specified.</p> <p>Identify a lens using its <a>LensSummary$LensAlias</a>.</p>',
    }),
  }),
  CreateMilestoneParams: t.Object({
    WorkloadId: t.String({
      pattern: '[0-9a-f]{32}',
      description:
        'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
    }),
  }),
  CreateMilestoneHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateMilestoneBody: t.Object({
    MilestoneName: t.String({
      minLength: 3,
      maxLength: 100,
      description:
        '<p>The name of the milestone in a workload.</p> <p>Milestone names must be unique within a workload.</p>',
    }),
    ClientRequestToken: t.String({
      description:
        '<p>A unique case-sensitive string used to ensure that this request is idempotent (executes only once).</p> <p>You should not reuse the same token for other requests. If you retry a request with the same client request token and the same parameters after the original request has completed successfully, the result of the original request is returned.</p> <important> <p>This token is listed as required, however, if you do not specify it, the Amazon Web Services SDKs automatically generate one for you. If you are not using the Amazon Web Services SDK or the CLI, you must provide this token or the request will fail.</p> </important>',
    }),
  }),
  CreateWorkloadHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateWorkloadBody: t.Object({
    WorkloadName: t.String({
      minLength: 3,
      maxLength: 100,
      description:
        '<p>The name of the workload.</p> <p>The name must be unique within an account within an Amazon Web Services Region. Spaces and capitalization are ignored when checking for uniqueness.</p>',
    }),
    Description: t.String({
      minLength: 3,
      maxLength: 250,
      description: 'The description for the workload.',
    }),
    Environment: t.UnionEnum(['PRODUCTION', 'PREPRODUCTION'], {
      description: 'The environment for the workload.',
      default: undefined,
    }),
    AccountIds: t.Optional(
      t.Array(AwsAccountIdSchema, {
        maxItems: 100,
        description: 'The list of Amazon Web Services account IDs associated with the workload.',
      }),
    ),
    AwsRegions: t.Optional(
      t.Array(AwsRegionSchema, {
        maxItems: 50,
        description:
          'The list of Amazon Web Services Regions associated with the workload, for example, <code>us-east-2</code>, or <code>ca-central-1</code>.',
      }),
    ),
    NonAwsRegions: t.Optional(
      t.Array(WorkloadNonAwsRegionSchema, {
        maxItems: 5,
        description: ' The list of non-Amazon Web Services Regions associated with the workload.',
      }),
    ),
    PillarPriorities: t.Optional(
      t.Array(PillarIdSchema, {
        description:
          'The priorities of the pillars, which are used to order items in the improvement plan. Each pillar is represented by its <a>PillarReviewSummary$PillarId</a>.',
      }),
    ),
    ArchitecturalDesign: t.Optional(
      t.String({
        pattern: '^(|(https?|ftp):\\/\\/[^\\s/$.?#].[^\\s]*)$',
        maxLength: 2048,
        description: 'The URL of the architectural design for the workload.',
      }),
    ),
    ReviewOwner: t.Optional(
      t.String({
        minLength: 3,
        maxLength: 255,
        description:
          'The review owner of the workload. The name, email address, or identifier for the primary group or individual that owns the workload review process.',
      }),
    ),
    IndustryType: t.Optional(
      t.String({
        maxLength: 100,
        description:
          '<p>The industry type for the workload.</p> <p>If specified, must be one of the following:</p> <ul> <li> <p> <code>Agriculture</code> </p> </li> <li> <p> <code>Automobile</code> </p> </li> <li> <p> <code>Defense</code> </p> </li> <li> <p> <code>Design and Engineering</code> </p> </li> <li> <p> <code>Digital Advertising</code> </p> </li> <li> <p> <code>Education</code> </p> </li> <li> <p> <code>Environmental Protection</code> </p> </li> <li> <p> <code>Financial Services</code> </p> </li> <li> <p> <code>Gaming</code> </p> </li> <li> <p> <code>General Public Services</code> </p> </li> <li> <p> <code>Healthcare</code> </p> </li> <li> <p> <code>Hospitality</code> </p> </li> <li> <p> <code>InfoTech</code> </p> </li> <li> <p> <code>Justice and Public Safety</code> </p> </li> <li> <p> <code>Life Sciences</code> </p> </li> <li> <p> <code>Manufacturing</code> </p> </li> <li> <p> <code>Media &amp; Entertainment</code> </p> </li> <li> <p> <code>Mining &amp; Resources</code> </p> </li> <li> <p> <code>Oil &amp; Gas</code> </p> </li> <li> <p> <code>Power &amp; Utilities</code> </p> </li> <li> <p> <code>Professional Services</code> </p> </li> <li> <p> <code>Real Estate &amp; Construction</code> </p> </li> <li> <p> <code>Retail &amp; Wholesale</code> </p> </li> <li> <p> <code>Social Protection</code> </p> </li> <li> <p> <code>Telecommunications</code> </p> </li> <li> <p> <code>Travel, Transportation &amp; Logistics</code> </p> </li> <li> <p> <code>Other</code> </p> </li> </ul>',
      }),
    ),
    Industry: t.Optional(
      t.String({ maxLength: 100, description: 'The industry for the workload.' }),
    ),
    Lenses: t.Array(LensAliasSchema, {
      description:
        'The list of lenses associated with the workload. Each lens is identified by its <a>LensSummary$LensAlias</a>.',
    }),
    Notes: t.Optional(
      t.String({ maxLength: 2084, description: 'The notes associated with the workload.' }),
    ),
    ClientRequestToken: t.String({
      description:
        '<p>A unique case-sensitive string used to ensure that this request is idempotent (executes only once).</p> <p>You should not reuse the same token for other requests. If you retry a request with the same client request token and the same parameters after the original request has completed successfully, the result of the original request is returned.</p> <important> <p>This token is listed as required, however, if you do not specify it, the Amazon Web Services SDKs automatically generate one for you. If you are not using the Amazon Web Services SDK or the CLI, you must provide this token or the request will fail.</p> </important>',
    }),
    Tags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        minProperties: 1,
        maxProperties: 50,
        description: 'The tags to be associated with the workload.',
      }),
    ),
    DiscoveryConfig: t.Optional(
      t.Object(
        {
          TrustedAdvisorIntegrationStatus: t.Optional(
            t.Intersect([TrustedAdvisorIntegrationStatusSchema, t.Unknown()]),
          ),
        },
        { description: 'Discovery configuration associated to the workload.' },
      ),
    ),
    Applications: t.Optional(
      t.Array(ApplicationArnSchema, {
        maxItems: 1,
        description: 'List of AppRegistry application ARNs associated to the workload.',
      }),
    ),
  }),
  ListWorkloadSharesParams: t.Object({
    WorkloadId: t.String({
      pattern: '[0-9a-f]{32}',
      description:
        'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
    }),
  }),
  ListWorkloadSharesQuery: t.Object({
    SharedWithPrefix: t.Optional(t.String({ maxLength: 100 })),
    NextToken: t.Optional(
      t.String({ description: 'The token to use to retrieve the next set of results.' }),
    ),
    MaxResults: t.Optional(t.Integer({ minimum: 1, maximum: 50 })),
    Status: t.Optional(
      t.UnionEnum(
        [
          'ACCEPTED',
          'REJECTED',
          'PENDING',
          'REVOKED',
          'EXPIRED',
          'ASSOCIATING',
          'ASSOCIATED',
          'FAILED',
        ],
        { description: 'The status of a workload share.', default: undefined },
      ),
    ),
  }),
  ListWorkloadSharesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateWorkloadShareParams: t.Object({
    WorkloadId: t.String({
      pattern: '[0-9a-f]{32}',
      description:
        'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
    }),
  }),
  CreateWorkloadShareHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateWorkloadShareBody: t.Object({
    SharedWith: t.String({
      minLength: 12,
      maxLength: 2048,
      description:
        'The Amazon Web Services account ID, IAM role, organization ID, or organizational unit (OU) ID with which the workload is shared.',
    }),
    PermissionType: t.UnionEnum(['READONLY', 'CONTRIBUTOR'], {
      description: 'Permission granted on a workload share.',
      default: undefined,
    }),
    ClientRequestToken: t.String({
      description:
        '<p>A unique case-sensitive string used to ensure that this request is idempotent (executes only once).</p> <p>You should not reuse the same token for other requests. If you retry a request with the same client request token and the same parameters after the original request has completed successfully, the result of the original request is returned.</p> <important> <p>This token is listed as required, however, if you do not specify it, the Amazon Web Services SDKs automatically generate one for you. If you are not using the Amazon Web Services SDK or the CLI, you must provide this token or the request will fail.</p> </important>',
    }),
  }),
  DisassociateLensesParams: t.Object({
    WorkloadId: t.String({
      pattern: '[0-9a-f]{32}',
      description:
        'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
    }),
  }),
  DisassociateLensesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DisassociateLensesBody: t.Object({
    LensAliases: t.Array(LensAliasSchema, {
      minItems: 1,
      description:
        '<p>List of lens aliases to associate or disassociate with a workload. Up to 10 lenses can be specified.</p> <p>Identify a lens using its <a>LensSummary$LensAlias</a>.</p>',
    }),
  }),
  GetAnswerParams: t.Object({
    WorkloadId: t.String({
      pattern: '[0-9a-f]{32}',
      description:
        'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
    }),
    LensAlias: t.String({
      minLength: 1,
      maxLength: 128,
      description:
        '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
    }),
    QuestionId: t.String({ minLength: 1, maxLength: 128, description: 'The ID of the question.' }),
  }),
  GetAnswerQuery: t.Object({
    MilestoneNumber: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        description:
          '<p>The milestone number.</p> <p>A workload can have a maximum of 100 milestones.</p>',
      }),
    ),
  }),
  GetAnswerHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateAnswerParams: t.Object({
    WorkloadId: t.String({
      pattern: '[0-9a-f]{32}',
      description:
        'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
    }),
    LensAlias: t.String({
      minLength: 1,
      maxLength: 128,
      description:
        '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
    }),
    QuestionId: t.String({ minLength: 1, maxLength: 128, description: 'The ID of the question.' }),
  }),
  UpdateAnswerHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateAnswerBody: t.Object({
    SelectedChoices: t.Optional(
      t.Array(ChoiceIdSchema, {
        description:
          '<p>List of selected choice IDs in a question answer.</p> <p>The values entered replace the previously selected choices.</p>',
      }),
    ),
    ChoiceUpdates: t.Optional(
      t.Record(t.String(), ChoiceUpdateSchema, {
        description:
          'A list of choices to update on a question in your workload. The String key corresponds to the choice ID to be updated.',
      }),
    ),
    Notes: t.Optional(
      t.String({ maxLength: 2084, description: 'The notes associated with the workload.' }),
    ),
    IsApplicable: t.Optional(
      t.Boolean({ description: 'Defines whether this question is applicable to a lens review.' }),
    ),
    Reason: t.Optional(
      t.UnionEnum(
        ['OUT_OF_SCOPE', 'BUSINESS_PRIORITIES', 'ARCHITECTURE_CONSTRAINTS', 'OTHER', 'NONE'],
        {
          description: 'The reason why a question is not applicable to your workload.',
          default: undefined,
        },
      ),
    ),
  }),
  GetLensReviewParams: t.Object({
    WorkloadId: t.String({
      pattern: '[0-9a-f]{32}',
      description:
        'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
    }),
    LensAlias: t.String({
      minLength: 1,
      maxLength: 128,
      description:
        '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
    }),
  }),
  GetLensReviewQuery: t.Object({
    MilestoneNumber: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        description:
          '<p>The milestone number.</p> <p>A workload can have a maximum of 100 milestones.</p>',
      }),
    ),
  }),
  GetLensReviewHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateLensReviewParams: t.Object({
    WorkloadId: t.String({
      pattern: '[0-9a-f]{32}',
      description:
        'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
    }),
    LensAlias: t.String({
      minLength: 1,
      maxLength: 128,
      description:
        '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
    }),
  }),
  UpdateLensReviewHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateLensReviewBody: t.Object({
    LensNotes: t.Optional(
      t.String({ maxLength: 2084, description: 'The notes associated with the workload.' }),
    ),
    PillarNotes: t.Optional(
      t.Record(t.String(), NotesSchema, {
        description: 'List of pillar notes of a lens review in a workload.',
      }),
    ),
  }),
  GetLensReviewReportParams: t.Object({
    WorkloadId: t.String({
      pattern: '[0-9a-f]{32}',
      description:
        'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
    }),
    LensAlias: t.String({
      minLength: 1,
      maxLength: 128,
      description:
        '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
    }),
  }),
  GetLensReviewReportQuery: t.Object({
    MilestoneNumber: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        description:
          '<p>The milestone number.</p> <p>A workload can have a maximum of 100 milestones.</p>',
      }),
    ),
  }),
  GetLensReviewReportHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetMilestoneParams: t.Object({
    WorkloadId: t.String({
      pattern: '[0-9a-f]{32}',
      description:
        'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
    }),
    MilestoneNumber: t.Integer({
      minimum: 1,
      maximum: 100,
      description:
        '<p>The milestone number.</p> <p>A workload can have a maximum of 100 milestones.</p>',
    }),
  }),
  GetMilestoneHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetWorkloadParams: t.Object({
    WorkloadId: t.String({
      pattern: '[0-9a-f]{32}',
      description:
        'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
    }),
  }),
  GetWorkloadHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateWorkloadParams: t.Object({
    WorkloadId: t.String({
      pattern: '[0-9a-f]{32}',
      description:
        'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
    }),
  }),
  UpdateWorkloadHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateWorkloadBody: t.Object({
    WorkloadName: t.Optional(
      t.String({
        minLength: 3,
        maxLength: 100,
        description:
          '<p>The name of the workload.</p> <p>The name must be unique within an account within an Amazon Web Services Region. Spaces and capitalization are ignored when checking for uniqueness.</p>',
      }),
    ),
    Description: t.Optional(
      t.String({ minLength: 3, maxLength: 250, description: 'The description for the workload.' }),
    ),
    Environment: t.Optional(
      t.UnionEnum(['PRODUCTION', 'PREPRODUCTION'], {
        description: 'The environment for the workload.',
        default: undefined,
      }),
    ),
    AccountIds: t.Optional(
      t.Array(AwsAccountIdSchema, {
        maxItems: 100,
        description: 'The list of Amazon Web Services account IDs associated with the workload.',
      }),
    ),
    AwsRegions: t.Optional(
      t.Array(AwsRegionSchema, {
        maxItems: 50,
        description:
          'The list of Amazon Web Services Regions associated with the workload, for example, <code>us-east-2</code>, or <code>ca-central-1</code>.',
      }),
    ),
    NonAwsRegions: t.Optional(
      t.Array(WorkloadNonAwsRegionSchema, {
        maxItems: 5,
        description: ' The list of non-Amazon Web Services Regions associated with the workload.',
      }),
    ),
    PillarPriorities: t.Optional(
      t.Array(PillarIdSchema, {
        description:
          'The priorities of the pillars, which are used to order items in the improvement plan. Each pillar is represented by its <a>PillarReviewSummary$PillarId</a>.',
      }),
    ),
    ArchitecturalDesign: t.Optional(
      t.String({
        pattern: '^(|(https?|ftp):\\/\\/[^\\s/$.?#].[^\\s]*)$',
        maxLength: 2048,
        description: 'The URL of the architectural design for the workload.',
      }),
    ),
    ReviewOwner: t.Optional(
      t.String({
        minLength: 3,
        maxLength: 255,
        description:
          'The review owner of the workload. The name, email address, or identifier for the primary group or individual that owns the workload review process.',
      }),
    ),
    IsReviewOwnerUpdateAcknowledged: t.Optional(
      t.Boolean({
        description:
          '<p>Flag indicating whether the workload owner has acknowledged that the <i>Review owner</i> field is required.</p> <p>If a <b>Review owner</b> is not added to the workload within 60 days of acknowledgement, access to the workload is restricted until an owner is added.</p>',
      }),
    ),
    IndustryType: t.Optional(
      t.String({
        maxLength: 100,
        description:
          '<p>The industry type for the workload.</p> <p>If specified, must be one of the following:</p> <ul> <li> <p> <code>Agriculture</code> </p> </li> <li> <p> <code>Automobile</code> </p> </li> <li> <p> <code>Defense</code> </p> </li> <li> <p> <code>Design and Engineering</code> </p> </li> <li> <p> <code>Digital Advertising</code> </p> </li> <li> <p> <code>Education</code> </p> </li> <li> <p> <code>Environmental Protection</code> </p> </li> <li> <p> <code>Financial Services</code> </p> </li> <li> <p> <code>Gaming</code> </p> </li> <li> <p> <code>General Public Services</code> </p> </li> <li> <p> <code>Healthcare</code> </p> </li> <li> <p> <code>Hospitality</code> </p> </li> <li> <p> <code>InfoTech</code> </p> </li> <li> <p> <code>Justice and Public Safety</code> </p> </li> <li> <p> <code>Life Sciences</code> </p> </li> <li> <p> <code>Manufacturing</code> </p> </li> <li> <p> <code>Media &amp; Entertainment</code> </p> </li> <li> <p> <code>Mining &amp; Resources</code> </p> </li> <li> <p> <code>Oil &amp; Gas</code> </p> </li> <li> <p> <code>Power &amp; Utilities</code> </p> </li> <li> <p> <code>Professional Services</code> </p> </li> <li> <p> <code>Real Estate &amp; Construction</code> </p> </li> <li> <p> <code>Retail &amp; Wholesale</code> </p> </li> <li> <p> <code>Social Protection</code> </p> </li> <li> <p> <code>Telecommunications</code> </p> </li> <li> <p> <code>Travel, Transportation &amp; Logistics</code> </p> </li> <li> <p> <code>Other</code> </p> </li> </ul>',
      }),
    ),
    Industry: t.Optional(
      t.String({ maxLength: 100, description: 'The industry for the workload.' }),
    ),
    Notes: t.Optional(
      t.String({ maxLength: 2084, description: 'The notes associated with the workload.' }),
    ),
    ImprovementStatus: t.Optional(
      t.UnionEnum(
        ['NOT_APPLICABLE', 'NOT_STARTED', 'IN_PROGRESS', 'COMPLETE', 'RISK_ACKNOWLEDGED'],
        { description: 'The improvement status for a workload.', default: undefined },
      ),
    ),
    DiscoveryConfig: t.Optional(
      t.Object(
        {
          TrustedAdvisorIntegrationStatus: t.Optional(
            t.Intersect([TrustedAdvisorIntegrationStatusSchema, t.Unknown()]),
          ),
        },
        { description: 'Discovery configuration associated to the workload.' },
      ),
    ),
    Applications: t.Optional(
      t.Array(ApplicationArnSchema, {
        maxItems: 1,
        description: 'List of AppRegistry application ARNs to associate to the workload.',
      }),
    ),
  }),
  ListAnswersParams: t.Object({
    WorkloadId: t.String({
      pattern: '[0-9a-f]{32}',
      description:
        'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
    }),
    LensAlias: t.String({
      minLength: 1,
      maxLength: 128,
      description:
        '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
    }),
  }),
  ListAnswersQuery: t.Object({
    PillarId: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 64,
        description:
          '<p>The ID used to identify a pillar, for example, <code>security</code>.</p> <p>A pillar is identified by its <a>PillarReviewSummary$PillarId</a>.</p>',
      }),
    ),
    MilestoneNumber: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        description:
          '<p>The milestone number.</p> <p>A workload can have a maximum of 100 milestones.</p>',
      }),
    ),
    NextToken: t.Optional(
      t.String({ description: 'The token to use to retrieve the next set of results.' }),
    ),
    MaxResults: t.Optional(t.Integer({ minimum: 1, maximum: 50 })),
  }),
  ListAnswersHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListCheckDetailsParams: t.Object({
    WorkloadId: t.String({
      pattern: '[0-9a-f]{32}',
      description:
        'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
    }),
  }),
  ListCheckDetailsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListCheckDetailsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListCheckDetailsBody: t.Object({
    NextToken: t.Optional(
      t.String({ description: 'The token to use to retrieve the next set of results.' }),
    ),
    MaxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 50,
        description: 'The maximum number of results to return for this request.',
      }),
    ),
    LensArn: t.String({ description: 'Well-Architected Lens ARN.' }),
    PillarId: t.String({
      minLength: 1,
      maxLength: 64,
      description:
        '<p>The ID used to identify a pillar, for example, <code>security</code>.</p> <p>A pillar is identified by its <a>PillarReviewSummary$PillarId</a>.</p>',
    }),
    QuestionId: t.String({ minLength: 1, maxLength: 128, description: 'The ID of the question.' }),
    ChoiceId: t.String({ minLength: 1, maxLength: 64, description: 'The ID of a choice.' }),
  }),
  ListCheckSummariesParams: t.Object({
    WorkloadId: t.String({
      pattern: '[0-9a-f]{32}',
      description:
        'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
    }),
  }),
  ListCheckSummariesQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListCheckSummariesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListCheckSummariesBody: t.Object({
    NextToken: t.Optional(
      t.String({ description: 'The token to use to retrieve the next set of results.' }),
    ),
    MaxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 50,
        description: 'The maximum number of results to return for this request.',
      }),
    ),
    LensArn: t.String({ description: 'Well-Architected Lens ARN.' }),
    PillarId: t.String({
      minLength: 1,
      maxLength: 64,
      description:
        '<p>The ID used to identify a pillar, for example, <code>security</code>.</p> <p>A pillar is identified by its <a>PillarReviewSummary$PillarId</a>.</p>',
    }),
    QuestionId: t.String({ minLength: 1, maxLength: 128, description: 'The ID of the question.' }),
    ChoiceId: t.String({ minLength: 1, maxLength: 64, description: 'The ID of a choice.' }),
  }),
  ListLensReviewImprovementsParams: t.Object({
    WorkloadId: t.String({
      pattern: '[0-9a-f]{32}',
      description:
        'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
    }),
    LensAlias: t.String({
      minLength: 1,
      maxLength: 128,
      description:
        '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
    }),
  }),
  ListLensReviewImprovementsQuery: t.Object({
    PillarId: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 64,
        description:
          '<p>The ID used to identify a pillar, for example, <code>security</code>.</p> <p>A pillar is identified by its <a>PillarReviewSummary$PillarId</a>.</p>',
      }),
    ),
    MilestoneNumber: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        description:
          '<p>The milestone number.</p> <p>A workload can have a maximum of 100 milestones.</p>',
      }),
    ),
    NextToken: t.Optional(
      t.String({ description: 'The token to use to retrieve the next set of results.' }),
    ),
    MaxResults: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
  }),
  ListLensReviewImprovementsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListLensReviewsParams: t.Object({
    WorkloadId: t.String({
      pattern: '[0-9a-f]{32}',
      description:
        'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
    }),
  }),
  ListLensReviewsQuery: t.Object({
    MilestoneNumber: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        description:
          '<p>The milestone number.</p> <p>A workload can have a maximum of 100 milestones.</p>',
      }),
    ),
    NextToken: t.Optional(
      t.String({ description: 'The token to use to retrieve the next set of results.' }),
    ),
    MaxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 50,
        description: 'The maximum number of results to return for this request.',
      }),
    ),
  }),
  ListLensReviewsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListMilestonesParams: t.Object({
    WorkloadId: t.String({
      pattern: '[0-9a-f]{32}',
      description:
        'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
    }),
  }),
  ListMilestonesQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListMilestonesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListMilestonesBody: t.Object({
    NextToken: t.Optional(
      t.String({ description: 'The token to use to retrieve the next set of results.' }),
    ),
    MaxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 50,
        description: 'The maximum number of results to return for this request.',
      }),
    ),
  }),
  UpdateWorkloadShareParams: t.Object({
    ShareId: t.String({
      pattern: '[0-9a-f]{32}',
      description: 'The ID associated with the workload share.',
    }),
    WorkloadId: t.String({
      pattern: '[0-9a-f]{32}',
      description:
        'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
    }),
  }),
  UpdateWorkloadShareHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateWorkloadShareBody: t.Object({
    PermissionType: t.UnionEnum(['READONLY', 'CONTRIBUTOR'], {
      description: 'Permission granted on a workload share.',
      default: undefined,
    }),
  }),
  UpgradeLensReviewParams: t.Object({
    WorkloadId: t.String({
      pattern: '[0-9a-f]{32}',
      description:
        'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
    }),
    LensAlias: t.String({
      minLength: 1,
      maxLength: 128,
      description:
        '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
    }),
  }),
  UpgradeLensReviewHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpgradeLensReviewBody: t.Object({
    MilestoneName: t.String({
      minLength: 3,
      maxLength: 100,
      description:
        '<p>The name of the milestone in a workload.</p> <p>Milestone names must be unique within a workload.</p>',
    }),
    ClientRequestToken: t.Optional(
      t.String({
        description:
          '<p>A unique case-sensitive string used to ensure that this request is idempotent (executes only once).</p> <p>You should not reuse the same token for other requests. If you retry a request with the same client request token and the same parameters after the original request has completed successfully, the result of the original request is returned.</p> <important> <p>This token is listed as required, however, if you do not specify it, the Amazon Web Services SDKs automatically generate one for you. If you are not using the Amazon Web Services SDK or the CLI, you must provide this token or the request will fail.</p> </important>',
      }),
    ),
  }),
} as const

export type WorkloadsModel = {
  [k in keyof typeof WorkloadsModel]: UnwrapSchema<(typeof WorkloadsModel)[k]>
}
