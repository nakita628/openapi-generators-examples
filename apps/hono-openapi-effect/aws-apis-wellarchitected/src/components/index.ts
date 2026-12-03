import { resolver } from 'hono-openapi'
import { Effect, Schema } from 'effect'

export const LensAliasSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 128, {
    expected: 'a string of at most 128 characters',
  }),
)
  .annotate({
    description:
      '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
  })
  .annotate({ identifier: 'LensAlias' })

export type LensAlias = Schema.Schema.Type<typeof LensAliasSchema>

export const ValidationExceptionSchema = Schema.Unknown.annotate({
  identifier: 'ValidationException',
})

export type ValidationException = Schema.Schema.Type<typeof ValidationExceptionSchema>

export const ResourceNotFoundExceptionSchema = Schema.Unknown.annotate({
  identifier: 'ResourceNotFoundException',
})

export type ResourceNotFoundException = Schema.Schema.Type<typeof ResourceNotFoundExceptionSchema>

export const ConflictExceptionSchema = Schema.Unknown.annotate({ identifier: 'ConflictException' })

export type ConflictException = Schema.Schema.Type<typeof ConflictExceptionSchema>

export const InternalServerExceptionSchema = Schema.Unknown.annotate({
  identifier: 'InternalServerException',
})

export type InternalServerException = Schema.Schema.Type<typeof InternalServerExceptionSchema>

export const AccessDeniedExceptionSchema = Schema.Unknown.annotate({
  identifier: 'AccessDeniedException',
})

export type AccessDeniedException = Schema.Schema.Type<typeof AccessDeniedExceptionSchema>

export const ThrottlingExceptionSchema = Schema.Unknown.annotate({
  identifier: 'ThrottlingException',
})

export type ThrottlingException = Schema.Schema.Type<typeof ThrottlingExceptionSchema>

export const ShareIdSchema = Schema.String.check(Schema.isPattern(/[0-9a-f]{32}/))
  .annotate({ description: 'The ID associated with the workload share.' })
  .annotate({ identifier: 'ShareId' })

export type ShareId = Schema.Schema.Type<typeof ShareIdSchema>

export const CreateLensShareOutputSchema = Schema.Struct({
  ShareId: Schema.optionalKey(ShareIdSchema),
}).annotate({ identifier: 'CreateLensShareOutput' })

export type CreateLensShareOutput = Schema.Schema.Type<typeof CreateLensShareOutputSchema>

export const ServiceQuotaExceededExceptionSchema = Schema.Unknown.annotate({
  identifier: 'ServiceQuotaExceededException',
})

export type ServiceQuotaExceededException = Schema.Schema.Type<
  typeof ServiceQuotaExceededExceptionSchema
>

export const LensArnSchema = Schema.String.annotate({ identifier: 'LensArn' })

export type LensArn = Schema.Schema.Type<typeof LensArnSchema>

export const LensVersionSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 32, {
    expected: 'a string of at most 32 characters',
  }),
).annotate({ identifier: 'LensVersion' })

export type LensVersion = Schema.Schema.Type<typeof LensVersionSchema>

export const CreateLensVersionOutputSchema = Schema.Struct({
  LensArn: Schema.optionalKey(
    (() => {
      const M0 = LensArnSchema
      const M1 = Schema.Unknown.annotate({ description: 'The ARN for the lens.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  LensVersion: Schema.optionalKey(
    (() => {
      const M0 = LensVersionSchema
      const M1 = Schema.Unknown.annotate({ description: 'The version of the lens.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({ identifier: 'CreateLensVersionOutput' })

export type CreateLensVersionOutput = Schema.Schema.Type<typeof CreateLensVersionOutputSchema>

export const WorkloadIdSchema = Schema.String.check(Schema.isPattern(/[0-9a-f]{32}/))
  .annotate({
    description:
      'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
  })
  .annotate({ identifier: 'WorkloadId' })

export type WorkloadId = Schema.Schema.Type<typeof WorkloadIdSchema>

export const MilestoneNumberSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1),
  Schema.isLessThanOrEqualTo(100),
)
  .annotate({
    description:
      '<p>The milestone number.</p> <p>A workload can have a maximum of 100 milestones.</p>',
  })
  .annotate({ identifier: 'MilestoneNumber' })

export type MilestoneNumber = Schema.Schema.Type<typeof MilestoneNumberSchema>

export const CreateMilestoneOutputSchema = Schema.Struct({
  WorkloadId: Schema.optionalKey(WorkloadIdSchema),
  MilestoneNumber: Schema.optionalKey(MilestoneNumberSchema),
})
  .annotate({ description: 'Output of a create milestone call.' })
  .annotate({ identifier: 'CreateMilestoneOutput' })

export type CreateMilestoneOutput = Schema.Schema.Type<typeof CreateMilestoneOutputSchema>

export const WorkloadArnSchema = Schema.String.annotate({
  description: 'The ARN for the workload.',
}).annotate({ identifier: 'WorkloadArn' })

export type WorkloadArn = Schema.Schema.Type<typeof WorkloadArnSchema>

export const CreateWorkloadOutputSchema = Schema.Struct({
  WorkloadId: Schema.optionalKey(WorkloadIdSchema),
  WorkloadArn: Schema.optionalKey(WorkloadArnSchema),
})
  .annotate({ description: 'Output of a create workload call.' })
  .annotate({ identifier: 'CreateWorkloadOutput' })

export type CreateWorkloadOutput = Schema.Schema.Type<typeof CreateWorkloadOutputSchema>

export const AwsAccountIdSchema = Schema.String.check(Schema.isPattern(/[0-9]{12}/))
  .annotate({ description: 'An Amazon Web Services account ID.' })
  .annotate({ identifier: 'AwsAccountId' })

export type AwsAccountId = Schema.Schema.Type<typeof AwsAccountIdSchema>

export const AwsRegionSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 100, {
    expected: 'a string of at most 100 characters',
  }),
)
  .annotate({
    description:
      'An Amazon Web Services Region, for example, <code>us-west-2</code> or <code>ap-northeast-1</code>.',
  })
  .annotate({ identifier: 'AwsRegion' })

export type AwsRegion = Schema.Schema.Type<typeof AwsRegionSchema>

export const WorkloadNonAwsRegionSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 3, {
    expected: 'a string of at least 3 characters',
  }),
  Schema.makeFilter((input) => [...input].length <= 25, {
    expected: 'a string of at most 25 characters',
  }),
).annotate({ identifier: 'WorkloadNonAwsRegion' })

export type WorkloadNonAwsRegion = Schema.Schema.Type<typeof WorkloadNonAwsRegionSchema>

export const PillarIdSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 64, {
    expected: 'a string of at most 64 characters',
  }),
)
  .annotate({
    description:
      '<p>The ID used to identify a pillar, for example, <code>security</code>.</p> <p>A pillar is identified by its <a>PillarReviewSummary$PillarId</a>.</p>',
  })
  .annotate({ identifier: 'PillarId' })

export type PillarId = Schema.Schema.Type<typeof PillarIdSchema>

export const TagValueSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 0, {
    expected: 'a string of at least 0 characters',
  }),
  Schema.makeFilter((input) => [...input].length <= 256, {
    expected: 'a string of at most 256 characters',
  }),
).annotate({ identifier: 'TagValue' })

export type TagValue = Schema.Schema.Type<typeof TagValueSchema>

export const TrustedAdvisorIntegrationStatusSchema = Schema.Literals([
  'ENABLED',
  'DISABLED',
]).annotate({ identifier: 'TrustedAdvisorIntegrationStatus' })

export type TrustedAdvisorIntegrationStatus = Schema.Schema.Type<
  typeof TrustedAdvisorIntegrationStatusSchema
>

export const ApplicationArnSchema = Schema.String.check(
  Schema.isPattern(
    /arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/applications\/[a-z0-9]+/,
  ),
  Schema.makeFilter((input) => [...input].length <= 2084, {
    expected: 'a string of at most 2084 characters',
  }),
).annotate({ identifier: 'ApplicationArn' })

export type ApplicationArn = Schema.Schema.Type<typeof ApplicationArnSchema>

export const CreateWorkloadShareOutputSchema = Schema.Struct({
  WorkloadId: Schema.optionalKey(WorkloadIdSchema),
  ShareId: Schema.optionalKey(ShareIdSchema),
})
  .annotate({ description: 'Input for Create Workload Share' })
  .annotate({ identifier: 'CreateWorkloadShareOutput' })

export type CreateWorkloadShareOutput = Schema.Schema.Type<typeof CreateWorkloadShareOutputSchema>

export const LensJSONSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 2, {
    expected: 'a string of at least 2 characters',
  }),
  Schema.makeFilter((input) => [...input].length <= 500000, {
    expected: 'a string of at most 500000 characters',
  }),
).annotate({ identifier: 'LensJSON' })

export type LensJSON = Schema.Schema.Type<typeof LensJSONSchema>

export const ExportLensOutputSchema = Schema.Struct({
  LensJSON: Schema.optionalKey(
    (() => {
      const M0 = LensJSONSchema
      const M1 = Schema.Unknown.annotate({ description: 'The JSON representation of a lens.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({ identifier: 'ExportLensOutput' })

export type ExportLensOutput = Schema.Schema.Type<typeof ExportLensOutputSchema>

export const QuestionIdSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 128, {
    expected: 'a string of at most 128 characters',
  }),
)
  .annotate({ description: 'The ID of the question.' })
  .annotate({ identifier: 'QuestionId' })

export type QuestionId = Schema.Schema.Type<typeof QuestionIdSchema>

export const QuestionTitleSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 512, {
    expected: 'a string of at most 512 characters',
  }),
)
  .annotate({ description: 'The title of the question.' })
  .annotate({ identifier: 'QuestionTitle' })

export type QuestionTitle = Schema.Schema.Type<typeof QuestionTitleSchema>

export const QuestionDescriptionSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 1024, {
    expected: 'a string of at most 1024 characters',
  }),
)
  .annotate({ description: 'The description of the question.' })
  .annotate({ identifier: 'QuestionDescription' })

export type QuestionDescription = Schema.Schema.Type<typeof QuestionDescriptionSchema>

export const ImprovementPlanUrlSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 2048, {
    expected: 'a string of at most 2048 characters',
  }),
)
  .annotate({
    description:
      '<p>The improvement plan URL for a question in an Amazon Web Services official lenses.</p> <p>This value is only available if the question has been answered.</p> <p>This value does not apply to custom lenses.</p>',
  })
  .annotate({ identifier: 'ImprovementPlanUrl' })

export type ImprovementPlanUrl = Schema.Schema.Type<typeof ImprovementPlanUrlSchema>

export const HelpfulResourceUrlSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 2048, {
    expected: 'a string of at most 2048 characters',
  }),
)
  .annotate({
    description:
      '<p>The helpful resource URL.</p> <p>For Amazon Web Services official lenses, this is the helpful resource URL for a question or choice.</p> <p>For custom lenses, this is the helpful resource URL for a question and is only provided if <code>HelpfulResourceDisplayText</code> was specified for the question.</p>',
  })
  .annotate({ identifier: 'HelpfulResourceUrl' })

export type HelpfulResourceUrl = Schema.Schema.Type<typeof HelpfulResourceUrlSchema>

export const DisplayTextSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 64, {
    expected: 'a string of at most 64 characters',
  }),
).annotate({ identifier: 'DisplayText' })

export type DisplayText = Schema.Schema.Type<typeof DisplayTextSchema>

export const ChoiceIdSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 64, {
    expected: 'a string of at most 64 characters',
  }),
)
  .annotate({ description: 'The ID of a choice.' })
  .annotate({ identifier: 'ChoiceId' })

export type ChoiceId = Schema.Schema.Type<typeof ChoiceIdSchema>

export const ChoiceTitleSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 512, {
    expected: 'a string of at most 512 characters',
  }),
)
  .annotate({ description: 'The title of a choice.' })
  .annotate({ identifier: 'ChoiceTitle' })

export type ChoiceTitle = Schema.Schema.Type<typeof ChoiceTitleSchema>

export const ChoiceDescriptionSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 1024, {
    expected: 'a string of at most 1024 characters',
  }),
)
  .annotate({ description: 'The description of a choice.' })
  .annotate({ identifier: 'ChoiceDescription' })

export type ChoiceDescription = Schema.Schema.Type<typeof ChoiceDescriptionSchema>

export const ChoiceContentDisplayTextSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 1024, {
    expected: 'a string of at most 1024 characters',
  }),
).annotate({ identifier: 'ChoiceContentDisplayText' })

export type ChoiceContentDisplayText = Schema.Schema.Type<typeof ChoiceContentDisplayTextSchema>

export const ChoiceContentUrlSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 1024, {
    expected: 'a string of at most 1024 characters',
  }),
).annotate({ identifier: 'ChoiceContentUrl' })

export type ChoiceContentUrl = Schema.Schema.Type<typeof ChoiceContentUrlSchema>

