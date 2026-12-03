import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  LensAliasSchema,
  AwsAccountIdSchema,
  AwsRegionSchema,
  WorkloadNonAwsRegionSchema,
  PillarIdSchema,
  TagValueSchema,
  TrustedAdvisorIntegrationStatusSchema,
  ApplicationArnSchema,
  ChoiceIdSchema,
  ChoiceUpdateSchema,
  NotesSchema,
} from '../components'

export const workloadsHandler = new Hono()
  .patch(
    '/workloads/:WorkloadId/associateLenses',
    sValidator(
      'param',
      type({
        WorkloadId: type('string')
          .and(/[0-9a-f]{32}/)
          .describe(
            'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
          ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        LensAliases: type(type(LensAliasSchema).array())
          .and(type('unknown[] >= 1'))
          .describe(
            '<p>List of lens aliases to associate or disassociate with a workload. Up to 10 lenses can be specified.</p> <p>Identify a lens using its <a>LensSummary$LensAlias</a>.</p>',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workloads/:WorkloadId/milestones',
    sValidator(
      'param',
      type({
        WorkloadId: type('string')
          .and(/[0-9a-f]{32}/)
          .describe(
            'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
          ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        MilestoneName: type('string')
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe(
            '<p>The name of the milestone in a workload.</p> <p>Milestone names must be unique within a workload.</p>',
          ),
        ClientRequestToken: type('string').describe(
          '<p>A unique case-sensitive string used to ensure that this request is idempotent (executes only once).</p> <p>You should not reuse the same token for other requests. If you retry a request with the same client request token and the same parameters after the original request has completed successfully, the result of the original request is returned.</p> <important> <p>This token is listed as required, however, if you do not specify it, the Amazon Web Services SDKs automatically generate one for you. If you are not using the Amazon Web Services SDK or the CLI, you must provide this token or the request will fail.</p> </important>',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workloads',
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        WorkloadName: type('string')
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe(
            '<p>The name of the workload.</p> <p>The name must be unique within an account within an Amazon Web Services Region. Spaces and capitalization are ignored when checking for uniqueness.</p>',
          ),
        Description: type('string')
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))
          .describe('The description for the workload.'),
        Environment: type("'PRODUCTION' | 'PREPRODUCTION'").describe(
          'The environment for the workload.',
        ),
        'AccountIds?': type(type(AwsAccountIdSchema).array())
          .and(type('unknown[] <= 100'))
          .describe('The list of Amazon Web Services account IDs associated with the workload.'),
        'AwsRegions?': type(type(AwsRegionSchema).array())
          .and(type('unknown[] <= 50'))
          .describe(
            'The list of Amazon Web Services Regions associated with the workload, for example, <code>us-east-2</code>, or <code>ca-central-1</code>.',
          ),
        'NonAwsRegions?': type(type(WorkloadNonAwsRegionSchema).array())
          .and(type('unknown[] <= 5'))
          .describe(' The list of non-Amazon Web Services Regions associated with the workload.'),
        'PillarPriorities?': type(PillarIdSchema)
          .array()
          .describe(
            'The priorities of the pillars, which are used to order items in the improvement plan. Each pillar is represented by its <a>PillarReviewSummary$PillarId</a>.',
          ),
        'ArchitecturalDesign?': type('string')
          .and(/^(|(https?|ftp):\/\/[^\s\/$.?#].[^\s]*)$/)
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('The URL of the architectural design for the workload.'),
        'ReviewOwner?': type('string')
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe(
            'The review owner of the workload. The name, email address, or identifier for the primary group or individual that owns the workload review process.',
          ),
        'IndustryType?': type('string')
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe(
            '<p>The industry type for the workload.</p> <p>If specified, must be one of the following:</p> <ul> <li> <p> <code>Agriculture</code> </p> </li> <li> <p> <code>Automobile</code> </p> </li> <li> <p> <code>Defense</code> </p> </li> <li> <p> <code>Design and Engineering</code> </p> </li> <li> <p> <code>Digital Advertising</code> </p> </li> <li> <p> <code>Education</code> </p> </li> <li> <p> <code>Environmental Protection</code> </p> </li> <li> <p> <code>Financial Services</code> </p> </li> <li> <p> <code>Gaming</code> </p> </li> <li> <p> <code>General Public Services</code> </p> </li> <li> <p> <code>Healthcare</code> </p> </li> <li> <p> <code>Hospitality</code> </p> </li> <li> <p> <code>InfoTech</code> </p> </li> <li> <p> <code>Justice and Public Safety</code> </p> </li> <li> <p> <code>Life Sciences</code> </p> </li> <li> <p> <code>Manufacturing</code> </p> </li> <li> <p> <code>Media &amp; Entertainment</code> </p> </li> <li> <p> <code>Mining &amp; Resources</code> </p> </li> <li> <p> <code>Oil &amp; Gas</code> </p> </li> <li> <p> <code>Power &amp; Utilities</code> </p> </li> <li> <p> <code>Professional Services</code> </p> </li> <li> <p> <code>Real Estate &amp; Construction</code> </p> </li> <li> <p> <code>Retail &amp; Wholesale</code> </p> </li> <li> <p> <code>Social Protection</code> </p> </li> <li> <p> <code>Telecommunications</code> </p> </li> <li> <p> <code>Travel, Transportation &amp; Logistics</code> </p> </li> <li> <p> <code>Other</code> </p> </li> </ul>',
          ),
        'Industry?': type('string')
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('The industry for the workload.'),
        Lenses: type(LensAliasSchema)
          .array()
          .describe(
            'The list of lenses associated with the workload. Each lens is identified by its <a>LensSummary$LensAlias</a>.',
          ),
        'Notes?': type('string')
          .narrow((data, ctx) => [...data].length <= 2084 || ctx.mustBe('at most 2084 characters'))
          .describe('The notes associated with the workload.'),
        ClientRequestToken: type('string').describe(
          '<p>A unique case-sensitive string used to ensure that this request is idempotent (executes only once).</p> <p>You should not reuse the same token for other requests. If you retry a request with the same client request token and the same parameters after the original request has completed successfully, the result of the original request is returned.</p> <important> <p>This token is listed as required, however, if you do not specify it, the Amazon Web Services SDKs automatically generate one for you. If you are not using the Amazon Web Services SDK or the CLI, you must provide this token or the request will fail.</p> </important>',
        ),
        'Tags?': type({ '[string]': TagValueSchema }).describe(
          'The tags to be associated with the workload.',
        ),
        'DiscoveryConfig?': type({
          'TrustedAdvisorIntegrationStatus?': type(TrustedAdvisorIntegrationStatusSchema).and(
            type('unknown').describe(
              'Discovery integration status in respect to Trusted Advisor for the workload.',
            ),
          ),
        }).describe('Discovery configuration associated to the workload.'),
        'Applications?': type(type(ApplicationArnSchema).array())
          .and(type('unknown[] <= 1'))
          .describe('List of AppRegistry application ARNs associated to the workload.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workloads/:WorkloadId/shares',
    sValidator(
      'param',
      type({
        WorkloadId: type('string')
          .and(/[0-9a-f]{32}/)
          .describe(
            'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
          ),
      }),
    ),
    sValidator(
      'query',
      type({
        'SharedWithPrefix?': type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        'NextToken?': type('string').describe(
          'The token to use to retrieve the next set of results.',
        ),
        'MaxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 50'),
        'Status?': type(
          "'ACCEPTED' | 'REJECTED' | 'PENDING' | 'REVOKED' | 'EXPIRED' | 'ASSOCIATING' | 'ASSOCIATED' | 'FAILED'",
        ).describe('The status of a workload share.'),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workloads/:WorkloadId/shares',
    sValidator(
      'param',
      type({
        WorkloadId: type('string')
          .and(/[0-9a-f]{32}/)
          .describe(
            'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
          ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        SharedWith: type('string')
          .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe(
            'The Amazon Web Services account ID, IAM role, organization ID, or organizational unit (OU) ID with which the workload is shared.',
          ),
        PermissionType: type("'READONLY' | 'CONTRIBUTOR'").describe(
          'Permission granted on a workload share.',
        ),
        ClientRequestToken: type('string').describe(
          '<p>A unique case-sensitive string used to ensure that this request is idempotent (executes only once).</p> <p>You should not reuse the same token for other requests. If you retry a request with the same client request token and the same parameters after the original request has completed successfully, the result of the original request is returned.</p> <important> <p>This token is listed as required, however, if you do not specify it, the Amazon Web Services SDKs automatically generate one for you. If you are not using the Amazon Web Services SDK or the CLI, you must provide this token or the request will fail.</p> </important>',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/workloads/:WorkloadId#ClientRequestToken',
    sValidator(
      'param',
      type({
        WorkloadId: type('string')
          .and(/[0-9a-f]{32}/)
          .describe(
            'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
          ),
      }),
    ),
    sValidator(
      'query',
      type({
        ClientRequestToken: type('string').describe(
          '<p>A unique case-sensitive string used to ensure that this request is idempotent (executes only once).</p> <p>You should not reuse the same token for other requests. If you retry a request with the same client request token and the same parameters after the original request has completed successfully, the result of the original request is returned.</p> <important> <p>This token is listed as required, however, if you do not specify it, the Amazon Web Services SDKs automatically generate one for you. If you are not using the Amazon Web Services SDK or the CLI, you must provide this token or the request will fail.</p> </important>',
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/workloads/:WorkloadId/shares/:ShareId#ClientRequestToken',
    sValidator(
      'param',
      type({
        ShareId: type('string')
          .and(/[0-9a-f]{32}/)
          .describe('The ID associated with the workload share.'),
        WorkloadId: type('string')
          .and(/[0-9a-f]{32}/)
          .describe(
            'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
          ),
      }),
    ),
    sValidator(
      'query',
      type({
        ClientRequestToken: type('string').describe(
          '<p>A unique case-sensitive string used to ensure that this request is idempotent (executes only once).</p> <p>You should not reuse the same token for other requests. If you retry a request with the same client request token and the same parameters after the original request has completed successfully, the result of the original request is returned.</p> <important> <p>This token is listed as required, however, if you do not specify it, the Amazon Web Services SDKs automatically generate one for you. If you are not using the Amazon Web Services SDK or the CLI, you must provide this token or the request will fail.</p> </important>',
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/workloads/:WorkloadId/disassociateLenses',
    sValidator(
      'param',
      type({
        WorkloadId: type('string')
          .and(/[0-9a-f]{32}/)
          .describe(
            'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
          ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        LensAliases: type(type(LensAliasSchema).array())
          .and(type('unknown[] >= 1'))
          .describe(
            '<p>List of lens aliases to associate or disassociate with a workload. Up to 10 lenses can be specified.</p> <p>Identify a lens using its <a>LensSummary$LensAlias</a>.</p>',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workloads/:WorkloadId/lensReviews/:LensAlias/answers/:QuestionId',
    sValidator(
      'param',
      type({
        WorkloadId: type('string')
          .and(/[0-9a-f]{32}/)
          .describe(
            'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
          ),
        LensAlias: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe(
            '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
          ),
        QuestionId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('The ID of the question.'),
      }),
    ),
    sValidator(
      'query',
      type({
        'MilestoneNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100')
          .describe(
            '<p>The milestone number.</p> <p>A workload can have a maximum of 100 milestones.</p>',
          ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/workloads/:WorkloadId/lensReviews/:LensAlias/answers/:QuestionId',
    sValidator(
      'param',
      type({
        WorkloadId: type('string')
          .and(/[0-9a-f]{32}/)
          .describe(
            'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
          ),
        LensAlias: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe(
            '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
          ),
        QuestionId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('The ID of the question.'),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        'SelectedChoices?': type(ChoiceIdSchema)
          .array()
          .describe(
            '<p>List of selected choice IDs in a question answer.</p> <p>The values entered replace the previously selected choices.</p>',
          ),
        'ChoiceUpdates?': type({ '[string]': ChoiceUpdateSchema }).describe(
          'A list of choices to update on a question in your workload. The String key corresponds to the choice ID to be updated.',
        ),
        'Notes?': type('string')
          .narrow((data, ctx) => [...data].length <= 2084 || ctx.mustBe('at most 2084 characters'))
          .describe('The notes associated with the workload.'),
        'IsApplicable?': type('boolean').describe(
          'Defines whether this question is applicable to a lens review.',
        ),
        'Reason?': type(
          "'OUT_OF_SCOPE' | 'BUSINESS_PRIORITIES' | 'ARCHITECTURE_CONSTRAINTS' | 'OTHER' | 'NONE'",
        ).describe('The reason why a question is not applicable to your workload.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workloads/:WorkloadId/lensReviews/:LensAlias',
    sValidator(
      'param',
      type({
        WorkloadId: type('string')
          .and(/[0-9a-f]{32}/)
          .describe(
            'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
          ),
        LensAlias: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe(
            '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
          ),
      }),
    ),
    sValidator(
      'query',
      type({
        'MilestoneNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100')
          .describe(
            '<p>The milestone number.</p> <p>A workload can have a maximum of 100 milestones.</p>',
          ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/workloads/:WorkloadId/lensReviews/:LensAlias',
    sValidator(
      'param',
      type({
        WorkloadId: type('string')
          .and(/[0-9a-f]{32}/)
          .describe(
            'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
          ),
        LensAlias: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe(
            '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
          ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        'LensNotes?': type('string')
          .narrow((data, ctx) => [...data].length <= 2084 || ctx.mustBe('at most 2084 characters'))
          .describe('The notes associated with the workload.'),
        'PillarNotes?': type({ '[string]': NotesSchema }).describe(
          'List of pillar notes of a lens review in a workload.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workloads/:WorkloadId/lensReviews/:LensAlias/report',
    sValidator(
      'param',
      type({
        WorkloadId: type('string')
          .and(/[0-9a-f]{32}/)
          .describe(
            'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
          ),
        LensAlias: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe(
            '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
          ),
      }),
    ),
    sValidator(
      'query',
      type({
        'MilestoneNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100')
          .describe(
            '<p>The milestone number.</p> <p>A workload can have a maximum of 100 milestones.</p>',
          ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workloads/:WorkloadId/milestones/:MilestoneNumber',
    sValidator(
      'param',
      type({
        WorkloadId: type('string')
          .and(/[0-9a-f]{32}/)
          .describe(
            'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
          ),
        MilestoneNumber: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100')
          .describe(
            '<p>The milestone number.</p> <p>A workload can have a maximum of 100 milestones.</p>',
          ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workloads/:WorkloadId',
    sValidator(
      'param',
      type({
        WorkloadId: type('string')
          .and(/[0-9a-f]{32}/)
          .describe(
            'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
          ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/workloads/:WorkloadId',
    sValidator(
      'param',
      type({
        WorkloadId: type('string')
          .and(/[0-9a-f]{32}/)
          .describe(
            'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
          ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        'WorkloadName?': type('string')
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe(
            '<p>The name of the workload.</p> <p>The name must be unique within an account within an Amazon Web Services Region. Spaces and capitalization are ignored when checking for uniqueness.</p>',
          ),
        'Description?': type('string')
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))
          .describe('The description for the workload.'),
        'Environment?': type("'PRODUCTION' | 'PREPRODUCTION'").describe(
          'The environment for the workload.',
        ),
        'AccountIds?': type(type(AwsAccountIdSchema).array())
          .and(type('unknown[] <= 100'))
          .describe('The list of Amazon Web Services account IDs associated with the workload.'),
        'AwsRegions?': type(type(AwsRegionSchema).array())
          .and(type('unknown[] <= 50'))
          .describe(
            'The list of Amazon Web Services Regions associated with the workload, for example, <code>us-east-2</code>, or <code>ca-central-1</code>.',
          ),
        'NonAwsRegions?': type(type(WorkloadNonAwsRegionSchema).array())
          .and(type('unknown[] <= 5'))
          .describe(' The list of non-Amazon Web Services Regions associated with the workload.'),
        'PillarPriorities?': type(PillarIdSchema)
          .array()
          .describe(
            'The priorities of the pillars, which are used to order items in the improvement plan. Each pillar is represented by its <a>PillarReviewSummary$PillarId</a>.',
          ),
        'ArchitecturalDesign?': type('string')
          .and(/^(|(https?|ftp):\/\/[^\s\/$.?#].[^\s]*)$/)
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('The URL of the architectural design for the workload.'),
        'ReviewOwner?': type('string')
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe(
            'The review owner of the workload. The name, email address, or identifier for the primary group or individual that owns the workload review process.',
          ),
        'IsReviewOwnerUpdateAcknowledged?': type('boolean').describe(
          '<p>Flag indicating whether the workload owner has acknowledged that the <i>Review owner</i> field is required.</p> <p>If a <b>Review owner</b> is not added to the workload within 60 days of acknowledgement, access to the workload is restricted until an owner is added.</p>',
        ),
        'IndustryType?': type('string')
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe(
            '<p>The industry type for the workload.</p> <p>If specified, must be one of the following:</p> <ul> <li> <p> <code>Agriculture</code> </p> </li> <li> <p> <code>Automobile</code> </p> </li> <li> <p> <code>Defense</code> </p> </li> <li> <p> <code>Design and Engineering</code> </p> </li> <li> <p> <code>Digital Advertising</code> </p> </li> <li> <p> <code>Education</code> </p> </li> <li> <p> <code>Environmental Protection</code> </p> </li> <li> <p> <code>Financial Services</code> </p> </li> <li> <p> <code>Gaming</code> </p> </li> <li> <p> <code>General Public Services</code> </p> </li> <li> <p> <code>Healthcare</code> </p> </li> <li> <p> <code>Hospitality</code> </p> </li> <li> <p> <code>InfoTech</code> </p> </li> <li> <p> <code>Justice and Public Safety</code> </p> </li> <li> <p> <code>Life Sciences</code> </p> </li> <li> <p> <code>Manufacturing</code> </p> </li> <li> <p> <code>Media &amp; Entertainment</code> </p> </li> <li> <p> <code>Mining &amp; Resources</code> </p> </li> <li> <p> <code>Oil &amp; Gas</code> </p> </li> <li> <p> <code>Power &amp; Utilities</code> </p> </li> <li> <p> <code>Professional Services</code> </p> </li> <li> <p> <code>Real Estate &amp; Construction</code> </p> </li> <li> <p> <code>Retail &amp; Wholesale</code> </p> </li> <li> <p> <code>Social Protection</code> </p> </li> <li> <p> <code>Telecommunications</code> </p> </li> <li> <p> <code>Travel, Transportation &amp; Logistics</code> </p> </li> <li> <p> <code>Other</code> </p> </li> </ul>',
          ),
        'Industry?': type('string')
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('The industry for the workload.'),
        'Notes?': type('string')
          .narrow((data, ctx) => [...data].length <= 2084 || ctx.mustBe('at most 2084 characters'))
          .describe('The notes associated with the workload.'),
        'ImprovementStatus?': type(
          "'NOT_APPLICABLE' | 'NOT_STARTED' | 'IN_PROGRESS' | 'COMPLETE' | 'RISK_ACKNOWLEDGED'",
        ).describe('The improvement status for a workload.'),
        'DiscoveryConfig?': type({
          'TrustedAdvisorIntegrationStatus?': type(TrustedAdvisorIntegrationStatusSchema).and(
            type('unknown').describe(
              'Discovery integration status in respect to Trusted Advisor for the workload.',
            ),
          ),
        }).describe('Discovery configuration associated to the workload.'),
        'Applications?': type(type(ApplicationArnSchema).array())
          .and(type('unknown[] <= 1'))
          .describe('List of AppRegistry application ARNs to associate to the workload.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workloads/:WorkloadId/lensReviews/:LensAlias/answers',
    sValidator(
      'param',
      type({
        WorkloadId: type('string')
          .and(/[0-9a-f]{32}/)
          .describe(
            'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
          ),
        LensAlias: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe(
            '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
          ),
      }),
    ),
    sValidator(
      'query',
      type({
        'PillarId?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            '<p>The ID used to identify a pillar, for example, <code>security</code>.</p> <p>A pillar is identified by its <a>PillarReviewSummary$PillarId</a>.</p>',
          ),
        'MilestoneNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100')
          .describe(
            '<p>The milestone number.</p> <p>A workload can have a maximum of 100 milestones.</p>',
          ),
        'NextToken?': type('string').describe(
          'The token to use to retrieve the next set of results.',
        ),
        'MaxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 50'),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workloads/:WorkloadId/checks',
    sValidator(
      'param',
      type({
        WorkloadId: type('string')
          .and(/[0-9a-f]{32}/)
          .describe(
            'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
          ),
      }),
    ),
    sValidator('query', type({ 'MaxResults?': 'string', 'NextToken?': 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        'NextToken?': type('string').describe(
          'The token to use to retrieve the next set of results.',
        ),
        'MaxResults?': type('number.integer >= 1 & number.integer <= 50').describe(
          'The maximum number of results to return for this request.',
        ),
        LensArn: type('string').describe('Well-Architected Lens ARN.'),
        PillarId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            '<p>The ID used to identify a pillar, for example, <code>security</code>.</p> <p>A pillar is identified by its <a>PillarReviewSummary$PillarId</a>.</p>',
          ),
        QuestionId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('The ID of the question.'),
        ChoiceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The ID of a choice.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workloads/:WorkloadId/checkSummaries',
    sValidator(
      'param',
      type({
        WorkloadId: type('string')
          .and(/[0-9a-f]{32}/)
          .describe(
            'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
          ),
      }),
    ),
    sValidator('query', type({ 'MaxResults?': 'string', 'NextToken?': 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        'NextToken?': type('string').describe(
          'The token to use to retrieve the next set of results.',
        ),
        'MaxResults?': type('number.integer >= 1 & number.integer <= 50').describe(
          'The maximum number of results to return for this request.',
        ),
        LensArn: type('string').describe('Well-Architected Lens ARN.'),
        PillarId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            '<p>The ID used to identify a pillar, for example, <code>security</code>.</p> <p>A pillar is identified by its <a>PillarReviewSummary$PillarId</a>.</p>',
          ),
        QuestionId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('The ID of the question.'),
        ChoiceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The ID of a choice.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workloads/:WorkloadId/lensReviews/:LensAlias/improvements',
    sValidator(
      'param',
      type({
        WorkloadId: type('string')
          .and(/[0-9a-f]{32}/)
          .describe(
            'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
          ),
        LensAlias: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe(
            '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
          ),
      }),
    ),
    sValidator(
      'query',
      type({
        'PillarId?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            '<p>The ID used to identify a pillar, for example, <code>security</code>.</p> <p>A pillar is identified by its <a>PillarReviewSummary$PillarId</a>.</p>',
          ),
        'MilestoneNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100')
          .describe(
            '<p>The milestone number.</p> <p>A workload can have a maximum of 100 milestones.</p>',
          ),
        'NextToken?': type('string').describe(
          'The token to use to retrieve the next set of results.',
        ),
        'MaxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workloads/:WorkloadId/lensReviews',
    sValidator(
      'param',
      type({
        WorkloadId: type('string')
          .and(/[0-9a-f]{32}/)
          .describe(
            'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
          ),
      }),
    ),
    sValidator(
      'query',
      type({
        'MilestoneNumber?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100')
          .describe(
            '<p>The milestone number.</p> <p>A workload can have a maximum of 100 milestones.</p>',
          ),
        'NextToken?': type('string').describe(
          'The token to use to retrieve the next set of results.',
        ),
        'MaxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 50')
          .describe('The maximum number of results to return for this request.'),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workloads/:WorkloadId/milestonesSummaries',
    sValidator(
      'param',
      type({
        WorkloadId: type('string')
          .and(/[0-9a-f]{32}/)
          .describe(
            'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
          ),
      }),
    ),
    sValidator('query', type({ 'MaxResults?': 'string', 'NextToken?': 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        'NextToken?': type('string').describe(
          'The token to use to retrieve the next set of results.',
        ),
        'MaxResults?': type('number.integer >= 1 & number.integer <= 50').describe(
          'The maximum number of results to return for this request.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/workloads/:WorkloadId/shares/:ShareId',
    sValidator(
      'param',
      type({
        ShareId: type('string')
          .and(/[0-9a-f]{32}/)
          .describe('The ID associated with the workload share.'),
        WorkloadId: type('string')
          .and(/[0-9a-f]{32}/)
          .describe(
            'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
          ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        PermissionType: type("'READONLY' | 'CONTRIBUTOR'").describe(
          'Permission granted on a workload share.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/workloads/:WorkloadId/lensReviews/:LensAlias/upgrade',
    sValidator(
      'param',
      type({
        WorkloadId: type('string')
          .and(/[0-9a-f]{32}/)
          .describe(
            'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
          ),
        LensAlias: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe(
            '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
          ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        MilestoneName: type('string')
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe(
            '<p>The name of the milestone in a workload.</p> <p>Milestone names must be unique within a workload.</p>',
          ),
        'ClientRequestToken?': type('string').describe(
          '<p>A unique case-sensitive string used to ensure that this request is idempotent (executes only once).</p> <p>You should not reuse the same token for other requests. If you retry a request with the same client request token and the same parameters after the original request has completed successfully, the result of the original request is returned.</p> <important> <p>This token is listed as required, however, if you do not specify it, the Amazon Web Services SDKs automatically generate one for you. If you are not using the Amazon Web Services SDK or the CLI, you must provide this token or the request will fail.</p> </important>',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
