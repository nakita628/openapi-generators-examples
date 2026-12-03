import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator(
      'param',
      Type.Object({
        WorkloadId: Type.String({
          pattern: '[0-9a-f]{32}',
          description:
            'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        LensAliases: Type.Array(LensAliasSchema, {
          minItems: 1,
          description:
            '<p>List of lens aliases to associate or disassociate with a workload. Up to 10 lenses can be specified.</p> <p>Identify a lens using its <a>LensSummary$LensAlias</a>.</p>',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workloads/:WorkloadId/milestones',
    tbValidator(
      'param',
      Type.Object({
        WorkloadId: Type.String({
          pattern: '[0-9a-f]{32}',
          description:
            'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        MilestoneName: Type.String({
          minLength: 3,
          maxLength: 100,
          description:
            '<p>The name of the milestone in a workload.</p> <p>Milestone names must be unique within a workload.</p>',
        }),
        ClientRequestToken: Type.String({
          description:
            '<p>A unique case-sensitive string used to ensure that this request is idempotent (executes only once).</p> <p>You should not reuse the same token for other requests. If you retry a request with the same client request token and the same parameters after the original request has completed successfully, the result of the original request is returned.</p> <important> <p>This token is listed as required, however, if you do not specify it, the Amazon Web Services SDKs automatically generate one for you. If you are not using the Amazon Web Services SDK or the CLI, you must provide this token or the request will fail.</p> </important>',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workloads',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        WorkloadName: Type.String({
          minLength: 3,
          maxLength: 100,
          description:
            '<p>The name of the workload.</p> <p>The name must be unique within an account within an Amazon Web Services Region. Spaces and capitalization are ignored when checking for uniqueness.</p>',
        }),
        Description: Type.String({
          minLength: 3,
          maxLength: 250,
          description: 'The description for the workload.',
        }),
        Environment: Type.Union([Type.Literal('PRODUCTION'), Type.Literal('PREPRODUCTION')], {
          description: 'The environment for the workload.',
        }),
        AccountIds: Type.Optional(
          Type.Array(AwsAccountIdSchema, {
            maxItems: 100,
            description:
              'The list of Amazon Web Services account IDs associated with the workload.',
          }),
        ),
        AwsRegions: Type.Optional(
          Type.Array(AwsRegionSchema, {
            maxItems: 50,
            description:
              'The list of Amazon Web Services Regions associated with the workload, for example, <code>us-east-2</code>, or <code>ca-central-1</code>.',
          }),
        ),
        NonAwsRegions: Type.Optional(
          Type.Array(WorkloadNonAwsRegionSchema, {
            maxItems: 5,
            description:
              ' The list of non-Amazon Web Services Regions associated with the workload.',
          }),
        ),
        PillarPriorities: Type.Optional(
          Type.Array(PillarIdSchema, {
            description:
              'The priorities of the pillars, which are used to order items in the improvement plan. Each pillar is represented by its <a>PillarReviewSummary$PillarId</a>.',
          }),
        ),
        ArchitecturalDesign: Type.Optional(
          Type.String({
            pattern: '^(|(https?|ftp):\\/\\/[^\\s/$.?#].[^\\s]*)$',
            maxLength: 2048,
            description: 'The URL of the architectural design for the workload.',
          }),
        ),
        ReviewOwner: Type.Optional(
          Type.String({
            minLength: 3,
            maxLength: 255,
            description:
              'The review owner of the workload. The name, email address, or identifier for the primary group or individual that owns the workload review process.',
          }),
        ),
        IndustryType: Type.Optional(
          Type.String({
            maxLength: 100,
            description:
              '<p>The industry type for the workload.</p> <p>If specified, must be one of the following:</p> <ul> <li> <p> <code>Agriculture</code> </p> </li> <li> <p> <code>Automobile</code> </p> </li> <li> <p> <code>Defense</code> </p> </li> <li> <p> <code>Design and Engineering</code> </p> </li> <li> <p> <code>Digital Advertising</code> </p> </li> <li> <p> <code>Education</code> </p> </li> <li> <p> <code>Environmental Protection</code> </p> </li> <li> <p> <code>Financial Services</code> </p> </li> <li> <p> <code>Gaming</code> </p> </li> <li> <p> <code>General Public Services</code> </p> </li> <li> <p> <code>Healthcare</code> </p> </li> <li> <p> <code>Hospitality</code> </p> </li> <li> <p> <code>InfoTech</code> </p> </li> <li> <p> <code>Justice and Public Safety</code> </p> </li> <li> <p> <code>Life Sciences</code> </p> </li> <li> <p> <code>Manufacturing</code> </p> </li> <li> <p> <code>Media &amp; Entertainment</code> </p> </li> <li> <p> <code>Mining &amp; Resources</code> </p> </li> <li> <p> <code>Oil &amp; Gas</code> </p> </li> <li> <p> <code>Power &amp; Utilities</code> </p> </li> <li> <p> <code>Professional Services</code> </p> </li> <li> <p> <code>Real Estate &amp; Construction</code> </p> </li> <li> <p> <code>Retail &amp; Wholesale</code> </p> </li> <li> <p> <code>Social Protection</code> </p> </li> <li> <p> <code>Telecommunications</code> </p> </li> <li> <p> <code>Travel, Transportation &amp; Logistics</code> </p> </li> <li> <p> <code>Other</code> </p> </li> </ul>',
          }),
        ),
        Industry: Type.Optional(
          Type.String({ maxLength: 100, description: 'The industry for the workload.' }),
        ),
        Lenses: Type.Array(LensAliasSchema, {
          description:
            'The list of lenses associated with the workload. Each lens is identified by its <a>LensSummary$LensAlias</a>.',
        }),
        Notes: Type.Optional(
          Type.String({ maxLength: 2084, description: 'The notes associated with the workload.' }),
        ),
        ClientRequestToken: Type.String({
          description:
            '<p>A unique case-sensitive string used to ensure that this request is idempotent (executes only once).</p> <p>You should not reuse the same token for other requests. If you retry a request with the same client request token and the same parameters after the original request has completed successfully, the result of the original request is returned.</p> <important> <p>This token is listed as required, however, if you do not specify it, the Amazon Web Services SDKs automatically generate one for you. If you are not using the Amazon Web Services SDK or the CLI, you must provide this token or the request will fail.</p> </important>',
        }),
        Tags: Type.Optional(
          Type.Record(Type.String(), TagValueSchema, {
            minProperties: 1,
            maxProperties: 50,
            description: 'The tags to be associated with the workload.',
          }),
        ),
        DiscoveryConfig: Type.Optional(
          Type.Object(
            {
              TrustedAdvisorIntegrationStatus: Type.Optional(
                Type.Intersect([
                  TrustedAdvisorIntegrationStatusSchema,
                  Type.Any({
                    description:
                      'Discovery integration status in respect to Trusted Advisor for the workload.',
                  }),
                ]),
              ),
            },
            { description: 'Discovery configuration associated to the workload.' },
          ),
        ),
        Applications: Type.Optional(
          Type.Array(ApplicationArnSchema, {
            maxItems: 1,
            description: 'List of AppRegistry application ARNs associated to the workload.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workloads/:WorkloadId/shares',
    tbValidator(
      'param',
      Type.Object({
        WorkloadId: Type.String({
          pattern: '[0-9a-f]{32}',
          description:
            'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        SharedWithPrefix: Type.Optional(Type.String({ maxLength: 100 })),
        NextToken: Type.Optional(
          Type.String({ description: 'The token to use to retrieve the next set of results.' }),
        ),
        MaxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        Status: Type.Optional(
          Type.Union(
            [
              Type.Literal('ACCEPTED'),
              Type.Literal('REJECTED'),
              Type.Literal('PENDING'),
              Type.Literal('REVOKED'),
              Type.Literal('EXPIRED'),
              Type.Literal('ASSOCIATING'),
              Type.Literal('ASSOCIATED'),
              Type.Literal('FAILED'),
            ],
            { description: 'The status of a workload share.' },
          ),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workloads/:WorkloadId/shares',
    tbValidator(
      'param',
      Type.Object({
        WorkloadId: Type.String({
          pattern: '[0-9a-f]{32}',
          description:
            'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        SharedWith: Type.String({
          minLength: 12,
          maxLength: 2048,
          description:
            'The Amazon Web Services account ID, IAM role, organization ID, or organizational unit (OU) ID with which the workload is shared.',
        }),
        PermissionType: Type.Union([Type.Literal('READONLY'), Type.Literal('CONTRIBUTOR')], {
          description: 'Permission granted on a workload share.',
        }),
        ClientRequestToken: Type.String({
          description:
            '<p>A unique case-sensitive string used to ensure that this request is idempotent (executes only once).</p> <p>You should not reuse the same token for other requests. If you retry a request with the same client request token and the same parameters after the original request has completed successfully, the result of the original request is returned.</p> <important> <p>This token is listed as required, however, if you do not specify it, the Amazon Web Services SDKs automatically generate one for you. If you are not using the Amazon Web Services SDK or the CLI, you must provide this token or the request will fail.</p> </important>',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/workloads/:WorkloadId#ClientRequestToken',
    tbValidator(
      'param',
      Type.Object({
        WorkloadId: Type.String({
          pattern: '[0-9a-f]{32}',
          description:
            'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        ClientRequestToken: Type.String({
          description:
            '<p>A unique case-sensitive string used to ensure that this request is idempotent (executes only once).</p> <p>You should not reuse the same token for other requests. If you retry a request with the same client request token and the same parameters after the original request has completed successfully, the result of the original request is returned.</p> <important> <p>This token is listed as required, however, if you do not specify it, the Amazon Web Services SDKs automatically generate one for you. If you are not using the Amazon Web Services SDK or the CLI, you must provide this token or the request will fail.</p> </important>',
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/workloads/:WorkloadId/shares/:ShareId#ClientRequestToken',
    tbValidator(
      'param',
      Type.Object({
        ShareId: Type.String({
          pattern: '[0-9a-f]{32}',
          description: 'The ID associated with the workload share.',
        }),
        WorkloadId: Type.String({
          pattern: '[0-9a-f]{32}',
          description:
            'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        ClientRequestToken: Type.String({
          description:
            '<p>A unique case-sensitive string used to ensure that this request is idempotent (executes only once).</p> <p>You should not reuse the same token for other requests. If you retry a request with the same client request token and the same parameters after the original request has completed successfully, the result of the original request is returned.</p> <important> <p>This token is listed as required, however, if you do not specify it, the Amazon Web Services SDKs automatically generate one for you. If you are not using the Amazon Web Services SDK or the CLI, you must provide this token or the request will fail.</p> </important>',
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/workloads/:WorkloadId/disassociateLenses',
    tbValidator(
      'param',
      Type.Object({
        WorkloadId: Type.String({
          pattern: '[0-9a-f]{32}',
          description:
            'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        LensAliases: Type.Array(LensAliasSchema, {
          minItems: 1,
          description:
            '<p>List of lens aliases to associate or disassociate with a workload. Up to 10 lenses can be specified.</p> <p>Identify a lens using its <a>LensSummary$LensAlias</a>.</p>',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workloads/:WorkloadId/lensReviews/:LensAlias/answers/:QuestionId',
    tbValidator(
      'param',
      Type.Object({
        WorkloadId: Type.String({
          pattern: '[0-9a-f]{32}',
          description:
            'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
        }),
        LensAlias: Type.String({
          minLength: 1,
          maxLength: 128,
          description:
            '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
        }),
        QuestionId: Type.String({
          minLength: 1,
          maxLength: 128,
          description: 'The ID of the question.',
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        MilestoneNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/workloads/:WorkloadId/lensReviews/:LensAlias/answers/:QuestionId',
    tbValidator(
      'param',
      Type.Object({
        WorkloadId: Type.String({
          pattern: '[0-9a-f]{32}',
          description:
            'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
        }),
        LensAlias: Type.String({
          minLength: 1,
          maxLength: 128,
          description:
            '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
        }),
        QuestionId: Type.String({
          minLength: 1,
          maxLength: 128,
          description: 'The ID of the question.',
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        SelectedChoices: Type.Optional(
          Type.Array(ChoiceIdSchema, {
            description:
              '<p>List of selected choice IDs in a question answer.</p> <p>The values entered replace the previously selected choices.</p>',
          }),
        ),
        ChoiceUpdates: Type.Optional(
          Type.Record(Type.String(), ChoiceUpdateSchema, {
            description:
              'A list of choices to update on a question in your workload. The String key corresponds to the choice ID to be updated.',
          }),
        ),
        Notes: Type.Optional(
          Type.String({ maxLength: 2084, description: 'The notes associated with the workload.' }),
        ),
        IsApplicable: Type.Optional(
          Type.Boolean({
            description: 'Defines whether this question is applicable to a lens review.',
          }),
        ),
        Reason: Type.Optional(
          Type.Union(
            [
              Type.Literal('OUT_OF_SCOPE'),
              Type.Literal('BUSINESS_PRIORITIES'),
              Type.Literal('ARCHITECTURE_CONSTRAINTS'),
              Type.Literal('OTHER'),
              Type.Literal('NONE'),
            ],
            { description: 'The reason why a question is not applicable to your workload.' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workloads/:WorkloadId/lensReviews/:LensAlias',
    tbValidator(
      'param',
      Type.Object({
        WorkloadId: Type.String({
          pattern: '[0-9a-f]{32}',
          description:
            'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
        }),
        LensAlias: Type.String({
          minLength: 1,
          maxLength: 128,
          description:
            '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        MilestoneNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/workloads/:WorkloadId/lensReviews/:LensAlias',
    tbValidator(
      'param',
      Type.Object({
        WorkloadId: Type.String({
          pattern: '[0-9a-f]{32}',
          description:
            'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
        }),
        LensAlias: Type.String({
          minLength: 1,
          maxLength: 128,
          description:
            '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        LensNotes: Type.Optional(
          Type.String({ maxLength: 2084, description: 'The notes associated with the workload.' }),
        ),
        PillarNotes: Type.Optional(
          Type.Record(Type.String(), NotesSchema, {
            description: 'List of pillar notes of a lens review in a workload.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workloads/:WorkloadId/lensReviews/:LensAlias/report',
    tbValidator(
      'param',
      Type.Object({
        WorkloadId: Type.String({
          pattern: '[0-9a-f]{32}',
          description:
            'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
        }),
        LensAlias: Type.String({
          minLength: 1,
          maxLength: 128,
          description:
            '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        MilestoneNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workloads/:WorkloadId/milestones/:MilestoneNumber',
    tbValidator(
      'param',
      Type.Object({
        WorkloadId: Type.String({
          pattern: '[0-9a-f]{32}',
          description:
            'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
        }),
        MilestoneNumber: Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
            (value) => Number(value) <= 100,
            () => 'must be <= 100',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workloads/:WorkloadId',
    tbValidator(
      'param',
      Type.Object({
        WorkloadId: Type.String({
          pattern: '[0-9a-f]{32}',
          description:
            'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/workloads/:WorkloadId',
    tbValidator(
      'param',
      Type.Object({
        WorkloadId: Type.String({
          pattern: '[0-9a-f]{32}',
          description:
            'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        WorkloadName: Type.Optional(
          Type.String({
            minLength: 3,
            maxLength: 100,
            description:
              '<p>The name of the workload.</p> <p>The name must be unique within an account within an Amazon Web Services Region. Spaces and capitalization are ignored when checking for uniqueness.</p>',
          }),
        ),
        Description: Type.Optional(
          Type.String({
            minLength: 3,
            maxLength: 250,
            description: 'The description for the workload.',
          }),
        ),
        Environment: Type.Optional(
          Type.Union([Type.Literal('PRODUCTION'), Type.Literal('PREPRODUCTION')], {
            description: 'The environment for the workload.',
          }),
        ),
        AccountIds: Type.Optional(
          Type.Array(AwsAccountIdSchema, {
            maxItems: 100,
            description:
              'The list of Amazon Web Services account IDs associated with the workload.',
          }),
        ),
        AwsRegions: Type.Optional(
          Type.Array(AwsRegionSchema, {
            maxItems: 50,
            description:
              'The list of Amazon Web Services Regions associated with the workload, for example, <code>us-east-2</code>, or <code>ca-central-1</code>.',
          }),
        ),
        NonAwsRegions: Type.Optional(
          Type.Array(WorkloadNonAwsRegionSchema, {
            maxItems: 5,
            description:
              ' The list of non-Amazon Web Services Regions associated with the workload.',
          }),
        ),
        PillarPriorities: Type.Optional(
          Type.Array(PillarIdSchema, {
            description:
              'The priorities of the pillars, which are used to order items in the improvement plan. Each pillar is represented by its <a>PillarReviewSummary$PillarId</a>.',
          }),
        ),
        ArchitecturalDesign: Type.Optional(
          Type.String({
            pattern: '^(|(https?|ftp):\\/\\/[^\\s/$.?#].[^\\s]*)$',
            maxLength: 2048,
            description: 'The URL of the architectural design for the workload.',
          }),
        ),
        ReviewOwner: Type.Optional(
          Type.String({
            minLength: 3,
            maxLength: 255,
            description:
              'The review owner of the workload. The name, email address, or identifier for the primary group or individual that owns the workload review process.',
          }),
        ),
        IsReviewOwnerUpdateAcknowledged: Type.Optional(
          Type.Boolean({
            description:
              '<p>Flag indicating whether the workload owner has acknowledged that the <i>Review owner</i> field is required.</p> <p>If a <b>Review owner</b> is not added to the workload within 60 days of acknowledgement, access to the workload is restricted until an owner is added.</p>',
          }),
        ),
        IndustryType: Type.Optional(
          Type.String({
            maxLength: 100,
            description:
              '<p>The industry type for the workload.</p> <p>If specified, must be one of the following:</p> <ul> <li> <p> <code>Agriculture</code> </p> </li> <li> <p> <code>Automobile</code> </p> </li> <li> <p> <code>Defense</code> </p> </li> <li> <p> <code>Design and Engineering</code> </p> </li> <li> <p> <code>Digital Advertising</code> </p> </li> <li> <p> <code>Education</code> </p> </li> <li> <p> <code>Environmental Protection</code> </p> </li> <li> <p> <code>Financial Services</code> </p> </li> <li> <p> <code>Gaming</code> </p> </li> <li> <p> <code>General Public Services</code> </p> </li> <li> <p> <code>Healthcare</code> </p> </li> <li> <p> <code>Hospitality</code> </p> </li> <li> <p> <code>InfoTech</code> </p> </li> <li> <p> <code>Justice and Public Safety</code> </p> </li> <li> <p> <code>Life Sciences</code> </p> </li> <li> <p> <code>Manufacturing</code> </p> </li> <li> <p> <code>Media &amp; Entertainment</code> </p> </li> <li> <p> <code>Mining &amp; Resources</code> </p> </li> <li> <p> <code>Oil &amp; Gas</code> </p> </li> <li> <p> <code>Power &amp; Utilities</code> </p> </li> <li> <p> <code>Professional Services</code> </p> </li> <li> <p> <code>Real Estate &amp; Construction</code> </p> </li> <li> <p> <code>Retail &amp; Wholesale</code> </p> </li> <li> <p> <code>Social Protection</code> </p> </li> <li> <p> <code>Telecommunications</code> </p> </li> <li> <p> <code>Travel, Transportation &amp; Logistics</code> </p> </li> <li> <p> <code>Other</code> </p> </li> </ul>',
          }),
        ),
        Industry: Type.Optional(
          Type.String({ maxLength: 100, description: 'The industry for the workload.' }),
        ),
        Notes: Type.Optional(
          Type.String({ maxLength: 2084, description: 'The notes associated with the workload.' }),
        ),
        ImprovementStatus: Type.Optional(
          Type.Union(
            [
              Type.Literal('NOT_APPLICABLE'),
              Type.Literal('NOT_STARTED'),
              Type.Literal('IN_PROGRESS'),
              Type.Literal('COMPLETE'),
              Type.Literal('RISK_ACKNOWLEDGED'),
            ],
            { description: 'The improvement status for a workload.' },
          ),
        ),
        DiscoveryConfig: Type.Optional(
          Type.Object(
            {
              TrustedAdvisorIntegrationStatus: Type.Optional(
                Type.Intersect([
                  TrustedAdvisorIntegrationStatusSchema,
                  Type.Any({
                    description:
                      'Discovery integration status in respect to Trusted Advisor for the workload.',
                  }),
                ]),
              ),
            },
            { description: 'Discovery configuration associated to the workload.' },
          ),
        ),
        Applications: Type.Optional(
          Type.Array(ApplicationArnSchema, {
            maxItems: 1,
            description: 'List of AppRegistry application ARNs to associate to the workload.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workloads/:WorkloadId/lensReviews/:LensAlias/answers',
    tbValidator(
      'param',
      Type.Object({
        WorkloadId: Type.String({
          pattern: '[0-9a-f]{32}',
          description:
            'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
        }),
        LensAlias: Type.String({
          minLength: 1,
          maxLength: 128,
          description:
            '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        PillarId: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 64,
            description:
              '<p>The ID used to identify a pillar, for example, <code>security</code>.</p> <p>A pillar is identified by its <a>PillarReviewSummary$PillarId</a>.</p>',
          }),
        ),
        MilestoneNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        NextToken: Type.Optional(
          Type.String({ description: 'The token to use to retrieve the next set of results.' }),
        ),
        MaxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workloads/:WorkloadId/checks',
    tbValidator(
      'param',
      Type.Object({
        WorkloadId: Type.String({
          pattern: '[0-9a-f]{32}',
          description:
            'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        NextToken: Type.Optional(
          Type.String({ description: 'The token to use to retrieve the next set of results.' }),
        ),
        MaxResults: Type.Optional(
          Type.Integer({
            minimum: 1,
            maximum: 50,
            description: 'The maximum number of results to return for this request.',
          }),
        ),
        LensArn: Type.String({ description: 'Well-Architected Lens ARN.' }),
        PillarId: Type.String({
          minLength: 1,
          maxLength: 64,
          description:
            '<p>The ID used to identify a pillar, for example, <code>security</code>.</p> <p>A pillar is identified by its <a>PillarReviewSummary$PillarId</a>.</p>',
        }),
        QuestionId: Type.String({
          minLength: 1,
          maxLength: 128,
          description: 'The ID of the question.',
        }),
        ChoiceId: Type.String({ minLength: 1, maxLength: 64, description: 'The ID of a choice.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workloads/:WorkloadId/checkSummaries',
    tbValidator(
      'param',
      Type.Object({
        WorkloadId: Type.String({
          pattern: '[0-9a-f]{32}',
          description:
            'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        NextToken: Type.Optional(
          Type.String({ description: 'The token to use to retrieve the next set of results.' }),
        ),
        MaxResults: Type.Optional(
          Type.Integer({
            minimum: 1,
            maximum: 50,
            description: 'The maximum number of results to return for this request.',
          }),
        ),
        LensArn: Type.String({ description: 'Well-Architected Lens ARN.' }),
        PillarId: Type.String({
          minLength: 1,
          maxLength: 64,
          description:
            '<p>The ID used to identify a pillar, for example, <code>security</code>.</p> <p>A pillar is identified by its <a>PillarReviewSummary$PillarId</a>.</p>',
        }),
        QuestionId: Type.String({
          minLength: 1,
          maxLength: 128,
          description: 'The ID of the question.',
        }),
        ChoiceId: Type.String({ minLength: 1, maxLength: 64, description: 'The ID of a choice.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workloads/:WorkloadId/lensReviews/:LensAlias/improvements',
    tbValidator(
      'param',
      Type.Object({
        WorkloadId: Type.String({
          pattern: '[0-9a-f]{32}',
          description:
            'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
        }),
        LensAlias: Type.String({
          minLength: 1,
          maxLength: 128,
          description:
            '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        PillarId: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 64,
            description:
              '<p>The ID used to identify a pillar, for example, <code>security</code>.</p> <p>A pillar is identified by its <a>PillarReviewSummary$PillarId</a>.</p>',
          }),
        ),
        MilestoneNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        NextToken: Type.Optional(
          Type.String({ description: 'The token to use to retrieve the next set of results.' }),
        ),
        MaxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workloads/:WorkloadId/lensReviews',
    tbValidator(
      'param',
      Type.Object({
        WorkloadId: Type.String({
          pattern: '[0-9a-f]{32}',
          description:
            'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        MilestoneNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        NextToken: Type.Optional(
          Type.String({ description: 'The token to use to retrieve the next set of results.' }),
        ),
        MaxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workloads/:WorkloadId/milestonesSummaries',
    tbValidator(
      'param',
      Type.Object({
        WorkloadId: Type.String({
          pattern: '[0-9a-f]{32}',
          description:
            'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        NextToken: Type.Optional(
          Type.String({ description: 'The token to use to retrieve the next set of results.' }),
        ),
        MaxResults: Type.Optional(
          Type.Integer({
            minimum: 1,
            maximum: 50,
            description: 'The maximum number of results to return for this request.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/workloads/:WorkloadId/shares/:ShareId',
    tbValidator(
      'param',
      Type.Object({
        ShareId: Type.String({
          pattern: '[0-9a-f]{32}',
          description: 'The ID associated with the workload share.',
        }),
        WorkloadId: Type.String({
          pattern: '[0-9a-f]{32}',
          description:
            'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        PermissionType: Type.Union([Type.Literal('READONLY'), Type.Literal('CONTRIBUTOR')], {
          description: 'Permission granted on a workload share.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/workloads/:WorkloadId/lensReviews/:LensAlias/upgrade',
    tbValidator(
      'param',
      Type.Object({
        WorkloadId: Type.String({
          pattern: '[0-9a-f]{32}',
          description:
            'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
        }),
        LensAlias: Type.String({
          minLength: 1,
          maxLength: 128,
          description:
            '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        MilestoneName: Type.String({
          minLength: 3,
          maxLength: 100,
          description:
            '<p>The name of the milestone in a workload.</p> <p>Milestone names must be unique within a workload.</p>',
        }),
        ClientRequestToken: Type.Optional(
          Type.String({
            description:
              '<p>A unique case-sensitive string used to ensure that this request is idempotent (executes only once).</p> <p>You should not reuse the same token for other requests. If you retry a request with the same client request token and the same parameters after the original request has completed successfully, the result of the original request is returned.</p> <important> <p>This token is listed as required, however, if you do not specify it, the Amazon Web Services SDKs automatically generate one for you. If you are not using the Amazon Web Services SDK or the CLI, you must provide this token or the request will fail.</p> </important>',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