export const ChoiceContentSchema = Schema.Struct({
  DisplayText: Schema.optionalKey(
    (() => {
      const M0 = ChoiceContentDisplayTextSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The display text for the choice content.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  Url: Schema.optionalKey(
    (() => {
      const M0 = ChoiceContentUrlSchema
      const M1 = Schema.Unknown.annotate({ description: 'The URL for the choice content.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})
  .annotate({ description: 'The choice content.' })
  .annotate({ identifier: 'ChoiceContent' })

export type ChoiceContent = Schema.Schema.Type<typeof ChoiceContentSchema>

export const AdditionalResourceTypeSchema = Schema.Literals([
  'HELPFUL_RESOURCE',
  'IMPROVEMENT_PLAN',
]).annotate({ identifier: 'AdditionalResourceType' })

export type AdditionalResourceType = Schema.Schema.Type<typeof AdditionalResourceTypeSchema>

export const UrlsSchema = Schema.Array(ChoiceContentSchema).annotate({ identifier: 'Urls' })

export type Urls = Schema.Schema.Type<typeof UrlsSchema>

export const AdditionalResourcesSchema = Schema.Struct({
  Type: Schema.optionalKey(
    (() => {
      const M0 = AdditionalResourceTypeSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Type of additional resource for a custom lens.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  Content: Schema.optionalKey(
    (() => {
      const M0 = UrlsSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The URLs for additional resources, either helpful resources or improvement plans, for a custom lens. Up to five additional URLs can be specified.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})
  .annotate({
    description:
      '<p>The choice level additional resources for a custom lens.</p> <p>This field does not apply to Amazon Web Services official lenses.</p>',
  })
  .annotate({ identifier: 'AdditionalResources' })

export type AdditionalResources = Schema.Schema.Type<typeof AdditionalResourcesSchema>

export const AdditionalResourcesListSchema = Schema.Array(AdditionalResourcesSchema).annotate({
  identifier: 'AdditionalResourcesList',
})

export type AdditionalResourcesList = Schema.Schema.Type<typeof AdditionalResourcesListSchema>

export const ChoiceSchema = Schema.Struct({
  ChoiceId: Schema.optionalKey(ChoiceIdSchema),
  Title: Schema.optionalKey(ChoiceTitleSchema),
  Description: Schema.optionalKey(ChoiceDescriptionSchema),
  HelpfulResource: Schema.optionalKey(
    (() => {
      const M0 = ChoiceContentSchema
      const M1 = Schema.Unknown.annotate({
        description:
          '<p>The helpful resource (both text and URL) for a particular choice.</p> <p>This field only applies to custom lenses. Each choice can have only one helpful resource.</p>',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  ImprovementPlan: Schema.optionalKey(
    (() => {
      const M0 = ChoiceContentSchema
      const M1 = Schema.Unknown.annotate({
        description:
          '<p>The improvement plan (both text and URL) for a particular choice.</p> <p>This field only applies to custom lenses. Each choice can have only one improvement plan.</p>',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  AdditionalResources: Schema.optionalKey(
    (() => {
      const M0 = AdditionalResourcesListSchema
      const M1 = Schema.Unknown.annotate({
        description:
          '<p>The additional resources for a choice in a custom lens.</p> <p>A choice can have up to two additional resources: one of type <code>HELPFUL_RESOURCE</code>, one of type <code>IMPROVEMENT_PLAN</code>, or both.</p>',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})
  .annotate({ description: 'A choice available to answer question.' })
  .annotate({ identifier: 'Choice' })

export type Choice = Schema.Schema.Type<typeof ChoiceSchema>

export const ChoicesSchema = Schema.Array(ChoiceSchema)
  .annotate({ description: 'List of choices available for a question.' })
  .annotate({ identifier: 'Choices' })

export type Choices = Schema.Schema.Type<typeof ChoicesSchema>

export const SelectedChoicesSchema = Schema.Array(ChoiceIdSchema)
  .annotate({
    description:
      '<p>List of selected choice IDs in a question answer.</p> <p>The values entered replace the previously selected choices.</p>',
  })
  .annotate({ identifier: 'SelectedChoices' })

export type SelectedChoices = Schema.Schema.Type<typeof SelectedChoicesSchema>

export const ChoiceStatusSchema = Schema.Literals([
  'SELECTED',
  'NOT_APPLICABLE',
  'UNSELECTED',
]).annotate({ identifier: 'ChoiceStatus' })

export type ChoiceStatus = Schema.Schema.Type<typeof ChoiceStatusSchema>

export const ChoiceReasonSchema = Schema.Literals([
  'OUT_OF_SCOPE',
  'BUSINESS_PRIORITIES',
  'ARCHITECTURE_CONSTRAINTS',
  'OTHER',
  'NONE',
]).annotate({ identifier: 'ChoiceReason' })

export type ChoiceReason = Schema.Schema.Type<typeof ChoiceReasonSchema>

export const ChoiceNotesSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 250, {
    expected: 'a string of at most 250 characters',
  }),
).annotate({ identifier: 'ChoiceNotes' })

export type ChoiceNotes = Schema.Schema.Type<typeof ChoiceNotesSchema>

export const ChoiceAnswerSchema = Schema.Struct({
  ChoiceId: Schema.optionalKey(ChoiceIdSchema),
  Status: Schema.optionalKey(
    (() => {
      const M0 = ChoiceStatusSchema
      const M1 = Schema.Unknown.annotate({ description: 'The status of a choice.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  Reason: Schema.optionalKey(
    (() => {
      const M0 = ChoiceReasonSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The reason why a choice is non-applicable to a question in your workload.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  Notes: Schema.optionalKey(
    (() => {
      const M0 = ChoiceNotesSchema
      const M1 = Schema.Unknown.annotate({ description: 'The notes associated with a choice.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})
  .annotate({ description: 'A choice that has been answered on a question in your workload.' })
  .annotate({ identifier: 'ChoiceAnswer' })

export type ChoiceAnswer = Schema.Schema.Type<typeof ChoiceAnswerSchema>

export const ChoiceAnswersSchema = Schema.Array(ChoiceAnswerSchema).annotate({
  identifier: 'ChoiceAnswers',
})

export type ChoiceAnswers = Schema.Schema.Type<typeof ChoiceAnswersSchema>

export const IsApplicableSchema = Schema.Boolean.annotate({
  description: 'Defines whether this question is applicable to a lens review.',
}).annotate({ identifier: 'IsApplicable' })

export type IsApplicable = Schema.Schema.Type<typeof IsApplicableSchema>

export const RiskSchema = Schema.Literals([
  'UNANSWERED',
  'HIGH',
  'MEDIUM',
  'NONE',
  'NOT_APPLICABLE',
])
  .annotate({ description: 'The risk for a given workload, lens review, pillar, or question.' })
  .annotate({ identifier: 'Risk' })

export type Risk = Schema.Schema.Type<typeof RiskSchema>

export const NotesSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 2084, {
    expected: 'a string of at most 2084 characters',
  }),
)
  .annotate({ description: 'The notes associated with the workload.' })
  .annotate({ identifier: 'Notes' })

export type Notes = Schema.Schema.Type<typeof NotesSchema>

export const AnswerReasonSchema = Schema.Literals([
  'OUT_OF_SCOPE',
  'BUSINESS_PRIORITIES',
  'ARCHITECTURE_CONSTRAINTS',
  'OTHER',
  'NONE',
]).annotate({ identifier: 'AnswerReason' })

export type AnswerReason = Schema.Schema.Type<typeof AnswerReasonSchema>

export const AnswerSchema = Schema.Struct({
  QuestionId: Schema.optionalKey(QuestionIdSchema),
  PillarId: Schema.optionalKey(PillarIdSchema),
  QuestionTitle: Schema.optionalKey(QuestionTitleSchema),
  QuestionDescription: Schema.optionalKey(QuestionDescriptionSchema),
  ImprovementPlanUrl: Schema.optionalKey(ImprovementPlanUrlSchema),
  HelpfulResourceUrl: Schema.optionalKey(HelpfulResourceUrlSchema),
  HelpfulResourceDisplayText: Schema.optionalKey(
    (() => {
      const M0 = DisplayTextSchema
      const M1 = Schema.Unknown.annotate({
        description:
          '<p>The helpful resource text to be displayed for a custom lens.</p> <p>This field does not apply to Amazon Web Services official lenses.</p>',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  Choices: Schema.optionalKey(ChoicesSchema),
  SelectedChoices: Schema.optionalKey(SelectedChoicesSchema),
  ChoiceAnswers: Schema.optionalKey(
    (() => {
      const M0 = ChoiceAnswersSchema
      const M1 = Schema.Unknown.annotate({
        description: 'A list of selected choices to a question in your workload.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  IsApplicable: Schema.optionalKey(IsApplicableSchema),
  Risk: Schema.optionalKey(RiskSchema),
  Notes: Schema.optionalKey(NotesSchema),
  Reason: Schema.optionalKey(
    (() => {
      const M0 = AnswerReasonSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The reason why the question is not applicable to your workload.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})
  .annotate({ description: 'An answer of the question.' })
  .annotate({ identifier: 'Answer' })

export type Answer = Schema.Schema.Type<typeof AnswerSchema>

export const GetAnswerOutputSchema = Schema.Struct({
  WorkloadId: Schema.optionalKey(WorkloadIdSchema),
  MilestoneNumber: Schema.optionalKey(MilestoneNumberSchema),
  LensAlias: Schema.optionalKey(LensAliasSchema),
  LensArn: Schema.optionalKey(
    (() => {
      const M0 = LensArnSchema
      const M1 = Schema.Unknown.annotate({ description: 'The ARN for the lens.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  Answer: Schema.optionalKey(AnswerSchema),
})
  .annotate({ description: 'Output of a get answer call.' })
  .annotate({ identifier: 'GetAnswerOutput' })

export type GetAnswerOutput = Schema.Schema.Type<typeof GetAnswerOutputSchema>

export const MetricTypeSchema = Schema.Literal('WORKLOAD').annotate({ identifier: 'MetricType' })

export type MetricType = Schema.Schema.Type<typeof MetricTypeSchema>

export const CountSchema = Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
  .annotate({ description: 'A non-negative integer that denotes how many.' })
  .annotate({ identifier: 'Count' })

export type Count = Schema.Schema.Type<typeof CountSchema>

export const RiskCountsSchema = Schema.Record(Schema.String, CountSchema)
  .annotate({
    description: 'A map from risk names to the count of how many questions have that rating.',
  })
  .annotate({ identifier: 'RiskCounts' })

export type RiskCounts = Schema.Schema.Type<typeof RiskCountsSchema>

export const WorkloadNameSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 3, {
    expected: 'a string of at least 3 characters',
  }),
  Schema.makeFilter((input) => [...input].length <= 100, {
    expected: 'a string of at most 100 characters',
  }),
)
  .annotate({
    description:
      '<p>The name of the workload.</p> <p>The name must be unique within an account within an Amazon Web Services Region. Spaces and capitalization are ignored when checking for uniqueness.</p>',
  })
  .annotate({ identifier: 'WorkloadName' })

export type WorkloadName = Schema.Schema.Type<typeof WorkloadNameSchema>

export const TimestampSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)
  .annotate({ description: 'The date and time recorded.' })
  .annotate({ identifier: 'Timestamp' })

export type Timestamp = Schema.Schema.Type<typeof TimestampSchema>

export const BestPracticeSchema = Schema.Struct({
  ChoiceId: Schema.optionalKey(ChoiceIdSchema),
  ChoiceTitle: Schema.optionalKey(ChoiceTitleSchema),
})
  .annotate({
    description:
      'A best practice, or question choice, that has been identified as a risk in this question.',
  })
  .annotate({ identifier: 'BestPractice' })

export type BestPractice = Schema.Schema.Type<typeof BestPracticeSchema>

export const BestPracticesSchema = Schema.Array(BestPracticeSchema).annotate({
  identifier: 'BestPractices',
})

export type BestPractices = Schema.Schema.Type<typeof BestPracticesSchema>

export const QuestionMetricSchema = Schema.Struct({
  QuestionId: Schema.optionalKey(QuestionIdSchema),
  Risk: Schema.optionalKey(RiskSchema),
  BestPractices: Schema.optionalKey(
    (() => {
      const M0 = BestPracticesSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The best practices, or choices, that have been identified as contributing to risk in a question.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})
  .annotate({ description: 'A metric for a particular question in the pillar. ' })
  .annotate({ identifier: 'QuestionMetric' })

export type QuestionMetric = Schema.Schema.Type<typeof QuestionMetricSchema>

export const QuestionMetricsSchema = Schema.Array(QuestionMetricSchema).annotate({
  identifier: 'QuestionMetrics',
})

export type QuestionMetrics = Schema.Schema.Type<typeof QuestionMetricsSchema>

export const PillarMetricSchema = Schema.Struct({
  PillarId: Schema.optionalKey(PillarIdSchema),
  RiskCounts: Schema.optionalKey(RiskCountsSchema),
  Questions: Schema.optionalKey(
    (() => {
      const M0 = QuestionMetricsSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The questions that have been identified as risks in the pillar.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})
  .annotate({ description: 'A metric for a particular pillar in a lens.' })
  .annotate({ identifier: 'PillarMetric' })

export type PillarMetric = Schema.Schema.Type<typeof PillarMetricSchema>

export const PillarMetricsSchema = Schema.Array(PillarMetricSchema).annotate({
  identifier: 'PillarMetrics',
})

export type PillarMetrics = Schema.Schema.Type<typeof PillarMetricsSchema>

export const LensMetricSchema = Schema.Struct({
  LensArn: Schema.optionalKey(
    (() => {
      const M0 = LensArnSchema
      const M1 = Schema.Unknown.annotate({ description: 'The lens ARN.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  Pillars: Schema.optionalKey(
    (() => {
      const M0 = PillarMetricsSchema
      const M1 = Schema.Unknown.annotate({ description: 'The metrics for the pillars in a lens.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  RiskCounts: Schema.optionalKey(RiskCountsSchema),
})
  .annotate({ description: 'A metric for a particular lens in a workload.' })
  .annotate({ identifier: 'LensMetric' })

export type LensMetric = Schema.Schema.Type<typeof LensMetricSchema>

export const LensMetricsSchema = Schema.Array(LensMetricSchema).annotate({
  identifier: 'LensMetrics',
})

export type LensMetrics = Schema.Schema.Type<typeof LensMetricsSchema>

export const LensesAppliedCountSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
).annotate({ identifier: 'LensesAppliedCount' })

export type LensesAppliedCount = Schema.Schema.Type<typeof LensesAppliedCountSchema>

export const ConsolidatedReportMetricSchema = Schema.Struct({
  MetricType: Schema.optionalKey(
    (() => {
      const M0 = MetricTypeSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The metric type of a metric in the consolidated report. Currently only WORKLOAD metric types are supported.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  RiskCounts: Schema.optionalKey(RiskCountsSchema),
  WorkloadId: Schema.optionalKey(WorkloadIdSchema),
  WorkloadName: Schema.optionalKey(WorkloadNameSchema),
  WorkloadArn: Schema.optionalKey(WorkloadArnSchema),
  UpdatedAt: Schema.optionalKey(TimestampSchema),
  Lenses: Schema.optionalKey(
    (() => {
      const M0 = LensMetricsSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The metrics for the lenses in the workload.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  LensesAppliedCount: Schema.optionalKey(
    (() => {
      const M0 = LensesAppliedCountSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The total number of lenses applied to the workload.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})
  .annotate({ description: 'A metric that contributes to the consolidated report.' })
  .annotate({ identifier: 'ConsolidatedReportMetric' })

export type ConsolidatedReportMetric = Schema.Schema.Type<typeof ConsolidatedReportMetricSchema>

export const ConsolidatedReportMetricsSchema = Schema.Array(
  ConsolidatedReportMetricSchema,
).annotate({ identifier: 'ConsolidatedReportMetrics' })

export type ConsolidatedReportMetrics = Schema.Schema.Type<typeof ConsolidatedReportMetricsSchema>

export const NextTokenSchema = Schema.String.annotate({
  description: 'The token to use to retrieve the next set of results.',
}).annotate({ identifier: 'NextToken' })

export type NextToken = Schema.Schema.Type<typeof NextTokenSchema>

export const Base64StringSchema = Schema.String.annotate({
  description:
    '<p>The Base64-encoded string representation of a lens review report.</p> <p>This data can be used to create a PDF file.</p> <p>Only returned by <a>GetConsolidatedReport</a> when <code>PDF</code> format is requested.</p>',
}).annotate({ identifier: 'Base64String' })

export type Base64String = Schema.Schema.Type<typeof Base64StringSchema>

export const GetConsolidatedReportOutputSchema = Schema.Struct({
  Metrics: Schema.optionalKey(
    (() => {
      const M0 = ConsolidatedReportMetricsSchema
      const M1 = Schema.Unknown.annotate({
        description:
          '<p>The metrics that make up the consolidated report.</p> <p>Only returned when <code>JSON</code> format is requested.</p>',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  NextToken: Schema.optionalKey(NextTokenSchema),
  Base64String: Schema.optionalKey(Base64StringSchema),
}).annotate({ identifier: 'GetConsolidatedReportOutput' })

export type GetConsolidatedReportOutput = Schema.Schema.Type<
  typeof GetConsolidatedReportOutputSchema
>

export const LensNameSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 128, {
    expected: 'a string of at most 128 characters',
  }),
)
  .annotate({ description: 'The full name of the lens.' })
  .annotate({ identifier: 'LensName' })

export type LensName = Schema.Schema.Type<typeof LensNameSchema>

export const LensDescriptionSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 1024, {
    expected: 'a string of at most 1024 characters',
  }),
)
  .annotate({ description: 'The description of the lens.' })
  .annotate({ identifier: 'LensDescription' })

export type LensDescription = Schema.Schema.Type<typeof LensDescriptionSchema>

export const LensOwnerSchema = Schema.String.annotate({ identifier: 'LensOwner' })

export type LensOwner = Schema.Schema.Type<typeof LensOwnerSchema>

export const ShareInvitationIdSchema = Schema.String.check(
  Schema.isPattern(/[0-9a-f]{32}/),
).annotate({ identifier: 'ShareInvitationId' })

export type ShareInvitationId = Schema.Schema.Type<typeof ShareInvitationIdSchema>

export const TagMapSchema = Schema.Record(Schema.String, TagValueSchema).annotate({
  identifier: 'TagMap',
})

export type TagMap = Schema.Schema.Type<typeof TagMapSchema>

export const LensSchema = Schema.Struct({
  LensArn: Schema.optionalKey(
    (() => {
      const M0 = LensArnSchema
      const M1 = Schema.Unknown.annotate({ description: 'The ARN of a lens.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  LensVersion: Schema.optionalKey(
    (() => {
      const M0 = LensVersionSchema
      const M1 = Schema.Unknown.annotate({ description: 'The version of a lens.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  Name: Schema.optionalKey(LensNameSchema),
  Description: Schema.optionalKey(LensDescriptionSchema),
  Owner: Schema.optionalKey(
    (() => {
      const M0 = LensOwnerSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The Amazon Web Services account ID that owns the lens.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  ShareInvitationId: Schema.optionalKey(
    (() => {
      const M0 = ShareInvitationIdSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The ID assigned to the share invitation.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  Tags: Schema.optionalKey(
    (() => {
      const M0 = TagMapSchema
      const M1 = Schema.Unknown.annotate({ description: 'The tags assigned to the lens.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})
  .annotate({ description: 'A lens return object.' })
  .annotate({ identifier: 'Lens' })

export type Lens = Schema.Schema.Type<typeof LensSchema>

export const GetLensOutputSchema = Schema.Struct({
  Lens: Schema.optionalKey(
    (() => {
      const M0 = LensSchema
      const M1 = Schema.Unknown.annotate({ description: 'A lens return object.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({ identifier: 'GetLensOutput' })

export type GetLensOutput = Schema.Schema.Type<typeof GetLensOutputSchema>

export const LensStatusSchema = Schema.Literals([
  'CURRENT',
  'NOT_CURRENT',
  'DEPRECATED',
  'DELETED',
  'UNSHARED',
]).annotate({ identifier: 'LensStatus' })

export type LensStatus = Schema.Schema.Type<typeof LensStatusSchema>

export const PillarNameSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 128, {
    expected: 'a string of at most 128 characters',
  }),
)
  .annotate({ description: 'The name of the pillar.' })
  .annotate({ identifier: 'PillarName' })

export type PillarName = Schema.Schema.Type<typeof PillarNameSchema>

export const PillarReviewSummarySchema = Schema.Struct({
  PillarId: Schema.optionalKey(PillarIdSchema),
  PillarName: Schema.optionalKey(PillarNameSchema),
  Notes: Schema.optionalKey(NotesSchema),
  RiskCounts: Schema.optionalKey(RiskCountsSchema),
})
  .annotate({ description: 'A pillar review summary of a lens review.' })
  .annotate({ identifier: 'PillarReviewSummary' })

export type PillarReviewSummary = Schema.Schema.Type<typeof PillarReviewSummarySchema>

export const PillarReviewSummariesSchema = Schema.Array(PillarReviewSummarySchema)
  .annotate({ description: 'List of pillar review summaries of lens review in a workload.' })
  .annotate({ identifier: 'PillarReviewSummaries' })

export type PillarReviewSummaries = Schema.Schema.Type<typeof PillarReviewSummariesSchema>

export const LensReviewSchema = Schema.Struct({
  LensAlias: Schema.optionalKey(LensAliasSchema),
  LensArn: Schema.optionalKey(
    (() => {
      const M0 = LensArnSchema
      const M1 = Schema.Unknown.annotate({ description: 'The ARN for the lens.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  LensVersion: Schema.optionalKey(
    (() => {
      const M0 = LensVersionSchema
      const M1 = Schema.Unknown.annotate({ description: 'The version of the lens.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  LensName: Schema.optionalKey(LensNameSchema),
  LensStatus: Schema.optionalKey(
    (() => {
      const M0 = LensStatusSchema
      const M1 = Schema.Unknown.annotate({ description: 'The status of the lens.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  PillarReviewSummaries: Schema.optionalKey(PillarReviewSummariesSchema),
  UpdatedAt: Schema.optionalKey(TimestampSchema),
  Notes: Schema.optionalKey(NotesSchema),
  RiskCounts: Schema.optionalKey(RiskCountsSchema),
  NextToken: Schema.optionalKey(NextTokenSchema),
})
  .annotate({ description: 'A lens review of a question.' })
  .annotate({ identifier: 'LensReview' })

export type LensReview = Schema.Schema.Type<typeof LensReviewSchema>

export const GetLensReviewOutputSchema = Schema.Struct({
  WorkloadId: Schema.optionalKey(WorkloadIdSchema),
  MilestoneNumber: Schema.optionalKey(MilestoneNumberSchema),
  LensReview: Schema.optionalKey(LensReviewSchema),
})
  .annotate({ description: 'Output of a get lens review call.' })
  .annotate({ identifier: 'GetLensReviewOutput' })

export type GetLensReviewOutput = Schema.Schema.Type<typeof GetLensReviewOutputSchema>

export const LensReviewReportSchema = Schema.Struct({
  LensAlias: Schema.optionalKey(LensAliasSchema),
  LensArn: Schema.optionalKey(
    (() => {
      const M0 = LensArnSchema
      const M1 = Schema.Unknown.annotate({ description: 'The ARN for the lens.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  Base64String: Schema.optionalKey(Base64StringSchema),
})
  .annotate({ description: 'A report of a lens review.' })
  .annotate({ identifier: 'LensReviewReport' })

export type LensReviewReport = Schema.Schema.Type<typeof LensReviewReportSchema>

export const GetLensReviewReportOutputSchema = Schema.Struct({
  WorkloadId: Schema.optionalKey(WorkloadIdSchema),
  MilestoneNumber: Schema.optionalKey(MilestoneNumberSchema),
  LensReviewReport: Schema.optionalKey(LensReviewReportSchema),
})
  .annotate({ description: 'Output of a get lens review report call.' })
  .annotate({ identifier: 'GetLensReviewReportOutput' })

export type GetLensReviewReportOutput = Schema.Schema.Type<typeof GetLensReviewReportOutputSchema>

export const DifferenceStatusSchema = Schema.Literals(['UPDATED', 'NEW', 'DELETED']).annotate({
  identifier: 'DifferenceStatus',
})

export type DifferenceStatus = Schema.Schema.Type<typeof DifferenceStatusSchema>

export const QuestionDifferenceSchema = Schema.Struct({
  QuestionId: Schema.optionalKey(QuestionIdSchema),
  QuestionTitle: Schema.optionalKey(QuestionTitleSchema),
  DifferenceStatus: Schema.optionalKey(
    (() => {
      const M0 = DifferenceStatusSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Indicates the type of change to the question.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})
  .annotate({ description: 'A question difference return object.' })
  .annotate({ identifier: 'QuestionDifference' })

export type QuestionDifference = Schema.Schema.Type<typeof QuestionDifferenceSchema>

export const QuestionDifferencesSchema = Schema.Array(QuestionDifferenceSchema).annotate({
  identifier: 'QuestionDifferences',
})

export type QuestionDifferences = Schema.Schema.Type<typeof QuestionDifferencesSchema>

export const PillarDifferenceSchema = Schema.Struct({
  PillarId: Schema.optionalKey(PillarIdSchema),
  PillarName: Schema.optionalKey(PillarNameSchema),
  DifferenceStatus: Schema.optionalKey(
    (() => {
      const M0 = DifferenceStatusSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Indicates the type of change to the pillar.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  QuestionDifferences: Schema.optionalKey(
    (() => {
      const M0 = QuestionDifferencesSchema
      const M1 = Schema.Unknown.annotate({ description: 'List of question differences.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})
  .annotate({ description: 'A pillar difference return object.' })
  .annotate({ identifier: 'PillarDifference' })

export type PillarDifference = Schema.Schema.Type<typeof PillarDifferenceSchema>

export const PillarDifferencesSchema = Schema.Array(PillarDifferenceSchema).annotate({
  identifier: 'PillarDifferences',
})

export type PillarDifferences = Schema.Schema.Type<typeof PillarDifferencesSchema>

export const VersionDifferencesSchema = Schema.Struct({
  PillarDifferences: Schema.optionalKey(
    (() => {
      const M0 = PillarDifferencesSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The differences between the base and latest versions of the lens.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})
  .annotate({ description: 'The differences between the base and latest versions of the lens.' })
  .annotate({ identifier: 'VersionDifferences' })

export type VersionDifferences = Schema.Schema.Type<typeof VersionDifferencesSchema>

export const GetLensVersionDifferenceOutputSchema = Schema.Struct({
  LensAlias: Schema.optionalKey(LensAliasSchema),
  LensArn: Schema.optionalKey(
    (() => {
      const M0 = LensArnSchema
      const M1 = Schema.Unknown.annotate({ description: 'The ARN for the lens.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  BaseLensVersion: Schema.optionalKey(
    (() => {
      const M0 = LensVersionSchema
      const M1 = Schema.Unknown.annotate({ description: 'The base version of the lens.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  TargetLensVersion: Schema.optionalKey(
    (() => {
      const M0 = LensVersionSchema
      const M1 = Schema.Unknown.annotate({ description: 'The target lens version for the lens.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  LatestLensVersion: Schema.optionalKey(
    (() => {
      const M0 = LensVersionSchema
      const M1 = Schema.Unknown.annotate({ description: 'The latest version of the lens.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  VersionDifferences: Schema.optionalKey(VersionDifferencesSchema),
}).annotate({ identifier: 'GetLensVersionDifferenceOutput' })

export type GetLensVersionDifferenceOutput = Schema.Schema.Type<
  typeof GetLensVersionDifferenceOutputSchema
>

export const MilestoneNameSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 3, {
    expected: 'a string of at least 3 characters',
  }),
  Schema.makeFilter((input) => [...input].length <= 100, {
    expected: 'a string of at most 100 characters',
  }),
)
  .annotate({
    description:
      '<p>The name of the milestone in a workload.</p> <p>Milestone names must be unique within a workload.</p>',
  })
  .annotate({ identifier: 'MilestoneName' })

export type MilestoneName = Schema.Schema.Type<typeof MilestoneNameSchema>

export const WorkloadDescriptionSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 3, {
    expected: 'a string of at least 3 characters',
  }),
  Schema.makeFilter((input) => [...input].length <= 250, {
    expected: 'a string of at most 250 characters',
  }),
)
  .annotate({ description: 'The description for the workload.' })
  .annotate({ identifier: 'WorkloadDescription' })

export type WorkloadDescription = Schema.Schema.Type<typeof WorkloadDescriptionSchema>

export const WorkloadEnvironmentSchema = Schema.Literals(['PRODUCTION', 'PREPRODUCTION'])
  .annotate({ description: 'The environment for the workload.' })
  .annotate({ identifier: 'WorkloadEnvironment' })

export type WorkloadEnvironment = Schema.Schema.Type<typeof WorkloadEnvironmentSchema>

export const WorkloadAccountIdsSchema = Schema.Array(AwsAccountIdSchema)
  .check(Schema.isMaxLength(100))
  .annotate({
    description: 'The list of Amazon Web Services account IDs associated with the workload.',
  })
  .annotate({ identifier: 'WorkloadAccountIds' })

export type WorkloadAccountIds = Schema.Schema.Type<typeof WorkloadAccountIdsSchema>

export const WorkloadAwsRegionsSchema = Schema.Array(AwsRegionSchema)
  .check(Schema.isMaxLength(50))
  .annotate({
    description:
      'The list of Amazon Web Services Regions associated with the workload, for example, <code>us-east-2</code>, or <code>ca-central-1</code>.',
  })
  .annotate({ identifier: 'WorkloadAwsRegions' })

export type WorkloadAwsRegions = Schema.Schema.Type<typeof WorkloadAwsRegionsSchema>

export const WorkloadNonAwsRegionsSchema = Schema.Array(WorkloadNonAwsRegionSchema)
  .check(Schema.isMaxLength(5))
  .annotate({
    description: ' The list of non-Amazon Web Services Regions associated with the workload.',
  })
  .annotate({ identifier: 'WorkloadNonAwsRegions' })

export type WorkloadNonAwsRegions = Schema.Schema.Type<typeof WorkloadNonAwsRegionsSchema>

export const WorkloadArchitecturalDesignSchema = Schema.String.check(
  Schema.isPattern(/^(|(https?|ftp):\/\/[^\s\/$.?#].[^\s]*)$/),
  Schema.makeFilter((input) => [...input].length <= 2048, {
    expected: 'a string of at most 2048 characters',
  }),
)
  .annotate({ description: 'The URL of the architectural design for the workload.' })
  .annotate({ identifier: 'WorkloadArchitecturalDesign' })

export type WorkloadArchitecturalDesign = Schema.Schema.Type<
  typeof WorkloadArchitecturalDesignSchema
>

export const WorkloadReviewOwnerSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 3, {
    expected: 'a string of at least 3 characters',
  }),
  Schema.makeFilter((input) => [...input].length <= 255, {
    expected: 'a string of at most 255 characters',
  }),
)
  .annotate({
    description:
      'The review owner of the workload. The name, email address, or identifier for the primary group or individual that owns the workload review process.',
  })
  .annotate({ identifier: 'WorkloadReviewOwner' })

export type WorkloadReviewOwner = Schema.Schema.Type<typeof WorkloadReviewOwnerSchema>

export const IsReviewOwnerUpdateAcknowledgedSchema = Schema.Boolean.annotate({
  identifier: 'IsReviewOwnerUpdateAcknowledged',
})

export type IsReviewOwnerUpdateAcknowledged = Schema.Schema.Type<
  typeof IsReviewOwnerUpdateAcknowledgedSchema
>

export const WorkloadIndustryTypeSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 100, {
    expected: 'a string of at most 100 characters',
  }),
)
  .annotate({
    description:
      '<p>The industry type for the workload.</p> <p>If specified, must be one of the following:</p> <ul> <li> <p> <code>Agriculture</code> </p> </li> <li> <p> <code>Automobile</code> </p> </li> <li> <p> <code>Defense</code> </p> </li> <li> <p> <code>Design and Engineering</code> </p> </li> <li> <p> <code>Digital Advertising</code> </p> </li> <li> <p> <code>Education</code> </p> </li> <li> <p> <code>Environmental Protection</code> </p> </li> <li> <p> <code>Financial Services</code> </p> </li> <li> <p> <code>Gaming</code> </p> </li> <li> <p> <code>General Public Services</code> </p> </li> <li> <p> <code>Healthcare</code> </p> </li> <li> <p> <code>Hospitality</code> </p> </li> <li> <p> <code>InfoTech</code> </p> </li> <li> <p> <code>Justice and Public Safety</code> </p> </li> <li> <p> <code>Life Sciences</code> </p> </li> <li> <p> <code>Manufacturing</code> </p> </li> <li> <p> <code>Media &amp; Entertainment</code> </p> </li> <li> <p> <code>Mining &amp; Resources</code> </p> </li> <li> <p> <code>Oil &amp; Gas</code> </p> </li> <li> <p> <code>Power &amp; Utilities</code> </p> </li> <li> <p> <code>Professional Services</code> </p> </li> <li> <p> <code>Real Estate &amp; Construction</code> </p> </li> <li> <p> <code>Retail &amp; Wholesale</code> </p> </li> <li> <p> <code>Social Protection</code> </p> </li> <li> <p> <code>Telecommunications</code> </p> </li> <li> <p> <code>Travel, Transportation &amp; Logistics</code> </p> </li> <li> <p> <code>Other</code> </p> </li> </ul>',
  })
  .annotate({ identifier: 'WorkloadIndustryType' })

export type WorkloadIndustryType = Schema.Schema.Type<typeof WorkloadIndustryTypeSchema>

export const WorkloadIndustrySchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 100, {
    expected: 'a string of at most 100 characters',
  }),
)
  .annotate({ description: 'The industry for the workload.' })
  .annotate({ identifier: 'WorkloadIndustry' })

export type WorkloadIndustry = Schema.Schema.Type<typeof WorkloadIndustrySchema>

export const WorkloadImprovementStatusSchema = Schema.Literals([
  'NOT_APPLICABLE',
  'NOT_STARTED',
  'IN_PROGRESS',
  'COMPLETE',
  'RISK_ACKNOWLEDGED',
])
  .annotate({ description: 'The improvement status for a workload.' })
  .annotate({ identifier: 'WorkloadImprovementStatus' })

export type WorkloadImprovementStatus = Schema.Schema.Type<typeof WorkloadImprovementStatusSchema>

export const WorkloadPillarPrioritiesSchema = Schema.Array(PillarIdSchema)
  .annotate({
    description:
      'The priorities of the pillars, which are used to order items in the improvement plan. Each pillar is represented by its <a>PillarReviewSummary$PillarId</a>.',
  })
  .annotate({ identifier: 'WorkloadPillarPriorities' })

export type WorkloadPillarPriorities = Schema.Schema.Type<typeof WorkloadPillarPrioritiesSchema>

export const WorkloadLensesSchema = Schema.Array(LensAliasSchema)
  .annotate({
    description:
      'The list of lenses associated with the workload. Each lens is identified by its <a>LensSummary$LensAlias</a>.',
  })
  .annotate({ identifier: 'WorkloadLenses' })

export type WorkloadLenses = Schema.Schema.Type<typeof WorkloadLensesSchema>

export const WorkloadDiscoveryConfigSchema = Schema.Struct({
  TrustedAdvisorIntegrationStatus: Schema.optionalKey(
    (() => {
      const M0 = TrustedAdvisorIntegrationStatusSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Discovery integration status in respect to Trusted Advisor for the workload.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})
  .annotate({ description: 'Discovery configuration associated to the workload.' })
  .annotate({ identifier: 'WorkloadDiscoveryConfig' })

export type WorkloadDiscoveryConfig = Schema.Schema.Type<typeof WorkloadDiscoveryConfigSchema>

export const WorkloadApplicationsSchema = Schema.Array(ApplicationArnSchema)
  .check(Schema.isMaxLength(1))
  .annotate({ identifier: 'WorkloadApplications' })

export type WorkloadApplications = Schema.Schema.Type<typeof WorkloadApplicationsSchema>

export const WorkloadSchema = Schema.Struct({
  WorkloadId: Schema.optionalKey(WorkloadIdSchema),
  WorkloadArn: Schema.optionalKey(WorkloadArnSchema),
  WorkloadName: Schema.optionalKey(WorkloadNameSchema),
  Description: Schema.optionalKey(WorkloadDescriptionSchema),
  Environment: Schema.optionalKey(WorkloadEnvironmentSchema),
  UpdatedAt: Schema.optionalKey(TimestampSchema),
  AccountIds: Schema.optionalKey(WorkloadAccountIdsSchema),
  AwsRegions: Schema.optionalKey(WorkloadAwsRegionsSchema),
  NonAwsRegions: Schema.optionalKey(WorkloadNonAwsRegionsSchema),
  ArchitecturalDesign: Schema.optionalKey(WorkloadArchitecturalDesignSchema),
  ReviewOwner: Schema.optionalKey(WorkloadReviewOwnerSchema),
  ReviewRestrictionDate: Schema.optionalKey(TimestampSchema),
  IsReviewOwnerUpdateAcknowledged: Schema.optionalKey(
    (() => {
      const M0 = IsReviewOwnerUpdateAcknowledgedSchema
      const M1 = Schema.Unknown.annotate({
        description:
          '<p>Flag indicating whether the workload owner has acknowledged that the <i>Review owner</i> field is required.</p> <p>If a <b>Review owner</b> is not added to the workload within 60 days of acknowledgement, access to the workload is restricted until an owner is added.</p>',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  IndustryType: Schema.optionalKey(WorkloadIndustryTypeSchema),
  Industry: Schema.optionalKey(WorkloadIndustrySchema),
  Notes: Schema.optionalKey(NotesSchema),
  ImprovementStatus: Schema.optionalKey(WorkloadImprovementStatusSchema),
  RiskCounts: Schema.optionalKey(RiskCountsSchema),
  PillarPriorities: Schema.optionalKey(WorkloadPillarPrioritiesSchema),
  Lenses: Schema.optionalKey(WorkloadLensesSchema),
  Owner: Schema.optionalKey(AwsAccountIdSchema),
  ShareInvitationId: Schema.optionalKey(
    (() => {
      const M0 = ShareInvitationIdSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The ID assigned to the share invitation.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  Tags: Schema.optionalKey(
    (() => {
      const M0 = TagMapSchema
      const M1 = Schema.Unknown.annotate({ description: 'The tags associated with the workload.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  DiscoveryConfig: Schema.optionalKey(
    (() => {
      const M0 = WorkloadDiscoveryConfigSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Discovery configuration associated to the workload.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  Applications: Schema.optionalKey(
    (() => {
      const M0 = WorkloadApplicationsSchema
      const M1 = Schema.Unknown.annotate({
        description: 'List of AppRegistry application ARNs associated to the workload.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})
  .annotate({ description: 'A workload return object.' })
  .annotate({ identifier: 'Workload' })

export type Workload = Schema.Schema.Type<typeof WorkloadSchema>

export const MilestoneSchema = Schema.Struct({
  MilestoneNumber: Schema.optionalKey(MilestoneNumberSchema),
  MilestoneName: Schema.optionalKey(MilestoneNameSchema),
  RecordedAt: Schema.optionalKey(TimestampSchema),
  Workload: Schema.optionalKey(WorkloadSchema),
})
  .annotate({ description: 'A milestone return object.' })
  .annotate({ identifier: 'Milestone' })

export type Milestone = Schema.Schema.Type<typeof MilestoneSchema>

export const GetMilestoneOutputSchema = Schema.Struct({
  WorkloadId: Schema.optionalKey(WorkloadIdSchema),
  Milestone: Schema.optionalKey(MilestoneSchema),
})
  .annotate({ description: 'Output of a get milestone call.' })
  .annotate({ identifier: 'GetMilestoneOutput' })

export type GetMilestoneOutput = Schema.Schema.Type<typeof GetMilestoneOutputSchema>

export const GetWorkloadOutputSchema = Schema.Struct({
  Workload: Schema.optionalKey(WorkloadSchema),
})
  .annotate({ description: 'Output of a get workload call.' })
  .annotate({ identifier: 'GetWorkloadOutput' })

export type GetWorkloadOutput = Schema.Schema.Type<typeof GetWorkloadOutputSchema>

export const ImportLensStatusSchema = Schema.Literals([
  'IN_PROGRESS',
  'COMPLETE',
  'ERROR',
]).annotate({ identifier: 'ImportLensStatus' })

export type ImportLensStatus = Schema.Schema.Type<typeof ImportLensStatusSchema>

export const ImportLensOutputSchema = Schema.Struct({
  LensArn: Schema.optionalKey(
    (() => {
      const M0 = LensArnSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The ARN for the lens that was created or updated.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  Status: Schema.optionalKey(
    (() => {
      const M0 = ImportLensStatusSchema
      const M1 = Schema.Unknown.annotate({ description: 'The status of the imported lens.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({ identifier: 'ImportLensOutput' })

export type ImportLensOutput = Schema.Schema.Type<typeof ImportLensOutputSchema>

export const ChoiceAnswerSummarySchema = Schema.Struct({
  ChoiceId: Schema.optionalKey(ChoiceIdSchema),
  Status: Schema.optionalKey(
    (() => {
      const M0 = ChoiceStatusSchema
      const M1 = Schema.Unknown.annotate({ description: 'The status of a choice.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  Reason: Schema.optionalKey(
    (() => {
      const M0 = ChoiceReasonSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The reason why a choice is non-applicable to a question in your workload.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})
  .annotate({
    description: 'A choice summary that has been answered on a question in your workload.',
  })
  .annotate({ identifier: 'ChoiceAnswerSummary' })

export type ChoiceAnswerSummary = Schema.Schema.Type<typeof ChoiceAnswerSummarySchema>

export const ChoiceAnswerSummariesSchema = Schema.Array(ChoiceAnswerSummarySchema).annotate({
  identifier: 'ChoiceAnswerSummaries',
})

export type ChoiceAnswerSummaries = Schema.Schema.Type<typeof ChoiceAnswerSummariesSchema>

export const AnswerSummarySchema = Schema.Struct({
  QuestionId: Schema.optionalKey(QuestionIdSchema),
  PillarId: Schema.optionalKey(PillarIdSchema),
  QuestionTitle: Schema.optionalKey(QuestionTitleSchema),
  Choices: Schema.optionalKey(ChoicesSchema),
  SelectedChoices: Schema.optionalKey(SelectedChoicesSchema),
  ChoiceAnswerSummaries: Schema.optionalKey(
    (() => {
      const M0 = ChoiceAnswerSummariesSchema
      const M1 = Schema.Unknown.annotate({
        description: 'A list of selected choices to a question in your workload.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  IsApplicable: Schema.optionalKey(IsApplicableSchema),
  Risk: Schema.optionalKey(RiskSchema),
  Reason: Schema.optionalKey(
    (() => {
      const M0 = AnswerReasonSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The reason why a choice is non-applicable to a question in your workload.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})
  .annotate({ description: 'An answer summary of a lens review in a workload.' })
  .annotate({ identifier: 'AnswerSummary' })

export type AnswerSummary = Schema.Schema.Type<typeof AnswerSummarySchema>

export const AnswerSummariesSchema = Schema.Array(AnswerSummarySchema)
  .annotate({ description: 'List of answer summaries of lens review in a workload.' })
  .annotate({ identifier: 'AnswerSummaries' })

export type AnswerSummaries = Schema.Schema.Type<typeof AnswerSummariesSchema>

export const ListAnswersOutputSchema = Schema.Struct({
  WorkloadId: Schema.optionalKey(WorkloadIdSchema),
  MilestoneNumber: Schema.optionalKey(MilestoneNumberSchema),
  LensAlias: Schema.optionalKey(LensAliasSchema),
  LensArn: Schema.optionalKey(
    (() => {
      const M0 = LensArnSchema
      const M1 = Schema.Unknown.annotate({ description: 'The ARN for the lens.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  AnswerSummaries: Schema.optionalKey(AnswerSummariesSchema),
  NextToken: Schema.optionalKey(NextTokenSchema),
})
  .annotate({ description: 'Output of a list answers call.' })
  .annotate({ identifier: 'ListAnswersOutput' })

export type ListAnswersOutput = Schema.Schema.Type<typeof ListAnswersOutputSchema>

export const CheckIdSchema = Schema.String.annotate({ identifier: 'CheckId' })

export type CheckId = Schema.Schema.Type<typeof CheckIdSchema>

export const CheckNameSchema = Schema.String.annotate({ identifier: 'CheckName' })

export type CheckName = Schema.Schema.Type<typeof CheckNameSchema>

export const CheckDescriptionSchema = Schema.String.annotate({ identifier: 'CheckDescription' })

export type CheckDescription = Schema.Schema.Type<typeof CheckDescriptionSchema>

export const CheckProviderSchema = Schema.Literal('TRUSTED_ADVISOR').annotate({
  identifier: 'CheckProvider',
})

export type CheckProvider = Schema.Schema.Type<typeof CheckProviderSchema>

export const CheckStatusSchema = Schema.Literals([
  'OKAY',
  'WARNING',
  'ERROR',
  'NOT_AVAILABLE',
  'FETCH_FAILED',
]).annotate({ identifier: 'CheckStatus' })

export type CheckStatus = Schema.Schema.Type<typeof CheckStatusSchema>

export const FlaggedResourcesSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1),
  Schema.isLessThanOrEqualTo(9999),
).annotate({ identifier: 'FlaggedResources' })

export type FlaggedResources = Schema.Schema.Type<typeof FlaggedResourcesSchema>

export const CheckFailureReasonSchema = Schema.Literals([
  'ASSUME_ROLE_ERROR',
  'ACCESS_DENIED',
  'UNKNOWN_ERROR',
  'PREMIUM_SUPPORT_REQUIRED',
]).annotate({ identifier: 'CheckFailureReason' })

export type CheckFailureReason = Schema.Schema.Type<typeof CheckFailureReasonSchema>

export const CheckDetailSchema = Schema.Struct({
  Id: Schema.optionalKey(
    (() => {
      const M0 = CheckIdSchema
      const M1 = Schema.Unknown.annotate({ description: 'Trusted Advisor check ID.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  Name: Schema.optionalKey(
    (() => {
      const M0 = CheckNameSchema
      const M1 = Schema.Unknown.annotate({ description: 'Trusted Advisor check name.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  Description: Schema.optionalKey(
    (() => {
      const M0 = CheckDescriptionSchema
      const M1 = Schema.Unknown.annotate({ description: 'Trusted Advisor check description.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  Provider: Schema.optionalKey(
    (() => {
      const M0 = CheckProviderSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Provider of the check related to the best practice.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  LensArn: Schema.optionalKey(
    (() => {
      const M0 = LensArnSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Well-Architected Lens ARN associated to the check.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  PillarId: Schema.optionalKey(PillarIdSchema),
  QuestionId: Schema.optionalKey(QuestionIdSchema),
  ChoiceId: Schema.optionalKey(ChoiceIdSchema),
  Status: Schema.optionalKey(
    (() => {
      const M0 = CheckStatusSchema
      const M1 = Schema.Unknown.annotate({ description: 'Status associated to the check.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  AccountId: Schema.optionalKey(AwsAccountIdSchema),
  FlaggedResources: Schema.optionalKey(
    (() => {
      const M0 = FlaggedResourcesSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Count of flagged resources associated to the check.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  Reason: Schema.optionalKey(
    (() => {
      const M0 = CheckFailureReasonSchema
      const M1 = Schema.Unknown.annotate({ description: 'Reason associated to the check.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  UpdatedAt: Schema.optionalKey(TimestampSchema),
})
  .annotate({
    description:
      'Account details for a Well-Architected best practice in relation to Trusted Advisor checks.',
  })
  .annotate({ identifier: 'CheckDetail' })

export type CheckDetail = Schema.Schema.Type<typeof CheckDetailSchema>

export const CheckDetailsSchema = Schema.Array(CheckDetailSchema).annotate({
  identifier: 'CheckDetails',
})

export type CheckDetails = Schema.Schema.Type<typeof CheckDetailsSchema>

export const ListCheckDetailsOutputSchema = Schema.Struct({
  CheckDetails: Schema.optionalKey(
    (() => {
      const M0 = CheckDetailsSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The details about the Trusted Advisor checks related to the Well-Architected best practice.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  NextToken: Schema.optionalKey(NextTokenSchema),
}).annotate({ identifier: 'ListCheckDetailsOutput' })

export type ListCheckDetailsOutput = Schema.Schema.Type<typeof ListCheckDetailsOutputSchema>

export const CheckStatusCountSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1),
  Schema.isLessThanOrEqualTo(101),
).annotate({ identifier: 'CheckStatusCount' })

export type CheckStatusCount = Schema.Schema.Type<typeof CheckStatusCountSchema>

export const AccountSummarySchema = Schema.Record(Schema.String, CheckStatusCountSchema)
  .annotate({
    description:
      'Account summary for a Well-Architected best practice in relation to Trusted Advisor checks.',
  })
  .annotate({ identifier: 'AccountSummary' })

export type AccountSummary = Schema.Schema.Type<typeof AccountSummarySchema>

export const CheckSummarySchema = Schema.Struct({
  Id: Schema.optionalKey(
    (() => {
      const M0 = CheckIdSchema
      const M1 = Schema.Unknown.annotate({ description: 'Trusted Advisor check ID.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  Name: Schema.optionalKey(
    (() => {
      const M0 = CheckNameSchema
      const M1 = Schema.Unknown.annotate({ description: 'Trusted Advisor check name.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  Provider: Schema.optionalKey(
    (() => {
      const M0 = CheckProviderSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Provider of the check related to the best practice.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  Description: Schema.optionalKey(
    (() => {
      const M0 = CheckDescriptionSchema
      const M1 = Schema.Unknown.annotate({ description: 'Trusted Advisor check description.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  UpdatedAt: Schema.optionalKey(TimestampSchema),
  LensArn: Schema.optionalKey(
    (() => {
      const M0 = LensArnSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Well-Architected Lens ARN associated to the check.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  PillarId: Schema.optionalKey(PillarIdSchema),
  QuestionId: Schema.optionalKey(QuestionIdSchema),
  ChoiceId: Schema.optionalKey(ChoiceIdSchema),
  Status: Schema.optionalKey(
    (() => {
      const M0 = CheckStatusSchema
      const M1 = Schema.Unknown.annotate({ description: 'Status associated to the check.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  AccountSummary: Schema.optionalKey(
    (() => {
      const M0 = AccountSummarySchema
      const M1 = Schema.Unknown.annotate({
        description: 'Account summary associated to the check.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})
  .annotate({ description: 'Trusted Advisor check summary.' })
  .annotate({ identifier: 'CheckSummary' })

export type CheckSummary = Schema.Schema.Type<typeof CheckSummarySchema>

export const CheckSummariesSchema = Schema.Array(CheckSummarySchema).annotate({
  identifier: 'CheckSummaries',
})

export type CheckSummaries = Schema.Schema.Type<typeof CheckSummariesSchema>

export const ListCheckSummariesOutputSchema = Schema.Struct({
  CheckSummaries: Schema.optionalKey(
    (() => {
      const M0 = CheckSummariesSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'List of Trusted Advisor summaries related to the Well-Architected best practice.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  NextToken: Schema.optionalKey(NextTokenSchema),
}).annotate({ identifier: 'ListCheckSummariesOutput' })

export type ListCheckSummariesOutput = Schema.Schema.Type<typeof ListCheckSummariesOutputSchema>

export const ChoiceImprovementPlanSchema = Schema.Struct({
  ChoiceId: Schema.optionalKey(ChoiceIdSchema),
  DisplayText: Schema.optionalKey(
    (() => {
      const M0 = DisplayTextSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The display text for the improvement plan.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  ImprovementPlanUrl: Schema.optionalKey(ImprovementPlanUrlSchema),
})
  .annotate({ description: 'The choice level improvement plan.' })
  .annotate({ identifier: 'ChoiceImprovementPlan' })

export type ChoiceImprovementPlan = Schema.Schema.Type<typeof ChoiceImprovementPlanSchema>

export const ChoiceImprovementPlansSchema = Schema.Array(ChoiceImprovementPlanSchema).annotate({
  identifier: 'ChoiceImprovementPlans',
})

export type ChoiceImprovementPlans = Schema.Schema.Type<typeof ChoiceImprovementPlansSchema>

export const ImprovementSummarySchema = Schema.Struct({
  QuestionId: Schema.optionalKey(QuestionIdSchema),
  PillarId: Schema.optionalKey(PillarIdSchema),
  QuestionTitle: Schema.optionalKey(QuestionTitleSchema),
  Risk: Schema.optionalKey(RiskSchema),
  ImprovementPlanUrl: Schema.optionalKey(ImprovementPlanUrlSchema),
  ImprovementPlans: Schema.optionalKey(
    (() => {
      const M0 = ChoiceImprovementPlansSchema
      const M1 = Schema.Unknown.annotate({ description: 'The improvement plan details.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})
  .annotate({ description: 'An improvement summary of a lens review in a workload.' })
  .annotate({ identifier: 'ImprovementSummary' })

export type ImprovementSummary = Schema.Schema.Type<typeof ImprovementSummarySchema>

export const ImprovementSummariesSchema = Schema.Array(ImprovementSummarySchema)
  .annotate({ description: 'List of improvement summaries of lens review in a workload.' })
  .annotate({ identifier: 'ImprovementSummaries' })

export type ImprovementSummaries = Schema.Schema.Type<typeof ImprovementSummariesSchema>

export const ListLensReviewImprovementsOutputSchema = Schema.Struct({
  WorkloadId: Schema.optionalKey(WorkloadIdSchema),
  MilestoneNumber: Schema.optionalKey(MilestoneNumberSchema),
  LensAlias: Schema.optionalKey(LensAliasSchema),
  LensArn: Schema.optionalKey(
    (() => {
      const M0 = LensArnSchema
      const M1 = Schema.Unknown.annotate({ description: 'The ARN for the lens.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  ImprovementSummaries: Schema.optionalKey(ImprovementSummariesSchema),
  NextToken: Schema.optionalKey(NextTokenSchema),
})
  .annotate({ description: 'Output of a list lens review improvements call.' })
  .annotate({ identifier: 'ListLensReviewImprovementsOutput' })

export type ListLensReviewImprovementsOutput = Schema.Schema.Type<
  typeof ListLensReviewImprovementsOutputSchema
>

export const LensReviewSummarySchema = Schema.Struct({
  LensAlias: Schema.optionalKey(LensAliasSchema),
  LensArn: Schema.optionalKey(
    (() => {
      const M0 = LensArnSchema
      const M1 = Schema.Unknown.annotate({ description: 'The ARN for the lens.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  LensVersion: Schema.optionalKey(
    (() => {
      const M0 = LensVersionSchema
      const M1 = Schema.Unknown.annotate({ description: 'The version of the lens.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  LensName: Schema.optionalKey(LensNameSchema),
  LensStatus: Schema.optionalKey(
    (() => {
      const M0 = LensStatusSchema
      const M1 = Schema.Unknown.annotate({ description: 'The status of the lens.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  UpdatedAt: Schema.optionalKey(TimestampSchema),
  RiskCounts: Schema.optionalKey(RiskCountsSchema),
})
  .annotate({ description: 'A lens review summary of a workload.' })
  .annotate({ identifier: 'LensReviewSummary' })

export type LensReviewSummary = Schema.Schema.Type<typeof LensReviewSummarySchema>

export const LensReviewSummariesSchema = Schema.Array(LensReviewSummarySchema)
  .annotate({ description: 'List of lens summaries of lens reviews of a workload.' })
  .annotate({ identifier: 'LensReviewSummaries' })

export type LensReviewSummaries = Schema.Schema.Type<typeof LensReviewSummariesSchema>

export const ListLensReviewsOutputSchema = Schema.Struct({
  WorkloadId: Schema.optionalKey(WorkloadIdSchema),
  MilestoneNumber: Schema.optionalKey(MilestoneNumberSchema),
  LensReviewSummaries: Schema.optionalKey(LensReviewSummariesSchema),
  NextToken: Schema.optionalKey(NextTokenSchema),
})
  .annotate({ description: 'Output of a list lens reviews call.' })
  .annotate({ identifier: 'ListLensReviewsOutput' })

export type ListLensReviewsOutput = Schema.Schema.Type<typeof ListLensReviewsOutputSchema>

export const SharedWithSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 12, {
    expected: 'a string of at least 12 characters',
  }),
  Schema.makeFilter((input) => [...input].length <= 2048, {
    expected: 'a string of at most 2048 characters',
  }),
)
  .annotate({
    description:
      'The Amazon Web Services account ID, IAM role, organization ID, or organizational unit (OU) ID with which the workload is shared.',
  })
  .annotate({ identifier: 'SharedWith' })

export type SharedWith = Schema.Schema.Type<typeof SharedWithSchema>

export const ShareStatusSchema = Schema.Literals([
  'ACCEPTED',
  'REJECTED',
  'PENDING',
  'REVOKED',
  'EXPIRED',
  'ASSOCIATING',
  'ASSOCIATED',
  'FAILED',
])
  .annotate({ description: 'The status of a workload share.' })
  .annotate({ identifier: 'ShareStatus' })

export type ShareStatus = Schema.Schema.Type<typeof ShareStatusSchema>

export const StatusMessageSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 512, {
    expected: 'a string of at most 512 characters',
  }),
).annotate({ identifier: 'StatusMessage' })

export type StatusMessage = Schema.Schema.Type<typeof StatusMessageSchema>

export const LensShareSummarySchema = Schema.Struct({
  ShareId: Schema.optionalKey(ShareIdSchema),
  SharedWith: Schema.optionalKey(SharedWithSchema),
  Status: Schema.optionalKey(ShareStatusSchema),
  StatusMessage: Schema.optionalKey(
    (() => {
      const M0 = StatusMessageSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Optional message to compliment the Status field.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})
  .annotate({ description: 'A lens share summary return object.' })
  .annotate({ identifier: 'LensShareSummary' })

export type LensShareSummary = Schema.Schema.Type<typeof LensShareSummarySchema>

export const LensShareSummariesSchema = Schema.Array(LensShareSummarySchema).annotate({
  identifier: 'LensShareSummaries',
})

export type LensShareSummaries = Schema.Schema.Type<typeof LensShareSummariesSchema>

export const ListLensSharesOutputSchema = Schema.Struct({
  LensShareSummaries: Schema.optionalKey(
    (() => {
      const M0 = LensShareSummariesSchema
      const M1 = Schema.Unknown.annotate({ description: 'A list of lens share summaries.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  NextToken: Schema.optionalKey(NextTokenSchema),
}).annotate({ identifier: 'ListLensSharesOutput' })

export type ListLensSharesOutput = Schema.Schema.Type<typeof ListLensSharesOutputSchema>

export const LensTypeSchema = Schema.Literals([
  'AWS_OFFICIAL',
  'CUSTOM_SHARED',
  'CUSTOM_SELF',
]).annotate({ identifier: 'LensType' })

export type LensType = Schema.Schema.Type<typeof LensTypeSchema>

export const LensSummarySchema = Schema.Struct({
  LensArn: Schema.optionalKey(
    (() => {
      const M0 = LensArnSchema
      const M1 = Schema.Unknown.annotate({ description: 'The ARN of the lens.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  LensAlias: Schema.optionalKey(LensAliasSchema),
  LensName: Schema.optionalKey(LensNameSchema),
  LensType: Schema.optionalKey(
    (() => {
      const M0 = LensTypeSchema
      const M1 = Schema.Unknown.annotate({ description: 'The type of the lens.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  Description: Schema.optionalKey(LensDescriptionSchema),
  CreatedAt: Schema.optionalKey(TimestampSchema),
  UpdatedAt: Schema.optionalKey(TimestampSchema),
  LensVersion: Schema.optionalKey(
    (() => {
      const M0 = LensVersionSchema
      const M1 = Schema.Unknown.annotate({ description: 'The version of the lens.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  Owner: Schema.optionalKey(AwsAccountIdSchema),
  LensStatus: Schema.optionalKey(
    (() => {
      const M0 = LensStatusSchema
      const M1 = Schema.Unknown.annotate({ description: 'The status of the lens.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})
  .annotate({ description: 'A lens summary of a lens.' })
  .annotate({ identifier: 'LensSummary' })

export type LensSummary = Schema.Schema.Type<typeof LensSummarySchema>

export const LensSummariesSchema = Schema.Array(LensSummarySchema)
  .annotate({ description: 'List of lens summaries of available lenses.' })
  .annotate({ identifier: 'LensSummaries' })

export type LensSummaries = Schema.Schema.Type<typeof LensSummariesSchema>

export const ListLensesOutputSchema = Schema.Struct({
  LensSummaries: Schema.optionalKey(LensSummariesSchema),
  NextToken: Schema.optionalKey(NextTokenSchema),
})
  .annotate({ description: 'Output of a list lenses call.' })
  .annotate({ identifier: 'ListLensesOutput' })

export type ListLensesOutput = Schema.Schema.Type<typeof ListLensesOutputSchema>

export const WorkloadSummarySchema = Schema.Struct({
  WorkloadId: Schema.optionalKey(WorkloadIdSchema),
  WorkloadArn: Schema.optionalKey(WorkloadArnSchema),
  WorkloadName: Schema.optionalKey(WorkloadNameSchema),
  Owner: Schema.optionalKey(AwsAccountIdSchema),
  UpdatedAt: Schema.optionalKey(TimestampSchema),
  Lenses: Schema.optionalKey(WorkloadLensesSchema),
  RiskCounts: Schema.optionalKey(RiskCountsSchema),
  ImprovementStatus: Schema.optionalKey(WorkloadImprovementStatusSchema),
})
  .annotate({ description: 'A workload summary return object.' })
  .annotate({ identifier: 'WorkloadSummary' })

export type WorkloadSummary = Schema.Schema.Type<typeof WorkloadSummarySchema>

export const MilestoneSummarySchema = Schema.Struct({
  MilestoneNumber: Schema.optionalKey(MilestoneNumberSchema),
  MilestoneName: Schema.optionalKey(MilestoneNameSchema),
  RecordedAt: Schema.optionalKey(TimestampSchema),
  WorkloadSummary: Schema.optionalKey(WorkloadSummarySchema),
})
  .annotate({ description: 'A milestone summary return object.' })
  .annotate({ identifier: 'MilestoneSummary' })

export type MilestoneSummary = Schema.Schema.Type<typeof MilestoneSummarySchema>

export const MilestoneSummariesSchema = Schema.Array(MilestoneSummarySchema)
  .annotate({ description: 'A list of milestone summaries.' })
  .annotate({ identifier: 'MilestoneSummaries' })

export type MilestoneSummaries = Schema.Schema.Type<typeof MilestoneSummariesSchema>

export const ListMilestonesOutputSchema = Schema.Struct({
  WorkloadId: Schema.optionalKey(WorkloadIdSchema),
  MilestoneSummaries: Schema.optionalKey(MilestoneSummariesSchema),
  NextToken: Schema.optionalKey(NextTokenSchema),
})
  .annotate({ description: 'Output of a list milestones call.' })
  .annotate({ identifier: 'ListMilestonesOutput' })

export type ListMilestonesOutput = Schema.Schema.Type<typeof ListMilestonesOutputSchema>

export const NotificationTypeSchema = Schema.Literals([
  'LENS_VERSION_UPGRADED',
  'LENS_VERSION_DEPRECATED',
]).annotate({ identifier: 'NotificationType' })

export type NotificationType = Schema.Schema.Type<typeof NotificationTypeSchema>

export const LensUpgradeSummarySchema = Schema.Struct({
  WorkloadId: Schema.optionalKey(WorkloadIdSchema),
  WorkloadName: Schema.optionalKey(WorkloadNameSchema),
  LensAlias: Schema.optionalKey(LensAliasSchema),
  LensArn: Schema.optionalKey(
    (() => {
      const M0 = LensArnSchema
      const M1 = Schema.Unknown.annotate({ description: 'The ARN for the lens.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  CurrentLensVersion: Schema.optionalKey(
    (() => {
      const M0 = LensVersionSchema
      const M1 = Schema.Unknown.annotate({ description: 'The current version of the lens.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  LatestLensVersion: Schema.optionalKey(
    (() => {
      const M0 = LensVersionSchema
      const M1 = Schema.Unknown.annotate({ description: 'The latest version of the lens.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})
  .annotate({ description: 'Lens upgrade summary return object.' })
  .annotate({ identifier: 'LensUpgradeSummary' })

export type LensUpgradeSummary = Schema.Schema.Type<typeof LensUpgradeSummarySchema>

export const NotificationSummarySchema = Schema.Struct({
  Type: Schema.optionalKey(
    (() => {
      const M0 = NotificationTypeSchema
      const M1 = Schema.Unknown.annotate({ description: 'The type of notification.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  LensUpgradeSummary: Schema.optionalKey(
    (() => {
      const M0 = LensUpgradeSummarySchema
      const M1 = Schema.Unknown.annotate({ description: 'Summary of lens upgrade.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})
  .annotate({ description: 'A notification summary return object.' })
  .annotate({ identifier: 'NotificationSummary' })

export type NotificationSummary = Schema.Schema.Type<typeof NotificationSummarySchema>

export const NotificationSummariesSchema = Schema.Array(NotificationSummarySchema).annotate({
  identifier: 'NotificationSummaries',
})

export type NotificationSummaries = Schema.Schema.Type<typeof NotificationSummariesSchema>

export const ListNotificationsOutputSchema = Schema.Struct({
  NotificationSummaries: Schema.optionalKey(
    (() => {
      const M0 = NotificationSummariesSchema
      const M1 = Schema.Unknown.annotate({
        description: 'List of lens notification summaries in a workload.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  NextToken: Schema.optionalKey(NextTokenSchema),
}).annotate({ identifier: 'ListNotificationsOutput' })

export type ListNotificationsOutput = Schema.Schema.Type<typeof ListNotificationsOutputSchema>

export const PermissionTypeSchema = Schema.Literals(['READONLY', 'CONTRIBUTOR'])
  .annotate({ description: 'Permission granted on a workload share.' })
  .annotate({ identifier: 'PermissionType' })

export type PermissionType = Schema.Schema.Type<typeof PermissionTypeSchema>

export const ShareResourceTypeSchema = Schema.Literals(['WORKLOAD', 'LENS']).annotate({
  identifier: 'ShareResourceType',
})

export type ShareResourceType = Schema.Schema.Type<typeof ShareResourceTypeSchema>

export const ShareInvitationSummarySchema = Schema.Struct({
  ShareInvitationId: Schema.optionalKey(
    (() => {
      const M0 = ShareInvitationIdSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The ID assigned to the share invitation.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  SharedBy: Schema.optionalKey(AwsAccountIdSchema),
  SharedWith: Schema.optionalKey(SharedWithSchema),
  PermissionType: Schema.optionalKey(PermissionTypeSchema),
  ShareResourceType: Schema.optionalKey(
    (() => {
      const M0 = ShareResourceTypeSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The resource type of the share invitation.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  WorkloadName: Schema.optionalKey(WorkloadNameSchema),
  WorkloadId: Schema.optionalKey(WorkloadIdSchema),
  LensName: Schema.optionalKey(LensNameSchema),
  LensArn: Schema.optionalKey(
    (() => {
      const M0 = LensArnSchema
      const M1 = Schema.Unknown.annotate({ description: 'The ARN for the lens.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})
  .annotate({ description: 'A share invitation summary return object.' })
  .annotate({ identifier: 'ShareInvitationSummary' })

export type ShareInvitationSummary = Schema.Schema.Type<typeof ShareInvitationSummarySchema>

export const ShareInvitationSummariesSchema = Schema.Array(ShareInvitationSummarySchema).annotate({
  identifier: 'ShareInvitationSummaries',
})

export type ShareInvitationSummaries = Schema.Schema.Type<typeof ShareInvitationSummariesSchema>

export const ListShareInvitationsOutputSchema = Schema.Struct({
  ShareInvitationSummaries: Schema.optionalKey(
    (() => {
      const M0 = ShareInvitationSummariesSchema
      const M1 = Schema.Unknown.annotate({
        description: 'List of share invitation summaries in a workload.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  NextToken: Schema.optionalKey(NextTokenSchema),
})
  .annotate({ description: 'Input for List Share Invitations' })
  .annotate({ identifier: 'ListShareInvitationsOutput' })

export type ListShareInvitationsOutput = Schema.Schema.Type<typeof ListShareInvitationsOutputSchema>

export const ListTagsForResourceOutputSchema = Schema.Struct({
  Tags: Schema.optionalKey(
    (() => {
      const M0 = TagMapSchema
      const M1 = Schema.Unknown.annotate({ description: 'The tags for the resource.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({ identifier: 'ListTagsForResourceOutput' })

export type ListTagsForResourceOutput = Schema.Schema.Type<typeof ListTagsForResourceOutputSchema>

export const WorkloadShareSummarySchema = Schema.Struct({
  ShareId: Schema.optionalKey(ShareIdSchema),
  SharedWith: Schema.optionalKey(SharedWithSchema),
  PermissionType: Schema.optionalKey(PermissionTypeSchema),
  Status: Schema.optionalKey(ShareStatusSchema),
  StatusMessage: Schema.optionalKey(
    (() => {
      const M0 = StatusMessageSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Optional message to compliment the Status field.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})
  .annotate({ description: 'A workload share summary return object.' })
  .annotate({ identifier: 'WorkloadShareSummary' })

export type WorkloadShareSummary = Schema.Schema.Type<typeof WorkloadShareSummarySchema>

export const WorkloadShareSummariesSchema = Schema.Array(WorkloadShareSummarySchema)
  .annotate({ description: 'A list of workload share summaries.' })
  .annotate({ identifier: 'WorkloadShareSummaries' })

export type WorkloadShareSummaries = Schema.Schema.Type<typeof WorkloadShareSummariesSchema>

export const ListWorkloadSharesOutputSchema = Schema.Struct({
  WorkloadId: Schema.optionalKey(WorkloadIdSchema),
  WorkloadShareSummaries: Schema.optionalKey(WorkloadShareSummariesSchema),
  NextToken: Schema.optionalKey(NextTokenSchema),
})
  .annotate({ description: 'Input for List Workload Share' })
  .annotate({ identifier: 'ListWorkloadSharesOutput' })

export type ListWorkloadSharesOutput = Schema.Schema.Type<typeof ListWorkloadSharesOutputSchema>

export const WorkloadSummariesSchema = Schema.Array(WorkloadSummarySchema)
  .annotate({ description: 'A list of workload summaries.' })
  .annotate({ identifier: 'WorkloadSummaries' })

export type WorkloadSummaries = Schema.Schema.Type<typeof WorkloadSummariesSchema>

export const ListWorkloadsOutputSchema = Schema.Struct({
  WorkloadSummaries: Schema.optionalKey(WorkloadSummariesSchema),
  NextToken: Schema.optionalKey(NextTokenSchema),
})
  .annotate({ description: 'Output of a list workloads call.' })
  .annotate({ identifier: 'ListWorkloadsOutput' })

export type ListWorkloadsOutput = Schema.Schema.Type<typeof ListWorkloadsOutputSchema>

export const TagResourceOutputSchema = Schema.Struct({}).annotate({
  identifier: 'TagResourceOutput',
})

export type TagResourceOutput = Schema.Schema.Type<typeof TagResourceOutputSchema>

export const UntagResourceOutputSchema = Schema.Struct({}).annotate({
  identifier: 'UntagResourceOutput',
})

export type UntagResourceOutput = Schema.Schema.Type<typeof UntagResourceOutputSchema>

export const TagKeySchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 128, {
    expected: 'a string of at most 128 characters',
  }),
).annotate({ identifier: 'TagKey' })

export type TagKey = Schema.Schema.Type<typeof TagKeySchema>

export const UpdateAnswerOutputSchema = Schema.Struct({
  WorkloadId: Schema.optionalKey(WorkloadIdSchema),
  LensAlias: Schema.optionalKey(LensAliasSchema),
  LensArn: Schema.optionalKey(
    (() => {
      const M0 = LensArnSchema
      const M1 = Schema.Unknown.annotate({ description: 'The ARN for the lens.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  Answer: Schema.optionalKey(AnswerSchema),
})
  .annotate({ description: 'Output of a update answer call.' })
  .annotate({ identifier: 'UpdateAnswerOutput' })

export type UpdateAnswerOutput = Schema.Schema.Type<typeof UpdateAnswerOutputSchema>

export const ChoiceUpdateSchema = Schema.Struct({
  Status: (() => {
    const M0 = ChoiceStatusSchema
    const M1 = Schema.Unknown.annotate({ description: 'The status of a choice.' })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  Reason: Schema.optionalKey(
    (() => {
      const M0 = ChoiceReasonSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The reason why a choice is non-applicable to a question in your workload.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  Notes: Schema.optionalKey(
    (() => {
      const M0 = ChoiceNotesSchema
      const M1 = Schema.Unknown.annotate({ description: 'The notes associated with a choice.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})
  .annotate({ description: 'A list of choices to be updated.' })
  .annotate({ identifier: 'ChoiceUpdate' })

export type ChoiceUpdate = Schema.Schema.Type<typeof ChoiceUpdateSchema>

export const UpdateLensReviewOutputSchema = Schema.Struct({
  WorkloadId: Schema.optionalKey(WorkloadIdSchema),
  LensReview: Schema.optionalKey(LensReviewSchema),
})
  .annotate({ description: 'Output of a update lens review call.' })
  .annotate({ identifier: 'UpdateLensReviewOutput' })

export type UpdateLensReviewOutput = Schema.Schema.Type<typeof UpdateLensReviewOutputSchema>

export const ShareInvitationSchema = Schema.Struct({
  ShareInvitationId: Schema.optionalKey(
    (() => {
      const M0 = ShareInvitationIdSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The ID assigned to the share invitation.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  ShareResourceType: Schema.optionalKey(
    (() => {
      const M0 = ShareResourceTypeSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The resource type of the share invitation.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  WorkloadId: Schema.optionalKey(WorkloadIdSchema),
  LensAlias: Schema.optionalKey(LensAliasSchema),
  LensArn: Schema.optionalKey(
    (() => {
      const M0 = LensArnSchema
      const M1 = Schema.Unknown.annotate({ description: 'The ARN for the lens.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})
  .annotate({ description: 'The share invitation.' })
  .annotate({ identifier: 'ShareInvitation' })

export type ShareInvitation = Schema.Schema.Type<typeof ShareInvitationSchema>

export const UpdateShareInvitationOutputSchema = Schema.Struct({
  ShareInvitation: Schema.optionalKey(
    (() => {
      const M0 = ShareInvitationSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The updated workload or custom lens share invitation.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({ identifier: 'UpdateShareInvitationOutput' })

export type UpdateShareInvitationOutput = Schema.Schema.Type<
  typeof UpdateShareInvitationOutputSchema
>

export const UpdateWorkloadOutputSchema = Schema.Struct({
  Workload: Schema.optionalKey(WorkloadSchema),
})
  .annotate({ description: 'Output of an update workload call.' })
  .annotate({ identifier: 'UpdateWorkloadOutput' })

export type UpdateWorkloadOutput = Schema.Schema.Type<typeof UpdateWorkloadOutputSchema>

export const WorkloadShareSchema = Schema.Struct({
  ShareId: Schema.optionalKey(ShareIdSchema),
  SharedBy: Schema.optionalKey(AwsAccountIdSchema),
  SharedWith: Schema.optionalKey(SharedWithSchema),
  PermissionType: Schema.optionalKey(PermissionTypeSchema),
  Status: Schema.optionalKey(ShareStatusSchema),
  WorkloadName: Schema.optionalKey(WorkloadNameSchema),
  WorkloadId: Schema.optionalKey(WorkloadIdSchema),
})
  .annotate({ description: 'A workload share return object.' })
  .annotate({ identifier: 'WorkloadShare' })

export type WorkloadShare = Schema.Schema.Type<typeof WorkloadShareSchema>

export const UpdateWorkloadShareOutputSchema = Schema.Struct({
  WorkloadId: Schema.optionalKey(WorkloadIdSchema),
  WorkloadShare: Schema.optionalKey(WorkloadShareSchema),
})
  .annotate({ description: 'Input for Update Workload Share' })
  .annotate({ identifier: 'UpdateWorkloadShareOutput' })

export type UpdateWorkloadShareOutput = Schema.Schema.Type<typeof UpdateWorkloadShareOutputSchema>

export const LensAliasesSchema = Schema.Array(LensAliasSchema)
  .check(Schema.isMinLength(1))
  .annotate({
    description:
      '<p>List of lens aliases to associate or disassociate with a workload. Up to 10 lenses can be specified.</p> <p>Identify a lens using its <a>LensSummary$LensAlias</a>.</p>',
  })
  .annotate({ identifier: 'LensAliases' })

export type LensAliases = Schema.Schema.Type<typeof LensAliasesSchema>

export const AssociateLensesInputSchema = Schema.Struct({ LensAliases: LensAliasesSchema })
  .annotate({ description: 'Input to associate lens reviews.' })
  .annotate({ identifier: 'AssociateLensesInput' })

export type AssociateLensesInput = Schema.Schema.Type<typeof AssociateLensesInputSchema>

export const ChoiceUpdatesSchema = Schema.Record(Schema.String, ChoiceUpdateSchema).annotate({
  identifier: 'ChoiceUpdates',
})

export type ChoiceUpdates = Schema.Schema.Type<typeof ChoiceUpdatesSchema>

export const ClientRequestTokenSchema = Schema.String.annotate({
  description:
    '<p>A unique case-sensitive string used to ensure that this request is idempotent (executes only once).</p> <p>You should not reuse the same token for other requests. If you retry a request with the same client request token and the same parameters after the original request has completed successfully, the result of the original request is returned.</p> <important> <p>This token is listed as required, however, if you do not specify it, the Amazon Web Services SDKs automatically generate one for you. If you are not using the Amazon Web Services SDK or the CLI, you must provide this token or the request will fail.</p> </important>',
}).annotate({ identifier: 'ClientRequestToken' })

export type ClientRequestToken = Schema.Schema.Type<typeof ClientRequestTokenSchema>

export const CreateLensShareInputSchema = Schema.Struct({
  SharedWith: SharedWithSchema,
  ClientRequestToken: ClientRequestTokenSchema,
}).annotate({ identifier: 'CreateLensShareInput' })

export type CreateLensShareInput = Schema.Schema.Type<typeof CreateLensShareInputSchema>

export const IsMajorVersionSchema = Schema.Boolean.annotate({ identifier: 'IsMajorVersion' })

export type IsMajorVersion = Schema.Schema.Type<typeof IsMajorVersionSchema>

export const CreateLensVersionInputSchema = Schema.Struct({
  LensVersion: (() => {
    const M0 = LensVersionSchema
    const M1 = Schema.Unknown.annotate({ description: 'The version of the lens being created.' })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  IsMajorVersion: Schema.optionalKey(
    (() => {
      const M0 = IsMajorVersionSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Set to true if this new major lens version.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  ClientRequestToken: ClientRequestTokenSchema,
}).annotate({ identifier: 'CreateLensVersionInput' })

export type CreateLensVersionInput = Schema.Schema.Type<typeof CreateLensVersionInputSchema>

export const CreateMilestoneInputSchema = Schema.Struct({
  MilestoneName: MilestoneNameSchema,
  ClientRequestToken: ClientRequestTokenSchema,
})
  .annotate({ description: 'Input for milestone creation.' })
  .annotate({ identifier: 'CreateMilestoneInput' })

export type CreateMilestoneInput = Schema.Schema.Type<typeof CreateMilestoneInputSchema>

export const CreateWorkloadInputSchema = Schema.Struct({
  WorkloadName: WorkloadNameSchema,
  Description: WorkloadDescriptionSchema,
  Environment: WorkloadEnvironmentSchema,
  AccountIds: Schema.optionalKey(WorkloadAccountIdsSchema),
  AwsRegions: Schema.optionalKey(WorkloadAwsRegionsSchema),
  NonAwsRegions: Schema.optionalKey(WorkloadNonAwsRegionsSchema),
  PillarPriorities: Schema.optionalKey(WorkloadPillarPrioritiesSchema),
  ArchitecturalDesign: Schema.optionalKey(WorkloadArchitecturalDesignSchema),
  ReviewOwner: Schema.optionalKey(WorkloadReviewOwnerSchema),
  IndustryType: Schema.optionalKey(WorkloadIndustryTypeSchema),
  Industry: Schema.optionalKey(WorkloadIndustrySchema),
  Lenses: WorkloadLensesSchema,
  Notes: Schema.optionalKey(NotesSchema),
  ClientRequestToken: ClientRequestTokenSchema,
  Tags: Schema.optionalKey(
    (() => {
      const M0 = TagMapSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The tags to be associated with the workload.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  DiscoveryConfig: Schema.optionalKey(
    (() => {
      const M0 = WorkloadDiscoveryConfigSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Well-Architected discovery configuration settings associated to the workload.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  Applications: Schema.optionalKey(
    (() => {
      const M0 = WorkloadApplicationsSchema
      const M1 = Schema.Unknown.annotate({
        description: 'List of AppRegistry application ARNs associated to the workload.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})
  .annotate({ description: 'Input for workload creation.' })
  .annotate({ identifier: 'CreateWorkloadInput' })

export type CreateWorkloadInput = Schema.Schema.Type<typeof CreateWorkloadInputSchema>

export const CreateWorkloadShareInputSchema = Schema.Struct({
  SharedWith: SharedWithSchema,
  PermissionType: PermissionTypeSchema,
  ClientRequestToken: ClientRequestTokenSchema,
})
  .annotate({ description: 'Input for Create Workload Share' })
  .annotate({ identifier: 'CreateWorkloadShareInput' })

export type CreateWorkloadShareInput = Schema.Schema.Type<typeof CreateWorkloadShareInputSchema>

export const LensStatusTypeSchema = Schema.Literals(['ALL', 'DRAFT', 'PUBLISHED']).annotate({
  identifier: 'LensStatusType',
})

export type LensStatusType = Schema.Schema.Type<typeof LensStatusTypeSchema>

export const DeleteLensInputSchema = Schema.Struct({}).annotate({ identifier: 'DeleteLensInput' })

export type DeleteLensInput = Schema.Schema.Type<typeof DeleteLensInputSchema>

export const DeleteLensShareInputSchema = Schema.Struct({}).annotate({
  identifier: 'DeleteLensShareInput',
})

export type DeleteLensShareInput = Schema.Schema.Type<typeof DeleteLensShareInputSchema>

export const DeleteWorkloadInputSchema = Schema.Struct({})
  .annotate({ description: 'Input for workload deletion.' })
  .annotate({ identifier: 'DeleteWorkloadInput' })

export type DeleteWorkloadInput = Schema.Schema.Type<typeof DeleteWorkloadInputSchema>

export const DeleteWorkloadShareInputSchema = Schema.Struct({})
  .annotate({ description: 'Input for Delete Workload Share' })
  .annotate({ identifier: 'DeleteWorkloadShareInput' })

export type DeleteWorkloadShareInput = Schema.Schema.Type<typeof DeleteWorkloadShareInputSchema>

export const DisassociateLensesInputSchema = Schema.Struct({ LensAliases: LensAliasesSchema })
  .annotate({ description: 'Input to disassociate lens reviews.' })
  .annotate({ identifier: 'DisassociateLensesInput' })

export type DisassociateLensesInput = Schema.Schema.Type<typeof DisassociateLensesInputSchema>

export const ExportLensInputSchema = Schema.Struct({}).annotate({ identifier: 'ExportLensInput' })

export type ExportLensInput = Schema.Schema.Type<typeof ExportLensInputSchema>

export const GetAnswerInputSchema = Schema.Struct({})
  .annotate({ description: 'Input to get answer.' })
  .annotate({ identifier: 'GetAnswerInput' })

export type GetAnswerInput = Schema.Schema.Type<typeof GetAnswerInputSchema>

export const ReportFormatSchema = Schema.Literals(['PDF', 'JSON']).annotate({
  identifier: 'ReportFormat',
})

export type ReportFormat = Schema.Schema.Type<typeof ReportFormatSchema>

export const IncludeSharedResourcesSchema = Schema.Boolean.annotate({
  identifier: 'IncludeSharedResources',
})

export type IncludeSharedResources = Schema.Schema.Type<typeof IncludeSharedResourcesSchema>

export const GetConsolidatedReportMaxResultsSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1),
  Schema.isLessThanOrEqualTo(15),
).annotate({ identifier: 'GetConsolidatedReportMaxResults' })

export type GetConsolidatedReportMaxResults = Schema.Schema.Type<
  typeof GetConsolidatedReportMaxResultsSchema
>

export const GetConsolidatedReportInputSchema = Schema.Struct({}).annotate({
  identifier: 'GetConsolidatedReportInput',
})

export type GetConsolidatedReportInput = Schema.Schema.Type<typeof GetConsolidatedReportInputSchema>

export const GetLensInputSchema = Schema.Struct({}).annotate({ identifier: 'GetLensInput' })

export type GetLensInput = Schema.Schema.Type<typeof GetLensInputSchema>

export const GetLensReviewInputSchema = Schema.Struct({})
  .annotate({ description: 'Input to get lens review.' })
  .annotate({ identifier: 'GetLensReviewInput' })

export type GetLensReviewInput = Schema.Schema.Type<typeof GetLensReviewInputSchema>

export const GetLensReviewReportInputSchema = Schema.Struct({})
  .annotate({ description: 'Input to get lens review report.' })
  .annotate({ identifier: 'GetLensReviewReportInput' })

export type GetLensReviewReportInput = Schema.Schema.Type<typeof GetLensReviewReportInputSchema>

export const GetLensVersionDifferenceInputSchema = Schema.Struct({}).annotate({
  identifier: 'GetLensVersionDifferenceInput',
})

export type GetLensVersionDifferenceInput = Schema.Schema.Type<
  typeof GetLensVersionDifferenceInputSchema
>

export const GetMilestoneInputSchema = Schema.Struct({})
  .annotate({ description: 'Input to get a milestone.' })
  .annotate({ identifier: 'GetMilestoneInput' })

export type GetMilestoneInput = Schema.Schema.Type<typeof GetMilestoneInputSchema>

export const GetWorkloadInputSchema = Schema.Struct({})
  .annotate({ description: 'Input to get a workload.' })
  .annotate({ identifier: 'GetWorkloadInput' })

export type GetWorkloadInput = Schema.Schema.Type<typeof GetWorkloadInputSchema>

export const ImportLensInputSchema = Schema.Struct({
  LensAlias: Schema.optionalKey(LensAliasSchema),
  JSONString: (() => {
    const M0 = LensJSONSchema
    const M1 = Schema.Unknown.annotate({ description: 'The JSON representation of a lens.' })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  ClientRequestToken: ClientRequestTokenSchema,
  Tags: Schema.optionalKey(
    (() => {
      const M0 = TagMapSchema
      const M1 = Schema.Unknown.annotate({ description: 'Tags to associate to a lens.' })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({ identifier: 'ImportLensInput' })

export type ImportLensInput = Schema.Schema.Type<typeof ImportLensInputSchema>

export const LensNamePrefixSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 100, {
    expected: 'a string of at most 100 characters',
  }),
).annotate({ identifier: 'LensNamePrefix' })

export type LensNamePrefix = Schema.Schema.Type<typeof LensNamePrefixSchema>

export const ListAnswersMaxResultsSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1),
  Schema.isLessThanOrEqualTo(50),
).annotate({ identifier: 'ListAnswersMaxResults' })

export type ListAnswersMaxResults = Schema.Schema.Type<typeof ListAnswersMaxResultsSchema>

export const ListAnswersInputSchema = Schema.Struct({})
  .annotate({ description: 'Input to list answers.' })
  .annotate({ identifier: 'ListAnswersInput' })

export type ListAnswersInput = Schema.Schema.Type<typeof ListAnswersInputSchema>

export const MaxResultsSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1),
  Schema.isLessThanOrEqualTo(50),
)
  .annotate({ description: 'The maximum number of results to return for this request.' })
  .annotate({ identifier: 'MaxResults' })

export type MaxResults = Schema.Schema.Type<typeof MaxResultsSchema>

export const ListCheckDetailsInputSchema = Schema.Struct({
  NextToken: Schema.optionalKey(NextTokenSchema),
  MaxResults: Schema.optionalKey(MaxResultsSchema),
  LensArn: (() => {
    const M0 = LensArnSchema
    const M1 = Schema.Unknown.annotate({ description: 'Well-Architected Lens ARN.' })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  PillarId: PillarIdSchema,
  QuestionId: QuestionIdSchema,
  ChoiceId: ChoiceIdSchema,
}).annotate({ identifier: 'ListCheckDetailsInput' })

export type ListCheckDetailsInput = Schema.Schema.Type<typeof ListCheckDetailsInputSchema>

export const ListCheckSummariesInputSchema = Schema.Struct({
  NextToken: Schema.optionalKey(NextTokenSchema),
  MaxResults: Schema.optionalKey(MaxResultsSchema),
  LensArn: (() => {
    const M0 = LensArnSchema
    const M1 = Schema.Unknown.annotate({ description: 'Well-Architected Lens ARN.' })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  PillarId: PillarIdSchema,
  QuestionId: QuestionIdSchema,
  ChoiceId: ChoiceIdSchema,
}).annotate({ identifier: 'ListCheckSummariesInput' })

export type ListCheckSummariesInput = Schema.Schema.Type<typeof ListCheckSummariesInputSchema>

export const ListLensReviewImprovementsMaxResultsSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1),
  Schema.isLessThanOrEqualTo(100),
).annotate({ identifier: 'ListLensReviewImprovementsMaxResults' })

export type ListLensReviewImprovementsMaxResults = Schema.Schema.Type<
  typeof ListLensReviewImprovementsMaxResultsSchema
>

export const ListLensReviewImprovementsInputSchema = Schema.Struct({})
  .annotate({ description: 'Input to list lens review improvements.' })
  .annotate({ identifier: 'ListLensReviewImprovementsInput' })

export type ListLensReviewImprovementsInput = Schema.Schema.Type<
  typeof ListLensReviewImprovementsInputSchema
>

export const ListLensReviewsInputSchema = Schema.Struct({})
  .annotate({ description: 'Input to list lens reviews.' })
  .annotate({ identifier: 'ListLensReviewsInput' })

export type ListLensReviewsInput = Schema.Schema.Type<typeof ListLensReviewsInputSchema>

export const SharedWithPrefixSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 100, {
    expected: 'a string of at most 100 characters',
  }),
).annotate({ identifier: 'SharedWithPrefix' })

export type SharedWithPrefix = Schema.Schema.Type<typeof SharedWithPrefixSchema>

export const ListWorkloadSharesMaxResultsSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1),
  Schema.isLessThanOrEqualTo(50),
).annotate({ identifier: 'ListWorkloadSharesMaxResults' })

export type ListWorkloadSharesMaxResults = Schema.Schema.Type<
  typeof ListWorkloadSharesMaxResultsSchema
>

export const ListLensSharesInputSchema = Schema.Struct({}).annotate({
  identifier: 'ListLensSharesInput',
})

export type ListLensSharesInput = Schema.Schema.Type<typeof ListLensSharesInputSchema>

export const ListLensesInputSchema = Schema.Struct({})
  .annotate({ description: 'Input to list lenses.' })
  .annotate({ identifier: 'ListLensesInput' })

export type ListLensesInput = Schema.Schema.Type<typeof ListLensesInputSchema>

export const ListMilestonesInputSchema = Schema.Struct({
  NextToken: Schema.optionalKey(NextTokenSchema),
  MaxResults: Schema.optionalKey(MaxResultsSchema),
})
  .annotate({ description: 'Input to list all milestones for a workload.' })
  .annotate({ identifier: 'ListMilestonesInput' })

export type ListMilestonesInput = Schema.Schema.Type<typeof ListMilestonesInputSchema>

export const ListNotificationsMaxResultsSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1),
  Schema.isLessThanOrEqualTo(50),
).annotate({ identifier: 'ListNotificationsMaxResults' })

export type ListNotificationsMaxResults = Schema.Schema.Type<
  typeof ListNotificationsMaxResultsSchema
>

export const ListNotificationsInputSchema = Schema.Struct({
  WorkloadId: Schema.optionalKey(WorkloadIdSchema),
  NextToken: Schema.optionalKey(NextTokenSchema),
  MaxResults: Schema.optionalKey(
    (() => {
      const M0 = ListNotificationsMaxResultsSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The maximum number of results to return for this request.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({ identifier: 'ListNotificationsInput' })

export type ListNotificationsInput = Schema.Schema.Type<typeof ListNotificationsInputSchema>

export const WorkloadNamePrefixSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 100, {
    expected: 'a string of at most 100 characters',
  }),
)
  .annotate({
    description:
      'An optional string added to the beginning of each workload name returned in the results.',
  })
  .annotate({ identifier: 'WorkloadNamePrefix' })

export type WorkloadNamePrefix = Schema.Schema.Type<typeof WorkloadNamePrefixSchema>

export const ListShareInvitationsMaxResultsSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1),
  Schema.isLessThanOrEqualTo(50),
).annotate({ identifier: 'ListShareInvitationsMaxResults' })

export type ListShareInvitationsMaxResults = Schema.Schema.Type<
  typeof ListShareInvitationsMaxResultsSchema
>

export const ListShareInvitationsInputSchema = Schema.Struct({})
  .annotate({ description: 'Input for List Share Invitations' })
  .annotate({ identifier: 'ListShareInvitationsInput' })

export type ListShareInvitationsInput = Schema.Schema.Type<typeof ListShareInvitationsInputSchema>

export const ListTagsForResourceInputSchema = Schema.Struct({}).annotate({
  identifier: 'ListTagsForResourceInput',
})

export type ListTagsForResourceInput = Schema.Schema.Type<typeof ListTagsForResourceInputSchema>

export const ListWorkloadSharesInputSchema = Schema.Struct({})
  .annotate({ description: 'Input for List Workload Share' })
  .annotate({ identifier: 'ListWorkloadSharesInput' })

export type ListWorkloadSharesInput = Schema.Schema.Type<typeof ListWorkloadSharesInputSchema>

export const ListWorkloadsMaxResultsSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1),
  Schema.isLessThanOrEqualTo(50),
).annotate({ identifier: 'ListWorkloadsMaxResults' })

export type ListWorkloadsMaxResults = Schema.Schema.Type<typeof ListWorkloadsMaxResultsSchema>

export const ListWorkloadsInputSchema = Schema.Struct({
  WorkloadNamePrefix: Schema.optionalKey(WorkloadNamePrefixSchema),
  NextToken: Schema.optionalKey(NextTokenSchema),
  MaxResults: Schema.optionalKey(
    (() => {
      const M0 = ListWorkloadsMaxResultsSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The maximum number of results to return for this request.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})
  .annotate({ description: 'Input to list all workloads.' })
  .annotate({ identifier: 'ListWorkloadsInput' })

export type ListWorkloadsInput = Schema.Schema.Type<typeof ListWorkloadsInputSchema>

export const OrganizationSharingStatusSchema = Schema.Literals(['ENABLED', 'DISABLED']).annotate({
  identifier: 'OrganizationSharingStatus',
})

export type OrganizationSharingStatus = Schema.Schema.Type<typeof OrganizationSharingStatusSchema>

export const PillarNotesSchema = Schema.Record(Schema.String, NotesSchema)
  .annotate({ description: 'List of pillar notes of a lens review in a workload.' })
  .annotate({ identifier: 'PillarNotes' })

export type PillarNotes = Schema.Schema.Type<typeof PillarNotesSchema>

export const ShareInvitationActionSchema = Schema.Literals(['ACCEPT', 'REJECT'])
  .annotate({ description: 'Share invitation action taken by contributor.' })
  .annotate({ identifier: 'ShareInvitationAction' })

export type ShareInvitationAction = Schema.Schema.Type<typeof ShareInvitationActionSchema>

export const TagKeyListSchema = Schema.Array(TagKeySchema)
  .check(Schema.isMinLength(1), Schema.isMaxLength(50))
  .annotate({ identifier: 'TagKeyList' })

export type TagKeyList = Schema.Schema.Type<typeof TagKeyListSchema>

export const TagResourceInputSchema = Schema.Struct({
  Tags: (() => {
    const M0 = TagMapSchema
    const M1 = Schema.Unknown.annotate({ description: 'The tags for the resource.' })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
}).annotate({ identifier: 'TagResourceInput' })

export type TagResourceInput = Schema.Schema.Type<typeof TagResourceInputSchema>

export const UntagResourceInputSchema = Schema.Struct({}).annotate({
  identifier: 'UntagResourceInput',
})

export type UntagResourceInput = Schema.Schema.Type<typeof UntagResourceInputSchema>

export const UpdateAnswerInputSchema = Schema.Struct({
  SelectedChoices: Schema.optionalKey(SelectedChoicesSchema),
  ChoiceUpdates: Schema.optionalKey(
    (() => {
      const M0 = ChoiceUpdatesSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'A list of choices to update on a question in your workload. The String key corresponds to the choice ID to be updated.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  Notes: Schema.optionalKey(NotesSchema),
  IsApplicable: Schema.optionalKey(IsApplicableSchema),
  Reason: Schema.optionalKey(
    (() => {
      const M0 = AnswerReasonSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The reason why a question is not applicable to your workload.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})
  .annotate({ description: 'Input to update answer.' })
  .annotate({ identifier: 'UpdateAnswerInput' })

export type UpdateAnswerInput = Schema.Schema.Type<typeof UpdateAnswerInputSchema>

export const UpdateGlobalSettingsInputSchema = Schema.Struct({
  OrganizationSharingStatus: Schema.optionalKey(
    (() => {
      const M0 = OrganizationSharingStatusSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The status of organization sharing settings.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
}).annotate({ identifier: 'UpdateGlobalSettingsInput' })

export type UpdateGlobalSettingsInput = Schema.Schema.Type<typeof UpdateGlobalSettingsInputSchema>

export const UpdateLensReviewInputSchema = Schema.Struct({
  LensNotes: Schema.optionalKey(NotesSchema),
  PillarNotes: Schema.optionalKey(PillarNotesSchema),
})
  .annotate({ description: 'Input for update lens review.' })
  .annotate({ identifier: 'UpdateLensReviewInput' })

export type UpdateLensReviewInput = Schema.Schema.Type<typeof UpdateLensReviewInputSchema>

export const UpdateShareInvitationInputSchema = Schema.Struct({
  ShareInvitationAction: ShareInvitationActionSchema,
})
  .annotate({ description: 'Input for Update Share Invitation' })
  .annotate({ identifier: 'UpdateShareInvitationInput' })

export type UpdateShareInvitationInput = Schema.Schema.Type<typeof UpdateShareInvitationInputSchema>

export const UpdateWorkloadInputSchema = Schema.Struct({
  WorkloadName: Schema.optionalKey(WorkloadNameSchema),
  Description: Schema.optionalKey(WorkloadDescriptionSchema),
  Environment: Schema.optionalKey(WorkloadEnvironmentSchema),
  AccountIds: Schema.optionalKey(WorkloadAccountIdsSchema),
  AwsRegions: Schema.optionalKey(WorkloadAwsRegionsSchema),
  NonAwsRegions: Schema.optionalKey(WorkloadNonAwsRegionsSchema),
  PillarPriorities: Schema.optionalKey(WorkloadPillarPrioritiesSchema),
  ArchitecturalDesign: Schema.optionalKey(WorkloadArchitecturalDesignSchema),
  ReviewOwner: Schema.optionalKey(WorkloadReviewOwnerSchema),
  IsReviewOwnerUpdateAcknowledged: Schema.optionalKey(
    (() => {
      const M0 = IsReviewOwnerUpdateAcknowledgedSchema
      const M1 = Schema.Unknown.annotate({
        description:
          '<p>Flag indicating whether the workload owner has acknowledged that the <i>Review owner</i> field is required.</p> <p>If a <b>Review owner</b> is not added to the workload within 60 days of acknowledgement, access to the workload is restricted until an owner is added.</p>',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  IndustryType: Schema.optionalKey(WorkloadIndustryTypeSchema),
  Industry: Schema.optionalKey(WorkloadIndustrySchema),
  Notes: Schema.optionalKey(NotesSchema),
  ImprovementStatus: Schema.optionalKey(WorkloadImprovementStatusSchema),
  DiscoveryConfig: Schema.optionalKey(
    (() => {
      const M0 = WorkloadDiscoveryConfigSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Well-Architected discovery configuration settings to associate to the workload.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  Applications: Schema.optionalKey(
    (() => {
      const M0 = WorkloadApplicationsSchema
      const M1 = Schema.Unknown.annotate({
        description: 'List of AppRegistry application ARNs to associate to the workload.',
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})
  .annotate({ description: 'Input to update a workload.' })
  .annotate({ identifier: 'UpdateWorkloadInput' })

export type UpdateWorkloadInput = Schema.Schema.Type<typeof UpdateWorkloadInputSchema>

export const UpdateWorkloadShareInputSchema = Schema.Struct({
  PermissionType: PermissionTypeSchema,
})
  .annotate({ description: 'Input for Update Workload Share' })
  .annotate({ identifier: 'UpdateWorkloadShareInput' })

export type UpdateWorkloadShareInput = Schema.Schema.Type<typeof UpdateWorkloadShareInputSchema>

export const UpgradeLensReviewInputSchema = Schema.Struct({
  MilestoneName: MilestoneNameSchema,
  ClientRequestToken: Schema.optionalKey(ClientRequestTokenSchema),
}).annotate({ identifier: 'UpgradeLensReviewInput' })

export type UpgradeLensReviewInput = Schema.Schema.Type<typeof UpgradeLensReviewInputSchema>

export const XAmzContentSha256ParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const XAmzDateParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const XAmzAlgorithmParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const XAmzCredentialParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const XAmzSecurityTokenParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const XAmzSignatureParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const XAmzSignedHeadersParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
