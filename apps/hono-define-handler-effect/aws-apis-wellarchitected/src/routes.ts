import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const LensAliasSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 128, {
    expected: 'a string of at most 128 characters',
  }),
).annotate({
  description:
    '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
})

export type LensAlias = Schema.Schema.Type<typeof LensAliasSchema>

export const ValidationExceptionSchema = Schema.Unknown

export type ValidationException = Schema.Schema.Type<typeof ValidationExceptionSchema>

export const ResourceNotFoundExceptionSchema = Schema.Unknown

export type ResourceNotFoundException = Schema.Schema.Type<typeof ResourceNotFoundExceptionSchema>

export const ConflictExceptionSchema = Schema.Unknown

export type ConflictException = Schema.Schema.Type<typeof ConflictExceptionSchema>

export const InternalServerExceptionSchema = Schema.Unknown

export type InternalServerException = Schema.Schema.Type<typeof InternalServerExceptionSchema>

export const AccessDeniedExceptionSchema = Schema.Unknown

export type AccessDeniedException = Schema.Schema.Type<typeof AccessDeniedExceptionSchema>

export const ThrottlingExceptionSchema = Schema.Unknown

export type ThrottlingException = Schema.Schema.Type<typeof ThrottlingExceptionSchema>

export const ShareIdSchema = Schema.String.check(Schema.isPattern(/[0-9a-f]{32}/)).annotate({
  description: 'The ID associated with the workload share.',
})

export type ShareId = Schema.Schema.Type<typeof ShareIdSchema>

export const CreateLensShareOutputSchema = Schema.Struct({
  ShareId: Schema.optionalKey(ShareIdSchema),
})

export type CreateLensShareOutput = Schema.Schema.Type<typeof CreateLensShareOutputSchema>

export const ServiceQuotaExceededExceptionSchema = Schema.Unknown

export type ServiceQuotaExceededException = Schema.Schema.Type<
  typeof ServiceQuotaExceededExceptionSchema
>

export const LensArnSchema = Schema.String

export type LensArn = Schema.Schema.Type<typeof LensArnSchema>

export const LensVersionSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 32, {
    expected: 'a string of at most 32 characters',
  }),
)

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
})

export type CreateLensVersionOutput = Schema.Schema.Type<typeof CreateLensVersionOutputSchema>

export const WorkloadIdSchema = Schema.String.check(Schema.isPattern(/[0-9a-f]{32}/)).annotate({
  description:
    'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
})

export type WorkloadId = Schema.Schema.Type<typeof WorkloadIdSchema>

export const MilestoneNumberSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1),
  Schema.isLessThanOrEqualTo(100),
).annotate({
  description:
    '<p>The milestone number.</p> <p>A workload can have a maximum of 100 milestones.</p>',
})

export type MilestoneNumber = Schema.Schema.Type<typeof MilestoneNumberSchema>

export const CreateMilestoneOutputSchema = Schema.Struct({
  WorkloadId: Schema.optionalKey(WorkloadIdSchema),
  MilestoneNumber: Schema.optionalKey(MilestoneNumberSchema),
}).annotate({ description: 'Output of a create milestone call.' })

export type CreateMilestoneOutput = Schema.Schema.Type<typeof CreateMilestoneOutputSchema>

export const WorkloadArnSchema = Schema.String.annotate({
  description: 'The ARN for the workload.',
})

export type WorkloadArn = Schema.Schema.Type<typeof WorkloadArnSchema>

export const CreateWorkloadOutputSchema = Schema.Struct({
  WorkloadId: Schema.optionalKey(WorkloadIdSchema),
  WorkloadArn: Schema.optionalKey(WorkloadArnSchema),
}).annotate({ description: 'Output of a create workload call.' })

export type CreateWorkloadOutput = Schema.Schema.Type<typeof CreateWorkloadOutputSchema>

export const AwsAccountIdSchema = Schema.String.check(Schema.isPattern(/[0-9]{12}/)).annotate({
  description: 'An Amazon Web Services account ID.',
})

export type AwsAccountId = Schema.Schema.Type<typeof AwsAccountIdSchema>

export const AwsRegionSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 100, {
    expected: 'a string of at most 100 characters',
  }),
).annotate({
  description:
    'An Amazon Web Services Region, for example, <code>us-west-2</code> or <code>ap-northeast-1</code>.',
})

export type AwsRegion = Schema.Schema.Type<typeof AwsRegionSchema>

export const WorkloadNonAwsRegionSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 3, {
    expected: 'a string of at least 3 characters',
  }),
  Schema.makeFilter((input) => [...input].length <= 25, {
    expected: 'a string of at most 25 characters',
  }),
)

export type WorkloadNonAwsRegion = Schema.Schema.Type<typeof WorkloadNonAwsRegionSchema>

export const PillarIdSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 64, {
    expected: 'a string of at most 64 characters',
  }),
).annotate({
  description:
    '<p>The ID used to identify a pillar, for example, <code>security</code>.</p> <p>A pillar is identified by its <a>PillarReviewSummary$PillarId</a>.</p>',
})

export type PillarId = Schema.Schema.Type<typeof PillarIdSchema>

export const TagValueSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 0, {
    expected: 'a string of at least 0 characters',
  }),
  Schema.makeFilter((input) => [...input].length <= 256, {
    expected: 'a string of at most 256 characters',
  }),
)

export type TagValue = Schema.Schema.Type<typeof TagValueSchema>

export const TrustedAdvisorIntegrationStatusSchema = Schema.Literals(['ENABLED', 'DISABLED'])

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
)

export type ApplicationArn = Schema.Schema.Type<typeof ApplicationArnSchema>

export const CreateWorkloadShareOutputSchema = Schema.Struct({
  WorkloadId: Schema.optionalKey(WorkloadIdSchema),
  ShareId: Schema.optionalKey(ShareIdSchema),
}).annotate({ description: 'Input for Create Workload Share' })

export type CreateWorkloadShareOutput = Schema.Schema.Type<typeof CreateWorkloadShareOutputSchema>

export const LensJSONSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 2, {
    expected: 'a string of at least 2 characters',
  }),
  Schema.makeFilter((input) => [...input].length <= 500000, {
    expected: 'a string of at most 500000 characters',
  }),
)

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
})

export type ExportLensOutput = Schema.Schema.Type<typeof ExportLensOutputSchema>

export const QuestionIdSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 128, {
    expected: 'a string of at most 128 characters',
  }),
).annotate({ description: 'The ID of the question.' })

export type QuestionId = Schema.Schema.Type<typeof QuestionIdSchema>

export const QuestionTitleSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 512, {
    expected: 'a string of at most 512 characters',
  }),
).annotate({ description: 'The title of the question.' })

export type QuestionTitle = Schema.Schema.Type<typeof QuestionTitleSchema>

export const QuestionDescriptionSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 1024, {
    expected: 'a string of at most 1024 characters',
  }),
).annotate({ description: 'The description of the question.' })

export type QuestionDescription = Schema.Schema.Type<typeof QuestionDescriptionSchema>

export const ImprovementPlanUrlSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 2048, {
    expected: 'a string of at most 2048 characters',
  }),
).annotate({
  description:
    '<p>The improvement plan URL for a question in an Amazon Web Services official lenses.</p> <p>This value is only available if the question has been answered.</p> <p>This value does not apply to custom lenses.</p>',
})

export type ImprovementPlanUrl = Schema.Schema.Type<typeof ImprovementPlanUrlSchema>

export const HelpfulResourceUrlSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 2048, {
    expected: 'a string of at most 2048 characters',
  }),
).annotate({
  description:
    '<p>The helpful resource URL.</p> <p>For Amazon Web Services official lenses, this is the helpful resource URL for a question or choice.</p> <p>For custom lenses, this is the helpful resource URL for a question and is only provided if <code>HelpfulResourceDisplayText</code> was specified for the question.</p>',
})

export type HelpfulResourceUrl = Schema.Schema.Type<typeof HelpfulResourceUrlSchema>

export const DisplayTextSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 64, {
    expected: 'a string of at most 64 characters',
  }),
)

export type DisplayText = Schema.Schema.Type<typeof DisplayTextSchema>

export const ChoiceIdSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 64, {
    expected: 'a string of at most 64 characters',
  }),
).annotate({ description: 'The ID of a choice.' })

export type ChoiceId = Schema.Schema.Type<typeof ChoiceIdSchema>

export const ChoiceTitleSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 512, {
    expected: 'a string of at most 512 characters',
  }),
).annotate({ description: 'The title of a choice.' })

export type ChoiceTitle = Schema.Schema.Type<typeof ChoiceTitleSchema>

export const ChoiceDescriptionSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 1024, {
    expected: 'a string of at most 1024 characters',
  }),
).annotate({ description: 'The description of a choice.' })

export type ChoiceDescription = Schema.Schema.Type<typeof ChoiceDescriptionSchema>

export const ChoiceContentDisplayTextSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 1024, {
    expected: 'a string of at most 1024 characters',
  }),
)

export type ChoiceContentDisplayText = Schema.Schema.Type<typeof ChoiceContentDisplayTextSchema>

export const ChoiceContentUrlSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 1024, {
    expected: 'a string of at most 1024 characters',
  }),
)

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
}).annotate({ description: 'The choice content.' })

export type ChoiceContent = Schema.Schema.Type<typeof ChoiceContentSchema>

export const AdditionalResourceTypeSchema = Schema.Literals([
  'HELPFUL_RESOURCE',
  'IMPROVEMENT_PLAN',
])

export type AdditionalResourceType = Schema.Schema.Type<typeof AdditionalResourceTypeSchema>

export const UrlsSchema = Schema.Array(ChoiceContentSchema)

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
}).annotate({
  description:
    '<p>The choice level additional resources for a custom lens.</p> <p>This field does not apply to Amazon Web Services official lenses.</p>',
})

export type AdditionalResources = Schema.Schema.Type<typeof AdditionalResourcesSchema>

export const AdditionalResourcesListSchema = Schema.Array(AdditionalResourcesSchema)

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
}).annotate({ description: 'A choice available to answer question.' })

export type Choice = Schema.Schema.Type<typeof ChoiceSchema>

export const ChoicesSchema = Schema.Array(ChoiceSchema).annotate({
  description: 'List of choices available for a question.',
})

export type Choices = Schema.Schema.Type<typeof ChoicesSchema>

export const SelectedChoicesSchema = Schema.Array(ChoiceIdSchema).annotate({
  description:
    '<p>List of selected choice IDs in a question answer.</p> <p>The values entered replace the previously selected choices.</p>',
})

export type SelectedChoices = Schema.Schema.Type<typeof SelectedChoicesSchema>

export const ChoiceStatusSchema = Schema.Literals(['SELECTED', 'NOT_APPLICABLE', 'UNSELECTED'])

export type ChoiceStatus = Schema.Schema.Type<typeof ChoiceStatusSchema>

export const ChoiceReasonSchema = Schema.Literals([
  'OUT_OF_SCOPE',
  'BUSINESS_PRIORITIES',
  'ARCHITECTURE_CONSTRAINTS',
  'OTHER',
  'NONE',
])

export type ChoiceReason = Schema.Schema.Type<typeof ChoiceReasonSchema>

export const ChoiceNotesSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 250, {
    expected: 'a string of at most 250 characters',
  }),
)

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
}).annotate({ description: 'A choice that has been answered on a question in your workload.' })

export type ChoiceAnswer = Schema.Schema.Type<typeof ChoiceAnswerSchema>

export const ChoiceAnswersSchema = Schema.Array(ChoiceAnswerSchema)

export type ChoiceAnswers = Schema.Schema.Type<typeof ChoiceAnswersSchema>

export const IsApplicableSchema = Schema.Boolean.annotate({
  description: 'Defines whether this question is applicable to a lens review.',
})

export type IsApplicable = Schema.Schema.Type<typeof IsApplicableSchema>

export const RiskSchema = Schema.Literals([
  'UNANSWERED',
  'HIGH',
  'MEDIUM',
  'NONE',
  'NOT_APPLICABLE',
]).annotate({ description: 'The risk for a given workload, lens review, pillar, or question.' })

export type Risk = Schema.Schema.Type<typeof RiskSchema>

export const NotesSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 2084, {
    expected: 'a string of at most 2084 characters',
  }),
).annotate({ description: 'The notes associated with the workload.' })

export type Notes = Schema.Schema.Type<typeof NotesSchema>

export const AnswerReasonSchema = Schema.Literals([
  'OUT_OF_SCOPE',
  'BUSINESS_PRIORITIES',
  'ARCHITECTURE_CONSTRAINTS',
  'OTHER',
  'NONE',
])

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
}).annotate({ description: 'An answer of the question.' })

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
}).annotate({ description: 'Output of a get answer call.' })

export type GetAnswerOutput = Schema.Schema.Type<typeof GetAnswerOutputSchema>

export const MetricTypeSchema = Schema.Literal('WORKLOAD')

export type MetricType = Schema.Schema.Type<typeof MetricTypeSchema>

export const CountSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
).annotate({ description: 'A non-negative integer that denotes how many.' })

export type Count = Schema.Schema.Type<typeof CountSchema>

export const RiskCountsSchema = Schema.Record(Schema.String, CountSchema).annotate({
  description: 'A map from risk names to the count of how many questions have that rating.',
})

export type RiskCounts = Schema.Schema.Type<typeof RiskCountsSchema>

export const WorkloadNameSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 3, {
    expected: 'a string of at least 3 characters',
  }),
  Schema.makeFilter((input) => [...input].length <= 100, {
    expected: 'a string of at most 100 characters',
  }),
).annotate({
  description:
    '<p>The name of the workload.</p> <p>The name must be unique within an account within an Amazon Web Services Region. Spaces and capitalization are ignored when checking for uniqueness.</p>',
})

export type WorkloadName = Schema.Schema.Type<typeof WorkloadNameSchema>

export const TimestampSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({ description: 'The date and time recorded.' })

export type Timestamp = Schema.Schema.Type<typeof TimestampSchema>

export const BestPracticeSchema = Schema.Struct({
  ChoiceId: Schema.optionalKey(ChoiceIdSchema),
  ChoiceTitle: Schema.optionalKey(ChoiceTitleSchema),
}).annotate({
  description:
    'A best practice, or question choice, that has been identified as a risk in this question.',
})

export type BestPractice = Schema.Schema.Type<typeof BestPracticeSchema>

export const BestPracticesSchema = Schema.Array(BestPracticeSchema)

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
}).annotate({ description: 'A metric for a particular question in the pillar. ' })

export type QuestionMetric = Schema.Schema.Type<typeof QuestionMetricSchema>

export const QuestionMetricsSchema = Schema.Array(QuestionMetricSchema)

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
}).annotate({ description: 'A metric for a particular pillar in a lens.' })

export type PillarMetric = Schema.Schema.Type<typeof PillarMetricSchema>

export const PillarMetricsSchema = Schema.Array(PillarMetricSchema)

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
}).annotate({ description: 'A metric for a particular lens in a workload.' })

export type LensMetric = Schema.Schema.Type<typeof LensMetricSchema>

export const LensMetricsSchema = Schema.Array(LensMetricSchema)

export type LensMetrics = Schema.Schema.Type<typeof LensMetricsSchema>

export const LensesAppliedCountSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
)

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
}).annotate({ description: 'A metric that contributes to the consolidated report.' })

export type ConsolidatedReportMetric = Schema.Schema.Type<typeof ConsolidatedReportMetricSchema>

export const ConsolidatedReportMetricsSchema = Schema.Array(ConsolidatedReportMetricSchema)

export type ConsolidatedReportMetrics = Schema.Schema.Type<typeof ConsolidatedReportMetricsSchema>

export const NextTokenSchema = Schema.String.annotate({
  description: 'The token to use to retrieve the next set of results.',
})

export type NextToken = Schema.Schema.Type<typeof NextTokenSchema>

export const Base64StringSchema = Schema.String.annotate({
  description:
    '<p>The Base64-encoded string representation of a lens review report.</p> <p>This data can be used to create a PDF file.</p> <p>Only returned by <a>GetConsolidatedReport</a> when <code>PDF</code> format is requested.</p>',
})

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
})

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
).annotate({ description: 'The full name of the lens.' })

export type LensName = Schema.Schema.Type<typeof LensNameSchema>

export const LensDescriptionSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 1024, {
    expected: 'a string of at most 1024 characters',
  }),
).annotate({ description: 'The description of the lens.' })

export type LensDescription = Schema.Schema.Type<typeof LensDescriptionSchema>

export const LensOwnerSchema = Schema.String

export type LensOwner = Schema.Schema.Type<typeof LensOwnerSchema>

export const ShareInvitationIdSchema = Schema.String.check(Schema.isPattern(/[0-9a-f]{32}/))

export type ShareInvitationId = Schema.Schema.Type<typeof ShareInvitationIdSchema>

export const TagMapSchema = Schema.Record(Schema.String, TagValueSchema)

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
}).annotate({ description: 'A lens return object.' })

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
})

export type GetLensOutput = Schema.Schema.Type<typeof GetLensOutputSchema>

export const LensStatusSchema = Schema.Literals([
  'CURRENT',
  'NOT_CURRENT',
  'DEPRECATED',
  'DELETED',
  'UNSHARED',
])

export type LensStatus = Schema.Schema.Type<typeof LensStatusSchema>

export const PillarNameSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 128, {
    expected: 'a string of at most 128 characters',
  }),
).annotate({ description: 'The name of the pillar.' })

export type PillarName = Schema.Schema.Type<typeof PillarNameSchema>

export const PillarReviewSummarySchema = Schema.Struct({
  PillarId: Schema.optionalKey(PillarIdSchema),
  PillarName: Schema.optionalKey(PillarNameSchema),
  Notes: Schema.optionalKey(NotesSchema),
  RiskCounts: Schema.optionalKey(RiskCountsSchema),
}).annotate({ description: 'A pillar review summary of a lens review.' })

export type PillarReviewSummary = Schema.Schema.Type<typeof PillarReviewSummarySchema>

export const PillarReviewSummariesSchema = Schema.Array(PillarReviewSummarySchema).annotate({
  description: 'List of pillar review summaries of lens review in a workload.',
})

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
}).annotate({ description: 'A lens review of a question.' })

export type LensReview = Schema.Schema.Type<typeof LensReviewSchema>

export const GetLensReviewOutputSchema = Schema.Struct({
  WorkloadId: Schema.optionalKey(WorkloadIdSchema),
  MilestoneNumber: Schema.optionalKey(MilestoneNumberSchema),
  LensReview: Schema.optionalKey(LensReviewSchema),
}).annotate({ description: 'Output of a get lens review call.' })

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
}).annotate({ description: 'A report of a lens review.' })

export type LensReviewReport = Schema.Schema.Type<typeof LensReviewReportSchema>

export const GetLensReviewReportOutputSchema = Schema.Struct({
  WorkloadId: Schema.optionalKey(WorkloadIdSchema),
  MilestoneNumber: Schema.optionalKey(MilestoneNumberSchema),
  LensReviewReport: Schema.optionalKey(LensReviewReportSchema),
}).annotate({ description: 'Output of a get lens review report call.' })

export type GetLensReviewReportOutput = Schema.Schema.Type<typeof GetLensReviewReportOutputSchema>

export const DifferenceStatusSchema = Schema.Literals(['UPDATED', 'NEW', 'DELETED'])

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
}).annotate({ description: 'A question difference return object.' })

export type QuestionDifference = Schema.Schema.Type<typeof QuestionDifferenceSchema>

export const QuestionDifferencesSchema = Schema.Array(QuestionDifferenceSchema)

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
}).annotate({ description: 'A pillar difference return object.' })

export type PillarDifference = Schema.Schema.Type<typeof PillarDifferenceSchema>

export const PillarDifferencesSchema = Schema.Array(PillarDifferenceSchema)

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
}).annotate({ description: 'The differences between the base and latest versions of the lens.' })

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
})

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
).annotate({
  description:
    '<p>The name of the milestone in a workload.</p> <p>Milestone names must be unique within a workload.</p>',
})

export type MilestoneName = Schema.Schema.Type<typeof MilestoneNameSchema>

export const WorkloadDescriptionSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 3, {
    expected: 'a string of at least 3 characters',
  }),
  Schema.makeFilter((input) => [...input].length <= 250, {
    expected: 'a string of at most 250 characters',
  }),
).annotate({ description: 'The description for the workload.' })

export type WorkloadDescription = Schema.Schema.Type<typeof WorkloadDescriptionSchema>

export const WorkloadEnvironmentSchema = Schema.Literals(['PRODUCTION', 'PREPRODUCTION']).annotate({
  description: 'The environment for the workload.',
})

export type WorkloadEnvironment = Schema.Schema.Type<typeof WorkloadEnvironmentSchema>

export const WorkloadAccountIdsSchema = Schema.Array(AwsAccountIdSchema)
  .check(Schema.isMaxLength(100))
  .annotate({
    description: 'The list of Amazon Web Services account IDs associated with the workload.',
  })

export type WorkloadAccountIds = Schema.Schema.Type<typeof WorkloadAccountIdsSchema>

export const WorkloadAwsRegionsSchema = Schema.Array(AwsRegionSchema)
  .check(Schema.isMaxLength(50))
  .annotate({
    description:
      'The list of Amazon Web Services Regions associated with the workload, for example, <code>us-east-2</code>, or <code>ca-central-1</code>.',
  })

export type WorkloadAwsRegions = Schema.Schema.Type<typeof WorkloadAwsRegionsSchema>

export const WorkloadNonAwsRegionsSchema = Schema.Array(WorkloadNonAwsRegionSchema)
  .check(Schema.isMaxLength(5))
  .annotate({
    description: ' The list of non-Amazon Web Services Regions associated with the workload.',
  })

export type WorkloadNonAwsRegions = Schema.Schema.Type<typeof WorkloadNonAwsRegionsSchema>

export const WorkloadArchitecturalDesignSchema = Schema.String.check(
  Schema.isPattern(/^(|(https?|ftp):\/\/[^\s\/$.?#].[^\s]*)$/),
  Schema.makeFilter((input) => [...input].length <= 2048, {
    expected: 'a string of at most 2048 characters',
  }),
).annotate({ description: 'The URL of the architectural design for the workload.' })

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
).annotate({
  description:
    'The review owner of the workload. The name, email address, or identifier for the primary group or individual that owns the workload review process.',
})

export type WorkloadReviewOwner = Schema.Schema.Type<typeof WorkloadReviewOwnerSchema>

export const IsReviewOwnerUpdateAcknowledgedSchema = Schema.Boolean

export type IsReviewOwnerUpdateAcknowledged = Schema.Schema.Type<
  typeof IsReviewOwnerUpdateAcknowledgedSchema
>

export const WorkloadIndustryTypeSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 100, {
    expected: 'a string of at most 100 characters',
  }),
).annotate({
  description:
    '<p>The industry type for the workload.</p> <p>If specified, must be one of the following:</p> <ul> <li> <p> <code>Agriculture</code> </p> </li> <li> <p> <code>Automobile</code> </p> </li> <li> <p> <code>Defense</code> </p> </li> <li> <p> <code>Design and Engineering</code> </p> </li> <li> <p> <code>Digital Advertising</code> </p> </li> <li> <p> <code>Education</code> </p> </li> <li> <p> <code>Environmental Protection</code> </p> </li> <li> <p> <code>Financial Services</code> </p> </li> <li> <p> <code>Gaming</code> </p> </li> <li> <p> <code>General Public Services</code> </p> </li> <li> <p> <code>Healthcare</code> </p> </li> <li> <p> <code>Hospitality</code> </p> </li> <li> <p> <code>InfoTech</code> </p> </li> <li> <p> <code>Justice and Public Safety</code> </p> </li> <li> <p> <code>Life Sciences</code> </p> </li> <li> <p> <code>Manufacturing</code> </p> </li> <li> <p> <code>Media &amp; Entertainment</code> </p> </li> <li> <p> <code>Mining &amp; Resources</code> </p> </li> <li> <p> <code>Oil &amp; Gas</code> </p> </li> <li> <p> <code>Power &amp; Utilities</code> </p> </li> <li> <p> <code>Professional Services</code> </p> </li> <li> <p> <code>Real Estate &amp; Construction</code> </p> </li> <li> <p> <code>Retail &amp; Wholesale</code> </p> </li> <li> <p> <code>Social Protection</code> </p> </li> <li> <p> <code>Telecommunications</code> </p> </li> <li> <p> <code>Travel, Transportation &amp; Logistics</code> </p> </li> <li> <p> <code>Other</code> </p> </li> </ul>',
})

export type WorkloadIndustryType = Schema.Schema.Type<typeof WorkloadIndustryTypeSchema>

export const WorkloadIndustrySchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 100, {
    expected: 'a string of at most 100 characters',
  }),
).annotate({ description: 'The industry for the workload.' })

export type WorkloadIndustry = Schema.Schema.Type<typeof WorkloadIndustrySchema>

export const WorkloadImprovementStatusSchema = Schema.Literals([
  'NOT_APPLICABLE',
  'NOT_STARTED',
  'IN_PROGRESS',
  'COMPLETE',
  'RISK_ACKNOWLEDGED',
]).annotate({ description: 'The improvement status for a workload.' })

export type WorkloadImprovementStatus = Schema.Schema.Type<typeof WorkloadImprovementStatusSchema>

export const WorkloadPillarPrioritiesSchema = Schema.Array(PillarIdSchema).annotate({
  description:
    'The priorities of the pillars, which are used to order items in the improvement plan. Each pillar is represented by its <a>PillarReviewSummary$PillarId</a>.',
})

export type WorkloadPillarPriorities = Schema.Schema.Type<typeof WorkloadPillarPrioritiesSchema>

export const WorkloadLensesSchema = Schema.Array(LensAliasSchema).annotate({
  description:
    'The list of lenses associated with the workload. Each lens is identified by its <a>LensSummary$LensAlias</a>.',
})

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
}).annotate({ description: 'Discovery configuration associated to the workload.' })

export type WorkloadDiscoveryConfig = Schema.Schema.Type<typeof WorkloadDiscoveryConfigSchema>

export const WorkloadApplicationsSchema = Schema.Array(ApplicationArnSchema).check(
  Schema.isMaxLength(1),
)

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
}).annotate({ description: 'A workload return object.' })

export type Workload = Schema.Schema.Type<typeof WorkloadSchema>

export const MilestoneSchema = Schema.Struct({
  MilestoneNumber: Schema.optionalKey(MilestoneNumberSchema),
  MilestoneName: Schema.optionalKey(MilestoneNameSchema),
  RecordedAt: Schema.optionalKey(TimestampSchema),
  Workload: Schema.optionalKey(WorkloadSchema),
}).annotate({ description: 'A milestone return object.' })

export type Milestone = Schema.Schema.Type<typeof MilestoneSchema>

export const GetMilestoneOutputSchema = Schema.Struct({
  WorkloadId: Schema.optionalKey(WorkloadIdSchema),
  Milestone: Schema.optionalKey(MilestoneSchema),
}).annotate({ description: 'Output of a get milestone call.' })

export type GetMilestoneOutput = Schema.Schema.Type<typeof GetMilestoneOutputSchema>

export const GetWorkloadOutputSchema = Schema.Struct({
  Workload: Schema.optionalKey(WorkloadSchema),
}).annotate({ description: 'Output of a get workload call.' })

export type GetWorkloadOutput = Schema.Schema.Type<typeof GetWorkloadOutputSchema>

export const ImportLensStatusSchema = Schema.Literals(['IN_PROGRESS', 'COMPLETE', 'ERROR'])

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
})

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
}).annotate({
  description: 'A choice summary that has been answered on a question in your workload.',
})

export type ChoiceAnswerSummary = Schema.Schema.Type<typeof ChoiceAnswerSummarySchema>

export const ChoiceAnswerSummariesSchema = Schema.Array(ChoiceAnswerSummarySchema)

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
}).annotate({ description: 'An answer summary of a lens review in a workload.' })

export type AnswerSummary = Schema.Schema.Type<typeof AnswerSummarySchema>

export const AnswerSummariesSchema = Schema.Array(AnswerSummarySchema).annotate({
  description: 'List of answer summaries of lens review in a workload.',
})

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
}).annotate({ description: 'Output of a list answers call.' })

export type ListAnswersOutput = Schema.Schema.Type<typeof ListAnswersOutputSchema>

export const CheckIdSchema = Schema.String

export type CheckId = Schema.Schema.Type<typeof CheckIdSchema>

export const CheckNameSchema = Schema.String

export type CheckName = Schema.Schema.Type<typeof CheckNameSchema>

export const CheckDescriptionSchema = Schema.String

export type CheckDescription = Schema.Schema.Type<typeof CheckDescriptionSchema>

export const CheckProviderSchema = Schema.Literal('TRUSTED_ADVISOR')

export type CheckProvider = Schema.Schema.Type<typeof CheckProviderSchema>

export const CheckStatusSchema = Schema.Literals([
  'OKAY',
  'WARNING',
  'ERROR',
  'NOT_AVAILABLE',
  'FETCH_FAILED',
])

export type CheckStatus = Schema.Schema.Type<typeof CheckStatusSchema>

export const FlaggedResourcesSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1),
  Schema.isLessThanOrEqualTo(9999),
)

export type FlaggedResources = Schema.Schema.Type<typeof FlaggedResourcesSchema>

export const CheckFailureReasonSchema = Schema.Literals([
  'ASSUME_ROLE_ERROR',
  'ACCESS_DENIED',
  'UNKNOWN_ERROR',
  'PREMIUM_SUPPORT_REQUIRED',
])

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
}).annotate({
  description:
    'Account details for a Well-Architected best practice in relation to Trusted Advisor checks.',
})

export type CheckDetail = Schema.Schema.Type<typeof CheckDetailSchema>

export const CheckDetailsSchema = Schema.Array(CheckDetailSchema)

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
})

export type ListCheckDetailsOutput = Schema.Schema.Type<typeof ListCheckDetailsOutputSchema>

export const CheckStatusCountSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1),
  Schema.isLessThanOrEqualTo(101),
)

export type CheckStatusCount = Schema.Schema.Type<typeof CheckStatusCountSchema>

export const AccountSummarySchema = Schema.Record(Schema.String, CheckStatusCountSchema).annotate({
  description:
    'Account summary for a Well-Architected best practice in relation to Trusted Advisor checks.',
})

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
}).annotate({ description: 'Trusted Advisor check summary.' })

export type CheckSummary = Schema.Schema.Type<typeof CheckSummarySchema>

export const CheckSummariesSchema = Schema.Array(CheckSummarySchema)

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
})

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
}).annotate({ description: 'The choice level improvement plan.' })

export type ChoiceImprovementPlan = Schema.Schema.Type<typeof ChoiceImprovementPlanSchema>

export const ChoiceImprovementPlansSchema = Schema.Array(ChoiceImprovementPlanSchema)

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
}).annotate({ description: 'An improvement summary of a lens review in a workload.' })

export type ImprovementSummary = Schema.Schema.Type<typeof ImprovementSummarySchema>

export const ImprovementSummariesSchema = Schema.Array(ImprovementSummarySchema).annotate({
  description: 'List of improvement summaries of lens review in a workload.',
})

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
}).annotate({ description: 'Output of a list lens review improvements call.' })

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
}).annotate({ description: 'A lens review summary of a workload.' })

export type LensReviewSummary = Schema.Schema.Type<typeof LensReviewSummarySchema>

export const LensReviewSummariesSchema = Schema.Array(LensReviewSummarySchema).annotate({
  description: 'List of lens summaries of lens reviews of a workload.',
})

export type LensReviewSummaries = Schema.Schema.Type<typeof LensReviewSummariesSchema>

export const ListLensReviewsOutputSchema = Schema.Struct({
  WorkloadId: Schema.optionalKey(WorkloadIdSchema),
  MilestoneNumber: Schema.optionalKey(MilestoneNumberSchema),
  LensReviewSummaries: Schema.optionalKey(LensReviewSummariesSchema),
  NextToken: Schema.optionalKey(NextTokenSchema),
}).annotate({ description: 'Output of a list lens reviews call.' })

export type ListLensReviewsOutput = Schema.Schema.Type<typeof ListLensReviewsOutputSchema>

export const SharedWithSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 12, {
    expected: 'a string of at least 12 characters',
  }),
  Schema.makeFilter((input) => [...input].length <= 2048, {
    expected: 'a string of at most 2048 characters',
  }),
).annotate({
  description:
    'The Amazon Web Services account ID, IAM role, organization ID, or organizational unit (OU) ID with which the workload is shared.',
})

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
]).annotate({ description: 'The status of a workload share.' })

export type ShareStatus = Schema.Schema.Type<typeof ShareStatusSchema>

export const StatusMessageSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 512, {
    expected: 'a string of at most 512 characters',
  }),
)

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
}).annotate({ description: 'A lens share summary return object.' })

export type LensShareSummary = Schema.Schema.Type<typeof LensShareSummarySchema>

export const LensShareSummariesSchema = Schema.Array(LensShareSummarySchema)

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
})

export type ListLensSharesOutput = Schema.Schema.Type<typeof ListLensSharesOutputSchema>

export const LensTypeSchema = Schema.Literals(['AWS_OFFICIAL', 'CUSTOM_SHARED', 'CUSTOM_SELF'])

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
}).annotate({ description: 'A lens summary of a lens.' })

export type LensSummary = Schema.Schema.Type<typeof LensSummarySchema>

export const LensSummariesSchema = Schema.Array(LensSummarySchema).annotate({
  description: 'List of lens summaries of available lenses.',
})

export type LensSummaries = Schema.Schema.Type<typeof LensSummariesSchema>

export const ListLensesOutputSchema = Schema.Struct({
  LensSummaries: Schema.optionalKey(LensSummariesSchema),
  NextToken: Schema.optionalKey(NextTokenSchema),
}).annotate({ description: 'Output of a list lenses call.' })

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
}).annotate({ description: 'A workload summary return object.' })

export type WorkloadSummary = Schema.Schema.Type<typeof WorkloadSummarySchema>

export const MilestoneSummarySchema = Schema.Struct({
  MilestoneNumber: Schema.optionalKey(MilestoneNumberSchema),
  MilestoneName: Schema.optionalKey(MilestoneNameSchema),
  RecordedAt: Schema.optionalKey(TimestampSchema),
  WorkloadSummary: Schema.optionalKey(WorkloadSummarySchema),
}).annotate({ description: 'A milestone summary return object.' })

export type MilestoneSummary = Schema.Schema.Type<typeof MilestoneSummarySchema>

export const MilestoneSummariesSchema = Schema.Array(MilestoneSummarySchema).annotate({
  description: 'A list of milestone summaries.',
})

export type MilestoneSummaries = Schema.Schema.Type<typeof MilestoneSummariesSchema>

export const ListMilestonesOutputSchema = Schema.Struct({
  WorkloadId: Schema.optionalKey(WorkloadIdSchema),
  MilestoneSummaries: Schema.optionalKey(MilestoneSummariesSchema),
  NextToken: Schema.optionalKey(NextTokenSchema),
}).annotate({ description: 'Output of a list milestones call.' })

export type ListMilestonesOutput = Schema.Schema.Type<typeof ListMilestonesOutputSchema>

export const NotificationTypeSchema = Schema.Literals([
  'LENS_VERSION_UPGRADED',
  'LENS_VERSION_DEPRECATED',
])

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
}).annotate({ description: 'Lens upgrade summary return object.' })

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
}).annotate({ description: 'A notification summary return object.' })

export type NotificationSummary = Schema.Schema.Type<typeof NotificationSummarySchema>

export const NotificationSummariesSchema = Schema.Array(NotificationSummarySchema)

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
})

export type ListNotificationsOutput = Schema.Schema.Type<typeof ListNotificationsOutputSchema>

export const PermissionTypeSchema = Schema.Literals(['READONLY', 'CONTRIBUTOR']).annotate({
  description: 'Permission granted on a workload share.',
})

export type PermissionType = Schema.Schema.Type<typeof PermissionTypeSchema>

export const ShareResourceTypeSchema = Schema.Literals(['WORKLOAD', 'LENS'])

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
}).annotate({ description: 'A share invitation summary return object.' })

export type ShareInvitationSummary = Schema.Schema.Type<typeof ShareInvitationSummarySchema>

export const ShareInvitationSummariesSchema = Schema.Array(ShareInvitationSummarySchema)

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
}).annotate({ description: 'Input for List Share Invitations' })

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
})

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
}).annotate({ description: 'A workload share summary return object.' })

export type WorkloadShareSummary = Schema.Schema.Type<typeof WorkloadShareSummarySchema>

export const WorkloadShareSummariesSchema = Schema.Array(WorkloadShareSummarySchema).annotate({
  description: 'A list of workload share summaries.',
})

export type WorkloadShareSummaries = Schema.Schema.Type<typeof WorkloadShareSummariesSchema>

export const ListWorkloadSharesOutputSchema = Schema.Struct({
  WorkloadId: Schema.optionalKey(WorkloadIdSchema),
  WorkloadShareSummaries: Schema.optionalKey(WorkloadShareSummariesSchema),
  NextToken: Schema.optionalKey(NextTokenSchema),
}).annotate({ description: 'Input for List Workload Share' })

export type ListWorkloadSharesOutput = Schema.Schema.Type<typeof ListWorkloadSharesOutputSchema>

export const WorkloadSummariesSchema = Schema.Array(WorkloadSummarySchema).annotate({
  description: 'A list of workload summaries.',
})

export type WorkloadSummaries = Schema.Schema.Type<typeof WorkloadSummariesSchema>

export const ListWorkloadsOutputSchema = Schema.Struct({
  WorkloadSummaries: Schema.optionalKey(WorkloadSummariesSchema),
  NextToken: Schema.optionalKey(NextTokenSchema),
}).annotate({ description: 'Output of a list workloads call.' })

export type ListWorkloadsOutput = Schema.Schema.Type<typeof ListWorkloadsOutputSchema>

export const TagResourceOutputSchema = Schema.Struct({})

export type TagResourceOutput = Schema.Schema.Type<typeof TagResourceOutputSchema>

export const UntagResourceOutputSchema = Schema.Struct({})

export type UntagResourceOutput = Schema.Schema.Type<typeof UntagResourceOutputSchema>

export const TagKeySchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 128, {
    expected: 'a string of at most 128 characters',
  }),
)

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
}).annotate({ description: 'Output of a update answer call.' })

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
}).annotate({ description: 'A list of choices to be updated.' })

export type ChoiceUpdate = Schema.Schema.Type<typeof ChoiceUpdateSchema>

export const UpdateLensReviewOutputSchema = Schema.Struct({
  WorkloadId: Schema.optionalKey(WorkloadIdSchema),
  LensReview: Schema.optionalKey(LensReviewSchema),
}).annotate({ description: 'Output of a update lens review call.' })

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
}).annotate({ description: 'The share invitation.' })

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
})

export type UpdateShareInvitationOutput = Schema.Schema.Type<
  typeof UpdateShareInvitationOutputSchema
>

export const UpdateWorkloadOutputSchema = Schema.Struct({
  Workload: Schema.optionalKey(WorkloadSchema),
}).annotate({ description: 'Output of an update workload call.' })

export type UpdateWorkloadOutput = Schema.Schema.Type<typeof UpdateWorkloadOutputSchema>

export const WorkloadShareSchema = Schema.Struct({
  ShareId: Schema.optionalKey(ShareIdSchema),
  SharedBy: Schema.optionalKey(AwsAccountIdSchema),
  SharedWith: Schema.optionalKey(SharedWithSchema),
  PermissionType: Schema.optionalKey(PermissionTypeSchema),
  Status: Schema.optionalKey(ShareStatusSchema),
  WorkloadName: Schema.optionalKey(WorkloadNameSchema),
  WorkloadId: Schema.optionalKey(WorkloadIdSchema),
}).annotate({ description: 'A workload share return object.' })

export type WorkloadShare = Schema.Schema.Type<typeof WorkloadShareSchema>

export const UpdateWorkloadShareOutputSchema = Schema.Struct({
  WorkloadId: Schema.optionalKey(WorkloadIdSchema),
  WorkloadShare: Schema.optionalKey(WorkloadShareSchema),
}).annotate({ description: 'Input for Update Workload Share' })

export type UpdateWorkloadShareOutput = Schema.Schema.Type<typeof UpdateWorkloadShareOutputSchema>

export const LensAliasesSchema = Schema.Array(LensAliasSchema)
  .check(Schema.isMinLength(1))
  .annotate({
    description:
      '<p>List of lens aliases to associate or disassociate with a workload. Up to 10 lenses can be specified.</p> <p>Identify a lens using its <a>LensSummary$LensAlias</a>.</p>',
  })

export type LensAliases = Schema.Schema.Type<typeof LensAliasesSchema>

export const AssociateLensesInputSchema = Schema.Struct({
  LensAliases: LensAliasesSchema,
}).annotate({ description: 'Input to associate lens reviews.' })

export type AssociateLensesInput = Schema.Schema.Type<typeof AssociateLensesInputSchema>

export const ChoiceUpdatesSchema = Schema.Record(Schema.String, ChoiceUpdateSchema)

export type ChoiceUpdates = Schema.Schema.Type<typeof ChoiceUpdatesSchema>

export const ClientRequestTokenSchema = Schema.String.annotate({
  description:
    '<p>A unique case-sensitive string used to ensure that this request is idempotent (executes only once).</p> <p>You should not reuse the same token for other requests. If you retry a request with the same client request token and the same parameters after the original request has completed successfully, the result of the original request is returned.</p> <important> <p>This token is listed as required, however, if you do not specify it, the Amazon Web Services SDKs automatically generate one for you. If you are not using the Amazon Web Services SDK or the CLI, you must provide this token or the request will fail.</p> </important>',
})

export type ClientRequestToken = Schema.Schema.Type<typeof ClientRequestTokenSchema>

export const CreateLensShareInputSchema = Schema.Struct({
  SharedWith: SharedWithSchema,
  ClientRequestToken: ClientRequestTokenSchema,
})

export type CreateLensShareInput = Schema.Schema.Type<typeof CreateLensShareInputSchema>

export const IsMajorVersionSchema = Schema.Boolean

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
})

export type CreateLensVersionInput = Schema.Schema.Type<typeof CreateLensVersionInputSchema>

export const CreateMilestoneInputSchema = Schema.Struct({
  MilestoneName: MilestoneNameSchema,
  ClientRequestToken: ClientRequestTokenSchema,
}).annotate({ description: 'Input for milestone creation.' })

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
}).annotate({ description: 'Input for workload creation.' })

export type CreateWorkloadInput = Schema.Schema.Type<typeof CreateWorkloadInputSchema>

export const CreateWorkloadShareInputSchema = Schema.Struct({
  SharedWith: SharedWithSchema,
  PermissionType: PermissionTypeSchema,
  ClientRequestToken: ClientRequestTokenSchema,
}).annotate({ description: 'Input for Create Workload Share' })

export type CreateWorkloadShareInput = Schema.Schema.Type<typeof CreateWorkloadShareInputSchema>

export const LensStatusTypeSchema = Schema.Literals(['ALL', 'DRAFT', 'PUBLISHED'])

export type LensStatusType = Schema.Schema.Type<typeof LensStatusTypeSchema>

export const DeleteLensInputSchema = Schema.Struct({})

export type DeleteLensInput = Schema.Schema.Type<typeof DeleteLensInputSchema>

export const DeleteLensShareInputSchema = Schema.Struct({})

export type DeleteLensShareInput = Schema.Schema.Type<typeof DeleteLensShareInputSchema>

export const DeleteWorkloadInputSchema = Schema.Struct({}).annotate({
  description: 'Input for workload deletion.',
})

export type DeleteWorkloadInput = Schema.Schema.Type<typeof DeleteWorkloadInputSchema>

export const DeleteWorkloadShareInputSchema = Schema.Struct({}).annotate({
  description: 'Input for Delete Workload Share',
})

export type DeleteWorkloadShareInput = Schema.Schema.Type<typeof DeleteWorkloadShareInputSchema>

export const DisassociateLensesInputSchema = Schema.Struct({
  LensAliases: LensAliasesSchema,
}).annotate({ description: 'Input to disassociate lens reviews.' })

export type DisassociateLensesInput = Schema.Schema.Type<typeof DisassociateLensesInputSchema>

export const ExportLensInputSchema = Schema.Struct({})

export type ExportLensInput = Schema.Schema.Type<typeof ExportLensInputSchema>

export const GetAnswerInputSchema = Schema.Struct({}).annotate({
  description: 'Input to get answer.',
})

export type GetAnswerInput = Schema.Schema.Type<typeof GetAnswerInputSchema>

export const ReportFormatSchema = Schema.Literals(['PDF', 'JSON'])

export type ReportFormat = Schema.Schema.Type<typeof ReportFormatSchema>

export const IncludeSharedResourcesSchema = Schema.Boolean

export type IncludeSharedResources = Schema.Schema.Type<typeof IncludeSharedResourcesSchema>

export const GetConsolidatedReportMaxResultsSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1),
  Schema.isLessThanOrEqualTo(15),
)

export type GetConsolidatedReportMaxResults = Schema.Schema.Type<
  typeof GetConsolidatedReportMaxResultsSchema
>

export const GetConsolidatedReportInputSchema = Schema.Struct({})

export type GetConsolidatedReportInput = Schema.Schema.Type<typeof GetConsolidatedReportInputSchema>

export const GetLensInputSchema = Schema.Struct({})

export type GetLensInput = Schema.Schema.Type<typeof GetLensInputSchema>

export const GetLensReviewInputSchema = Schema.Struct({}).annotate({
  description: 'Input to get lens review.',
})

export type GetLensReviewInput = Schema.Schema.Type<typeof GetLensReviewInputSchema>

export const GetLensReviewReportInputSchema = Schema.Struct({}).annotate({
  description: 'Input to get lens review report.',
})

export type GetLensReviewReportInput = Schema.Schema.Type<typeof GetLensReviewReportInputSchema>

export const GetLensVersionDifferenceInputSchema = Schema.Struct({})

export type GetLensVersionDifferenceInput = Schema.Schema.Type<
  typeof GetLensVersionDifferenceInputSchema
>

export const GetMilestoneInputSchema = Schema.Struct({}).annotate({
  description: 'Input to get a milestone.',
})

export type GetMilestoneInput = Schema.Schema.Type<typeof GetMilestoneInputSchema>

export const GetWorkloadInputSchema = Schema.Struct({}).annotate({
  description: 'Input to get a workload.',
})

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
})

export type ImportLensInput = Schema.Schema.Type<typeof ImportLensInputSchema>

export const LensNamePrefixSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 100, {
    expected: 'a string of at most 100 characters',
  }),
)

export type LensNamePrefix = Schema.Schema.Type<typeof LensNamePrefixSchema>

export const ListAnswersMaxResultsSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1),
  Schema.isLessThanOrEqualTo(50),
)

export type ListAnswersMaxResults = Schema.Schema.Type<typeof ListAnswersMaxResultsSchema>

export const ListAnswersInputSchema = Schema.Struct({}).annotate({
  description: 'Input to list answers.',
})

export type ListAnswersInput = Schema.Schema.Type<typeof ListAnswersInputSchema>

export const MaxResultsSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1),
  Schema.isLessThanOrEqualTo(50),
).annotate({ description: 'The maximum number of results to return for this request.' })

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
})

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
})

export type ListCheckSummariesInput = Schema.Schema.Type<typeof ListCheckSummariesInputSchema>

export const ListLensReviewImprovementsMaxResultsSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1),
  Schema.isLessThanOrEqualTo(100),
)

export type ListLensReviewImprovementsMaxResults = Schema.Schema.Type<
  typeof ListLensReviewImprovementsMaxResultsSchema
>

export const ListLensReviewImprovementsInputSchema = Schema.Struct({}).annotate({
  description: 'Input to list lens review improvements.',
})

export type ListLensReviewImprovementsInput = Schema.Schema.Type<
  typeof ListLensReviewImprovementsInputSchema
>

export const ListLensReviewsInputSchema = Schema.Struct({}).annotate({
  description: 'Input to list lens reviews.',
})

export type ListLensReviewsInput = Schema.Schema.Type<typeof ListLensReviewsInputSchema>

export const SharedWithPrefixSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 100, {
    expected: 'a string of at most 100 characters',
  }),
)

export type SharedWithPrefix = Schema.Schema.Type<typeof SharedWithPrefixSchema>

export const ListWorkloadSharesMaxResultsSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1),
  Schema.isLessThanOrEqualTo(50),
)

export type ListWorkloadSharesMaxResults = Schema.Schema.Type<
  typeof ListWorkloadSharesMaxResultsSchema
>

export const ListLensSharesInputSchema = Schema.Struct({})

export type ListLensSharesInput = Schema.Schema.Type<typeof ListLensSharesInputSchema>

export const ListLensesInputSchema = Schema.Struct({}).annotate({
  description: 'Input to list lenses.',
})

export type ListLensesInput = Schema.Schema.Type<typeof ListLensesInputSchema>

export const ListMilestonesInputSchema = Schema.Struct({
  NextToken: Schema.optionalKey(NextTokenSchema),
  MaxResults: Schema.optionalKey(MaxResultsSchema),
}).annotate({ description: 'Input to list all milestones for a workload.' })

export type ListMilestonesInput = Schema.Schema.Type<typeof ListMilestonesInputSchema>

export const ListNotificationsMaxResultsSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1),
  Schema.isLessThanOrEqualTo(50),
)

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
})

export type ListNotificationsInput = Schema.Schema.Type<typeof ListNotificationsInputSchema>

export const WorkloadNamePrefixSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 100, {
    expected: 'a string of at most 100 characters',
  }),
).annotate({
  description:
    'An optional string added to the beginning of each workload name returned in the results.',
})

export type WorkloadNamePrefix = Schema.Schema.Type<typeof WorkloadNamePrefixSchema>

export const ListShareInvitationsMaxResultsSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1),
  Schema.isLessThanOrEqualTo(50),
)

export type ListShareInvitationsMaxResults = Schema.Schema.Type<
  typeof ListShareInvitationsMaxResultsSchema
>

export const ListShareInvitationsInputSchema = Schema.Struct({}).annotate({
  description: 'Input for List Share Invitations',
})

export type ListShareInvitationsInput = Schema.Schema.Type<typeof ListShareInvitationsInputSchema>

export const ListTagsForResourceInputSchema = Schema.Struct({})

export type ListTagsForResourceInput = Schema.Schema.Type<typeof ListTagsForResourceInputSchema>

export const ListWorkloadSharesInputSchema = Schema.Struct({}).annotate({
  description: 'Input for List Workload Share',
})

export type ListWorkloadSharesInput = Schema.Schema.Type<typeof ListWorkloadSharesInputSchema>

export const ListWorkloadsMaxResultsSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1),
  Schema.isLessThanOrEqualTo(50),
)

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
}).annotate({ description: 'Input to list all workloads.' })

export type ListWorkloadsInput = Schema.Schema.Type<typeof ListWorkloadsInputSchema>

export const OrganizationSharingStatusSchema = Schema.Literals(['ENABLED', 'DISABLED'])

export type OrganizationSharingStatus = Schema.Schema.Type<typeof OrganizationSharingStatusSchema>

export const PillarNotesSchema = Schema.Record(Schema.String, NotesSchema).annotate({
  description: 'List of pillar notes of a lens review in a workload.',
})

export type PillarNotes = Schema.Schema.Type<typeof PillarNotesSchema>

export const ShareInvitationActionSchema = Schema.Literals(['ACCEPT', 'REJECT']).annotate({
  description: 'Share invitation action taken by contributor.',
})

export type ShareInvitationAction = Schema.Schema.Type<typeof ShareInvitationActionSchema>

export const TagKeyListSchema = Schema.Array(TagKeySchema).check(
  Schema.isMinLength(1),
  Schema.isMaxLength(50),
)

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
})

export type TagResourceInput = Schema.Schema.Type<typeof TagResourceInputSchema>

export const UntagResourceInputSchema = Schema.Struct({})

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
}).annotate({ description: 'Input to update answer.' })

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
})

export type UpdateGlobalSettingsInput = Schema.Schema.Type<typeof UpdateGlobalSettingsInputSchema>

export const UpdateLensReviewInputSchema = Schema.Struct({
  LensNotes: Schema.optionalKey(NotesSchema),
  PillarNotes: Schema.optionalKey(PillarNotesSchema),
}).annotate({ description: 'Input for update lens review.' })

export type UpdateLensReviewInput = Schema.Schema.Type<typeof UpdateLensReviewInputSchema>

export const UpdateShareInvitationInputSchema = Schema.Struct({
  ShareInvitationAction: ShareInvitationActionSchema,
}).annotate({ description: 'Input for Update Share Invitation' })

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
}).annotate({ description: 'Input to update a workload.' })

export type UpdateWorkloadInput = Schema.Schema.Type<typeof UpdateWorkloadInputSchema>

export const UpdateWorkloadShareInputSchema = Schema.Struct({
  PermissionType: PermissionTypeSchema,
}).annotate({ description: 'Input for Update Workload Share' })

export type UpdateWorkloadShareInput = Schema.Schema.Type<typeof UpdateWorkloadShareInputSchema>

export const UpgradeLensReviewInputSchema = Schema.Struct({
  MilestoneName: MilestoneNameSchema,
  ClientRequestToken: Schema.optionalKey(ClientRequestTokenSchema),
})

export type UpgradeLensReviewInput = Schema.Schema.Type<typeof UpgradeLensReviewInputSchema>

export const XAmzContentSha256ParamsSchema = Schema.String
export const XAmzDateParamsSchema = Schema.String
export const XAmzAlgorithmParamsSchema = Schema.String
export const XAmzCredentialParamsSchema = Schema.String
export const XAmzSecurityTokenParamsSchema = Schema.String
export const XAmzSignatureParamsSchema = Schema.String
export const XAmzSignedHeadersParamsSchema = Schema.String

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const patchWorkloadsWorkloadIdAssociateLensesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      WorkloadId: Schema.String.check(Schema.isPattern(/[0-9a-f]{32}/)).annotate({
        description:
          'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      LensAliases: Schema.Array(LensAliasSchema)
        .check(Schema.isMinLength(1))
        .annotate({
          description:
            '<p>List of lens aliases to associate or disassociate with a workload. Up to 10 lenses can be specified.</p> <p>Identify a lens using its <a>LensSummary$LensAlias</a>.</p>',
        }),
    }),
  ),
})

export const postWorkloadsWorkloadIdMilestonesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      WorkloadId: Schema.String.check(Schema.isPattern(/[0-9a-f]{32}/)).annotate({
        description:
          'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      MilestoneName: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 3, {
          expected: 'a string of at least 3 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ).annotate({
        description:
          '<p>The name of the milestone in a workload.</p> <p>Milestone names must be unique within a workload.</p>',
      }),
      ClientRequestToken: Schema.String.annotate({
        description:
          '<p>A unique case-sensitive string used to ensure that this request is idempotent (executes only once).</p> <p>You should not reuse the same token for other requests. If you retry a request with the same client request token and the same parameters after the original request has completed successfully, the result of the original request is returned.</p> <important> <p>This token is listed as required, however, if you do not specify it, the Amazon Web Services SDKs automatically generate one for you. If you are not using the Amazon Web Services SDK or the CLI, you must provide this token or the request will fail.</p> </important>',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(CreateMilestoneOutputSchema),
})

export const postWorkloadsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      WorkloadName: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 3, {
          expected: 'a string of at least 3 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ).annotate({
        description:
          '<p>The name of the workload.</p> <p>The name must be unique within an account within an Amazon Web Services Region. Spaces and capitalization are ignored when checking for uniqueness.</p>',
      }),
      Description: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 3, {
          expected: 'a string of at least 3 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 250, {
          expected: 'a string of at most 250 characters',
        }),
      ).annotate({ description: 'The description for the workload.' }),
      Environment: Schema.Literals(['PRODUCTION', 'PREPRODUCTION']).annotate({
        description: 'The environment for the workload.',
      }),
      AccountIds: Schema.optionalKey(
        Schema.Array(AwsAccountIdSchema)
          .check(Schema.isMaxLength(100))
          .annotate({
            description:
              'The list of Amazon Web Services account IDs associated with the workload.',
          }),
      ),
      AwsRegions: Schema.optionalKey(
        Schema.Array(AwsRegionSchema)
          .check(Schema.isMaxLength(50))
          .annotate({
            description:
              'The list of Amazon Web Services Regions associated with the workload, for example, <code>us-east-2</code>, or <code>ca-central-1</code>.',
          }),
      ),
      NonAwsRegions: Schema.optionalKey(
        Schema.Array(WorkloadNonAwsRegionSchema)
          .check(Schema.isMaxLength(5))
          .annotate({
            description:
              ' The list of non-Amazon Web Services Regions associated with the workload.',
          }),
      ),
      PillarPriorities: Schema.optionalKey(
        Schema.Array(PillarIdSchema).annotate({
          description:
            'The priorities of the pillars, which are used to order items in the improvement plan. Each pillar is represented by its <a>PillarReviewSummary$PillarId</a>.',
        }),
      ),
      ArchitecturalDesign: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(|(https?|ftp):\/\/[^\s\/$.?#].[^\s]*)$/),
          Schema.makeFilter((input) => [...input].length <= 2048, {
            expected: 'a string of at most 2048 characters',
          }),
        ).annotate({ description: 'The URL of the architectural design for the workload.' }),
      ),
      ReviewOwner: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 3, {
            expected: 'a string of at least 3 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ).annotate({
          description:
            'The review owner of the workload. The name, email address, or identifier for the primary group or individual that owns the workload review process.',
        }),
      ),
      IndustryType: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 100, {
            expected: 'a string of at most 100 characters',
          }),
        ).annotate({
          description:
            '<p>The industry type for the workload.</p> <p>If specified, must be one of the following:</p> <ul> <li> <p> <code>Agriculture</code> </p> </li> <li> <p> <code>Automobile</code> </p> </li> <li> <p> <code>Defense</code> </p> </li> <li> <p> <code>Design and Engineering</code> </p> </li> <li> <p> <code>Digital Advertising</code> </p> </li> <li> <p> <code>Education</code> </p> </li> <li> <p> <code>Environmental Protection</code> </p> </li> <li> <p> <code>Financial Services</code> </p> </li> <li> <p> <code>Gaming</code> </p> </li> <li> <p> <code>General Public Services</code> </p> </li> <li> <p> <code>Healthcare</code> </p> </li> <li> <p> <code>Hospitality</code> </p> </li> <li> <p> <code>InfoTech</code> </p> </li> <li> <p> <code>Justice and Public Safety</code> </p> </li> <li> <p> <code>Life Sciences</code> </p> </li> <li> <p> <code>Manufacturing</code> </p> </li> <li> <p> <code>Media &amp; Entertainment</code> </p> </li> <li> <p> <code>Mining &amp; Resources</code> </p> </li> <li> <p> <code>Oil &amp; Gas</code> </p> </li> <li> <p> <code>Power &amp; Utilities</code> </p> </li> <li> <p> <code>Professional Services</code> </p> </li> <li> <p> <code>Real Estate &amp; Construction</code> </p> </li> <li> <p> <code>Retail &amp; Wholesale</code> </p> </li> <li> <p> <code>Social Protection</code> </p> </li> <li> <p> <code>Telecommunications</code> </p> </li> <li> <p> <code>Travel, Transportation &amp; Logistics</code> </p> </li> <li> <p> <code>Other</code> </p> </li> </ul>',
        }),
      ),
      Industry: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 100, {
            expected: 'a string of at most 100 characters',
          }),
        ).annotate({ description: 'The industry for the workload.' }),
      ),
      Lenses: Schema.Array(LensAliasSchema).annotate({
        description:
          'The list of lenses associated with the workload. Each lens is identified by its <a>LensSummary$LensAlias</a>.',
      }),
      Notes: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 2084, {
            expected: 'a string of at most 2084 characters',
          }),
        ).annotate({ description: 'The notes associated with the workload.' }),
      ),
      ClientRequestToken: Schema.String.annotate({
        description:
          '<p>A unique case-sensitive string used to ensure that this request is idempotent (executes only once).</p> <p>You should not reuse the same token for other requests. If you retry a request with the same client request token and the same parameters after the original request has completed successfully, the result of the original request is returned.</p> <important> <p>This token is listed as required, however, if you do not specify it, the Amazon Web Services SDKs automatically generate one for you. If you are not using the Amazon Web Services SDK or the CLI, you must provide this token or the request will fail.</p> </important>',
      }),
      Tags: Schema.optionalKey(
        Schema.Record(Schema.String, TagValueSchema).annotate({
          description: 'The tags to be associated with the workload.',
        }),
      ),
      DiscoveryConfig: Schema.optionalKey(
        Schema.Struct({
          TrustedAdvisorIntegrationStatus: Schema.optionalKey(
            (() => {
              const M0 = TrustedAdvisorIntegrationStatusSchema
              const M1 = Schema.Unknown.annotate({
                description:
                  'Discovery integration status in respect to Trusted Advisor for the workload.',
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
                          (value) =>
                            typeof value === 'object' && value !== null && !Array.isArray(value),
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
        }).annotate({ description: 'Discovery configuration associated to the workload.' }),
      ),
      Applications: Schema.optionalKey(
        Schema.Array(ApplicationArnSchema)
          .check(Schema.isMaxLength(1))
          .annotate({
            description: 'List of AppRegistry application ARNs associated to the workload.',
          }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CreateWorkloadOutputSchema),
})

export const getWorkloadsWorkloadIdSharesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      WorkloadId: Schema.String.check(Schema.isPattern(/[0-9a-f]{32}/)).annotate({
        description:
          'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
      }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      SharedWithPrefix: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 100, {
            expected: 'a string of at most 100 characters',
          }),
        ),
      ),
      NextToken: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The token to use to retrieve the next set of results.',
        }),
      ),
      MaxResults: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(50)),
      ),
      Status: Schema.optionalKey(
        Schema.Literals([
          'ACCEPTED',
          'REJECTED',
          'PENDING',
          'REVOKED',
          'EXPIRED',
          'ASSOCIATING',
          'ASSOCIATED',
          'FAILED',
        ]).annotate({ description: 'The status of a workload share.' }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListWorkloadSharesOutputSchema),
})

export const postWorkloadsWorkloadIdSharesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      WorkloadId: Schema.String.check(Schema.isPattern(/[0-9a-f]{32}/)).annotate({
        description:
          'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      SharedWith: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 12, {
          expected: 'a string of at least 12 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 2048, {
          expected: 'a string of at most 2048 characters',
        }),
      ).annotate({
        description:
          'The Amazon Web Services account ID, IAM role, organization ID, or organizational unit (OU) ID with which the workload is shared.',
      }),
      PermissionType: Schema.Literals(['READONLY', 'CONTRIBUTOR']).annotate({
        description: 'Permission granted on a workload share.',
      }),
      ClientRequestToken: Schema.String.annotate({
        description:
          '<p>A unique case-sensitive string used to ensure that this request is idempotent (executes only once).</p> <p>You should not reuse the same token for other requests. If you retry a request with the same client request token and the same parameters after the original request has completed successfully, the result of the original request is returned.</p> <important> <p>This token is listed as required, however, if you do not specify it, the Amazon Web Services SDKs automatically generate one for you. If you are not using the Amazon Web Services SDK or the CLI, you must provide this token or the request will fail.</p> </important>',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(CreateWorkloadShareOutputSchema),
})

export const deleteWorkloadsWorkloadIdClientRequestTokenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      WorkloadId: Schema.String.check(Schema.isPattern(/[0-9a-f]{32}/)).annotate({
        description:
          'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
      }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ClientRequestToken: Schema.String.annotate({
        description:
          '<p>A unique case-sensitive string used to ensure that this request is idempotent (executes only once).</p> <p>You should not reuse the same token for other requests. If you retry a request with the same client request token and the same parameters after the original request has completed successfully, the result of the original request is returned.</p> <important> <p>This token is listed as required, however, if you do not specify it, the Amazon Web Services SDKs automatically generate one for you. If you are not using the Amazon Web Services SDK or the CLI, you must provide this token or the request will fail.</p> </important>',
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const deleteWorkloadsWorkloadIdSharesShareIdClientRequestTokenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ShareId: Schema.String.check(Schema.isPattern(/[0-9a-f]{32}/)).annotate({
        description: 'The ID associated with the workload share.',
      }),
      WorkloadId: Schema.String.check(Schema.isPattern(/[0-9a-f]{32}/)).annotate({
        description:
          'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
      }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ClientRequestToken: Schema.String.annotate({
        description:
          '<p>A unique case-sensitive string used to ensure that this request is idempotent (executes only once).</p> <p>You should not reuse the same token for other requests. If you retry a request with the same client request token and the same parameters after the original request has completed successfully, the result of the original request is returned.</p> <important> <p>This token is listed as required, however, if you do not specify it, the Amazon Web Services SDKs automatically generate one for you. If you are not using the Amazon Web Services SDK or the CLI, you must provide this token or the request will fail.</p> </important>',
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const patchWorkloadsWorkloadIdDisassociateLensesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      WorkloadId: Schema.String.check(Schema.isPattern(/[0-9a-f]{32}/)).annotate({
        description:
          'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      LensAliases: Schema.Array(LensAliasSchema)
        .check(Schema.isMinLength(1))
        .annotate({
          description:
            '<p>List of lens aliases to associate or disassociate with a workload. Up to 10 lenses can be specified.</p> <p>Identify a lens using its <a>LensSummary$LensAlias</a>.</p>',
        }),
    }),
  ),
})

export const getWorkloadsWorkloadIdLensReviewsLensAliasAnswersQuestionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      WorkloadId: Schema.String.check(Schema.isPattern(/[0-9a-f]{32}/)).annotate({
        description:
          'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
      }),
      LensAlias: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ).annotate({
        description:
          '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
      }),
      QuestionId: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ).annotate({ description: 'The ID of the question.' }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      MilestoneNumber: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
          .annotate({
            description:
              '<p>The milestone number.</p> <p>A workload can have a maximum of 100 milestones.</p>',
          }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetAnswerOutputSchema),
})

export const patchWorkloadsWorkloadIdLensReviewsLensAliasAnswersQuestionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      WorkloadId: Schema.String.check(Schema.isPattern(/[0-9a-f]{32}/)).annotate({
        description:
          'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
      }),
      LensAlias: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ).annotate({
        description:
          '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
      }),
      QuestionId: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ).annotate({ description: 'The ID of the question.' }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      SelectedChoices: Schema.optionalKey(
        Schema.Array(ChoiceIdSchema).annotate({
          description:
            '<p>List of selected choice IDs in a question answer.</p> <p>The values entered replace the previously selected choices.</p>',
        }),
      ),
      ChoiceUpdates: Schema.optionalKey(
        Schema.Record(Schema.String, ChoiceUpdateSchema).annotate({
          description:
            'A list of choices to update on a question in your workload. The String key corresponds to the choice ID to be updated.',
        }),
      ),
      Notes: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 2084, {
            expected: 'a string of at most 2084 characters',
          }),
        ).annotate({ description: 'The notes associated with the workload.' }),
      ),
      IsApplicable: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Defines whether this question is applicable to a lens review.',
        }),
      ),
      Reason: Schema.optionalKey(
        Schema.Literals([
          'OUT_OF_SCOPE',
          'BUSINESS_PRIORITIES',
          'ARCHITECTURE_CONSTRAINTS',
          'OTHER',
          'NONE',
        ]).annotate({
          description: 'The reason why a question is not applicable to your workload.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(UpdateAnswerOutputSchema),
})

export const getWorkloadsWorkloadIdLensReviewsLensAliasHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      WorkloadId: Schema.String.check(Schema.isPattern(/[0-9a-f]{32}/)).annotate({
        description:
          'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
      }),
      LensAlias: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ).annotate({
        description:
          '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
      }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      MilestoneNumber: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
          .annotate({
            description:
              '<p>The milestone number.</p> <p>A workload can have a maximum of 100 milestones.</p>',
          }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetLensReviewOutputSchema),
})

export const patchWorkloadsWorkloadIdLensReviewsLensAliasHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      WorkloadId: Schema.String.check(Schema.isPattern(/[0-9a-f]{32}/)).annotate({
        description:
          'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
      }),
      LensAlias: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ).annotate({
        description:
          '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      LensNotes: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 2084, {
            expected: 'a string of at most 2084 characters',
          }),
        ).annotate({ description: 'The notes associated with the workload.' }),
      ),
      PillarNotes: Schema.optionalKey(
        Schema.Record(Schema.String, NotesSchema).annotate({
          description: 'List of pillar notes of a lens review in a workload.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(UpdateLensReviewOutputSchema),
})

export const getWorkloadsWorkloadIdLensReviewsLensAliasReportHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      WorkloadId: Schema.String.check(Schema.isPattern(/[0-9a-f]{32}/)).annotate({
        description:
          'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
      }),
      LensAlias: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ).annotate({
        description:
          '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
      }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      MilestoneNumber: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
          .annotate({
            description:
              '<p>The milestone number.</p> <p>A workload can have a maximum of 100 milestones.</p>',
          }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetLensReviewReportOutputSchema),
})

export const getWorkloadsWorkloadIdMilestonesMilestoneNumberHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      WorkloadId: Schema.String.check(Schema.isPattern(/[0-9a-f]{32}/)).annotate({
        description:
          'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
      }),
      MilestoneNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .annotate({
          description:
            '<p>The milestone number.</p> <p>A workload can have a maximum of 100 milestones.</p>',
        }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetMilestoneOutputSchema),
})

export const getWorkloadsWorkloadIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      WorkloadId: Schema.String.check(Schema.isPattern(/[0-9a-f]{32}/)).annotate({
        description:
          'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetWorkloadOutputSchema),
})

export const patchWorkloadsWorkloadIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      WorkloadId: Schema.String.check(Schema.isPattern(/[0-9a-f]{32}/)).annotate({
        description:
          'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      WorkloadName: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 3, {
            expected: 'a string of at least 3 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 100, {
            expected: 'a string of at most 100 characters',
          }),
        ).annotate({
          description:
            '<p>The name of the workload.</p> <p>The name must be unique within an account within an Amazon Web Services Region. Spaces and capitalization are ignored when checking for uniqueness.</p>',
        }),
      ),
      Description: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 3, {
            expected: 'a string of at least 3 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 250, {
            expected: 'a string of at most 250 characters',
          }),
        ).annotate({ description: 'The description for the workload.' }),
      ),
      Environment: Schema.optionalKey(
        Schema.Literals(['PRODUCTION', 'PREPRODUCTION']).annotate({
          description: 'The environment for the workload.',
        }),
      ),
      AccountIds: Schema.optionalKey(
        Schema.Array(AwsAccountIdSchema)
          .check(Schema.isMaxLength(100))
          .annotate({
            description:
              'The list of Amazon Web Services account IDs associated with the workload.',
          }),
      ),
      AwsRegions: Schema.optionalKey(
        Schema.Array(AwsRegionSchema)
          .check(Schema.isMaxLength(50))
          .annotate({
            description:
              'The list of Amazon Web Services Regions associated with the workload, for example, <code>us-east-2</code>, or <code>ca-central-1</code>.',
          }),
      ),
      NonAwsRegions: Schema.optionalKey(
        Schema.Array(WorkloadNonAwsRegionSchema)
          .check(Schema.isMaxLength(5))
          .annotate({
            description:
              ' The list of non-Amazon Web Services Regions associated with the workload.',
          }),
      ),
      PillarPriorities: Schema.optionalKey(
        Schema.Array(PillarIdSchema).annotate({
          description:
            'The priorities of the pillars, which are used to order items in the improvement plan. Each pillar is represented by its <a>PillarReviewSummary$PillarId</a>.',
        }),
      ),
      ArchitecturalDesign: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(|(https?|ftp):\/\/[^\s\/$.?#].[^\s]*)$/),
          Schema.makeFilter((input) => [...input].length <= 2048, {
            expected: 'a string of at most 2048 characters',
          }),
        ).annotate({ description: 'The URL of the architectural design for the workload.' }),
      ),
      ReviewOwner: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 3, {
            expected: 'a string of at least 3 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ).annotate({
          description:
            'The review owner of the workload. The name, email address, or identifier for the primary group or individual that owns the workload review process.',
        }),
      ),
      IsReviewOwnerUpdateAcknowledged: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            '<p>Flag indicating whether the workload owner has acknowledged that the <i>Review owner</i> field is required.</p> <p>If a <b>Review owner</b> is not added to the workload within 60 days of acknowledgement, access to the workload is restricted until an owner is added.</p>',
        }),
      ),
      IndustryType: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 100, {
            expected: 'a string of at most 100 characters',
          }),
        ).annotate({
          description:
            '<p>The industry type for the workload.</p> <p>If specified, must be one of the following:</p> <ul> <li> <p> <code>Agriculture</code> </p> </li> <li> <p> <code>Automobile</code> </p> </li> <li> <p> <code>Defense</code> </p> </li> <li> <p> <code>Design and Engineering</code> </p> </li> <li> <p> <code>Digital Advertising</code> </p> </li> <li> <p> <code>Education</code> </p> </li> <li> <p> <code>Environmental Protection</code> </p> </li> <li> <p> <code>Financial Services</code> </p> </li> <li> <p> <code>Gaming</code> </p> </li> <li> <p> <code>General Public Services</code> </p> </li> <li> <p> <code>Healthcare</code> </p> </li> <li> <p> <code>Hospitality</code> </p> </li> <li> <p> <code>InfoTech</code> </p> </li> <li> <p> <code>Justice and Public Safety</code> </p> </li> <li> <p> <code>Life Sciences</code> </p> </li> <li> <p> <code>Manufacturing</code> </p> </li> <li> <p> <code>Media &amp; Entertainment</code> </p> </li> <li> <p> <code>Mining &amp; Resources</code> </p> </li> <li> <p> <code>Oil &amp; Gas</code> </p> </li> <li> <p> <code>Power &amp; Utilities</code> </p> </li> <li> <p> <code>Professional Services</code> </p> </li> <li> <p> <code>Real Estate &amp; Construction</code> </p> </li> <li> <p> <code>Retail &amp; Wholesale</code> </p> </li> <li> <p> <code>Social Protection</code> </p> </li> <li> <p> <code>Telecommunications</code> </p> </li> <li> <p> <code>Travel, Transportation &amp; Logistics</code> </p> </li> <li> <p> <code>Other</code> </p> </li> </ul>',
        }),
      ),
      Industry: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 100, {
            expected: 'a string of at most 100 characters',
          }),
        ).annotate({ description: 'The industry for the workload.' }),
      ),
      Notes: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 2084, {
            expected: 'a string of at most 2084 characters',
          }),
        ).annotate({ description: 'The notes associated with the workload.' }),
      ),
      ImprovementStatus: Schema.optionalKey(
        Schema.Literals([
          'NOT_APPLICABLE',
          'NOT_STARTED',
          'IN_PROGRESS',
          'COMPLETE',
          'RISK_ACKNOWLEDGED',
        ]).annotate({ description: 'The improvement status for a workload.' }),
      ),
      DiscoveryConfig: Schema.optionalKey(
        Schema.Struct({
          TrustedAdvisorIntegrationStatus: Schema.optionalKey(
            (() => {
              const M0 = TrustedAdvisorIntegrationStatusSchema
              const M1 = Schema.Unknown.annotate({
                description:
                  'Discovery integration status in respect to Trusted Advisor for the workload.',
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
                          (value) =>
                            typeof value === 'object' && value !== null && !Array.isArray(value),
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
        }).annotate({ description: 'Discovery configuration associated to the workload.' }),
      ),
      Applications: Schema.optionalKey(
        Schema.Array(ApplicationArnSchema)
          .check(Schema.isMaxLength(1))
          .annotate({
            description: 'List of AppRegistry application ARNs to associate to the workload.',
          }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(UpdateWorkloadOutputSchema),
})

export const getWorkloadsWorkloadIdLensReviewsLensAliasAnswersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      WorkloadId: Schema.String.check(Schema.isPattern(/[0-9a-f]{32}/)).annotate({
        description:
          'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
      }),
      LensAlias: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ).annotate({
        description:
          '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
      }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      PillarId: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 64, {
            expected: 'a string of at most 64 characters',
          }),
        ).annotate({
          description:
            '<p>The ID used to identify a pillar, for example, <code>security</code>.</p> <p>A pillar is identified by its <a>PillarReviewSummary$PillarId</a>.</p>',
        }),
      ),
      MilestoneNumber: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
          .annotate({
            description:
              '<p>The milestone number.</p> <p>A workload can have a maximum of 100 milestones.</p>',
          }),
      ),
      NextToken: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The token to use to retrieve the next set of results.',
        }),
      ),
      MaxResults: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(50)),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListAnswersOutputSchema),
})

export const postWorkloadsWorkloadIdChecksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      WorkloadId: Schema.String.check(Schema.isPattern(/[0-9a-f]{32}/)).annotate({
        description:
          'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
      }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      MaxResults: Schema.optionalKey(Schema.String),
      NextToken: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      NextToken: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The token to use to retrieve the next set of results.',
        }),
      ),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(50),
        ).annotate({ description: 'The maximum number of results to return for this request.' }),
      ),
      LensArn: Schema.String.annotate({ description: 'Well-Architected Lens ARN.' }),
      PillarId: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ).annotate({
        description:
          '<p>The ID used to identify a pillar, for example, <code>security</code>.</p> <p>A pillar is identified by its <a>PillarReviewSummary$PillarId</a>.</p>',
      }),
      QuestionId: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ).annotate({ description: 'The ID of the question.' }),
      ChoiceId: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ).annotate({ description: 'The ID of a choice.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListCheckDetailsOutputSchema),
})

export const postWorkloadsWorkloadIdCheckSummariesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      WorkloadId: Schema.String.check(Schema.isPattern(/[0-9a-f]{32}/)).annotate({
        description:
          'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
      }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      MaxResults: Schema.optionalKey(Schema.String),
      NextToken: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      NextToken: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The token to use to retrieve the next set of results.',
        }),
      ),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(50),
        ).annotate({ description: 'The maximum number of results to return for this request.' }),
      ),
      LensArn: Schema.String.annotate({ description: 'Well-Architected Lens ARN.' }),
      PillarId: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ).annotate({
        description:
          '<p>The ID used to identify a pillar, for example, <code>security</code>.</p> <p>A pillar is identified by its <a>PillarReviewSummary$PillarId</a>.</p>',
      }),
      QuestionId: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ).annotate({ description: 'The ID of the question.' }),
      ChoiceId: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ).annotate({ description: 'The ID of a choice.' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListCheckSummariesOutputSchema),
})

export const getWorkloadsWorkloadIdLensReviewsLensAliasImprovementsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      WorkloadId: Schema.String.check(Schema.isPattern(/[0-9a-f]{32}/)).annotate({
        description:
          'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
      }),
      LensAlias: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ).annotate({
        description:
          '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
      }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      PillarId: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 64, {
            expected: 'a string of at most 64 characters',
          }),
        ).annotate({
          description:
            '<p>The ID used to identify a pillar, for example, <code>security</code>.</p> <p>A pillar is identified by its <a>PillarReviewSummary$PillarId</a>.</p>',
        }),
      ),
      MilestoneNumber: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
          .annotate({
            description:
              '<p>The milestone number.</p> <p>A workload can have a maximum of 100 milestones.</p>',
          }),
      ),
      NextToken: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The token to use to retrieve the next set of results.',
        }),
      ),
      MaxResults: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100)),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListLensReviewImprovementsOutputSchema),
})

export const getWorkloadsWorkloadIdLensReviewsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      WorkloadId: Schema.String.check(Schema.isPattern(/[0-9a-f]{32}/)).annotate({
        description:
          'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
      }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      MilestoneNumber: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
          .annotate({
            description:
              '<p>The milestone number.</p> <p>A workload can have a maximum of 100 milestones.</p>',
          }),
      ),
      NextToken: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The token to use to retrieve the next set of results.',
        }),
      ),
      MaxResults: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(50))
          .annotate({ description: 'The maximum number of results to return for this request.' }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListLensReviewsOutputSchema),
})

export const postWorkloadsWorkloadIdMilestonesSummariesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      WorkloadId: Schema.String.check(Schema.isPattern(/[0-9a-f]{32}/)).annotate({
        description:
          'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
      }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      MaxResults: Schema.optionalKey(Schema.String),
      NextToken: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      NextToken: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The token to use to retrieve the next set of results.',
        }),
      ),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(50),
        ).annotate({ description: 'The maximum number of results to return for this request.' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListMilestonesOutputSchema),
})

export const patchWorkloadsWorkloadIdSharesShareIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ShareId: Schema.String.check(Schema.isPattern(/[0-9a-f]{32}/)).annotate({
        description: 'The ID associated with the workload share.',
      }),
      WorkloadId: Schema.String.check(Schema.isPattern(/[0-9a-f]{32}/)).annotate({
        description:
          'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      PermissionType: Schema.Literals(['READONLY', 'CONTRIBUTOR']).annotate({
        description: 'Permission granted on a workload share.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(UpdateWorkloadShareOutputSchema),
})

export const putWorkloadsWorkloadIdLensReviewsLensAliasUpgradeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      WorkloadId: Schema.String.check(Schema.isPattern(/[0-9a-f]{32}/)).annotate({
        description:
          'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
      }),
      LensAlias: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ).annotate({
        description:
          '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      MilestoneName: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 3, {
          expected: 'a string of at least 3 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ).annotate({
        description:
          '<p>The name of the milestone in a workload.</p> <p>Milestone names must be unique within a workload.</p>',
      }),
      ClientRequestToken: Schema.optionalKey(
        Schema.String.annotate({
          description:
            '<p>A unique case-sensitive string used to ensure that this request is idempotent (executes only once).</p> <p>You should not reuse the same token for other requests. If you retry a request with the same client request token and the same parameters after the original request has completed successfully, the result of the original request is returned.</p> <important> <p>This token is listed as required, however, if you do not specify it, the Amazon Web Services SDKs automatically generate one for you. If you are not using the Amazon Web Services SDK or the CLI, you must provide this token or the request will fail.</p> </important>',
        }),
      ),
    }),
  ),
})

export const getLensesLensAliasSharesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      LensAlias: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ).annotate({
        description:
          '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
      }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      SharedWithPrefix: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 100, {
            expected: 'a string of at most 100 characters',
          }),
        ),
      ),
      NextToken: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The token to use to retrieve the next set of results.',
        }),
      ),
      MaxResults: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(50)),
      ),
      Status: Schema.optionalKey(
        Schema.Literals([
          'ACCEPTED',
          'REJECTED',
          'PENDING',
          'REVOKED',
          'EXPIRED',
          'ASSOCIATING',
          'ASSOCIATED',
          'FAILED',
        ]).annotate({ description: 'The status of a workload share.' }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListLensSharesOutputSchema),
})

export const postLensesLensAliasSharesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      LensAlias: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ).annotate({
        description:
          '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      SharedWith: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 12, {
          expected: 'a string of at least 12 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 2048, {
          expected: 'a string of at most 2048 characters',
        }),
      ).annotate({
        description:
          'The Amazon Web Services account ID, IAM role, organization ID, or organizational unit (OU) ID with which the workload is shared.',
      }),
      ClientRequestToken: Schema.String.annotate({
        description:
          '<p>A unique case-sensitive string used to ensure that this request is idempotent (executes only once).</p> <p>You should not reuse the same token for other requests. If you retry a request with the same client request token and the same parameters after the original request has completed successfully, the result of the original request is returned.</p> <important> <p>This token is listed as required, however, if you do not specify it, the Amazon Web Services SDKs automatically generate one for you. If you are not using the Amazon Web Services SDK or the CLI, you must provide this token or the request will fail.</p> </important>',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(CreateLensShareOutputSchema),
})

export const postLensesLensAliasVersionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      LensAlias: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ).annotate({
        description:
          '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      LensVersion: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 32, {
          expected: 'a string of at most 32 characters',
        }),
      ).annotate({ description: 'The version of the lens being created.' }),
      IsMajorVersion: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Set to true if this new major lens version.' }),
      ),
      ClientRequestToken: Schema.String.annotate({
        description:
          '<p>A unique case-sensitive string used to ensure that this request is idempotent (executes only once).</p> <p>You should not reuse the same token for other requests. If you retry a request with the same client request token and the same parameters after the original request has completed successfully, the result of the original request is returned.</p> <important> <p>This token is listed as required, however, if you do not specify it, the Amazon Web Services SDKs automatically generate one for you. If you are not using the Amazon Web Services SDK or the CLI, you must provide this token or the request will fail.</p> </important>',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(CreateLensVersionOutputSchema),
})

export const deleteLensesLensAliasClientRequestTokenLensStatusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      LensAlias: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ).annotate({
        description:
          '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
      }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ClientRequestToken: Schema.String.annotate({
        description:
          '<p>A unique case-sensitive string used to ensure that this request is idempotent (executes only once).</p> <p>You should not reuse the same token for other requests. If you retry a request with the same client request token and the same parameters after the original request has completed successfully, the result of the original request is returned.</p> <important> <p>This token is listed as required, however, if you do not specify it, the Amazon Web Services SDKs automatically generate one for you. If you are not using the Amazon Web Services SDK or the CLI, you must provide this token or the request will fail.</p> </important>',
      }),
      LensStatus: Schema.Literals(['ALL', 'DRAFT', 'PUBLISHED']),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const deleteLensesLensAliasSharesShareIdClientRequestTokenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ShareId: Schema.String.check(Schema.isPattern(/[0-9a-f]{32}/)).annotate({
        description: 'The ID associated with the workload share.',
      }),
      LensAlias: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ).annotate({
        description:
          '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
      }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ClientRequestToken: Schema.String.annotate({
        description:
          '<p>A unique case-sensitive string used to ensure that this request is idempotent (executes only once).</p> <p>You should not reuse the same token for other requests. If you retry a request with the same client request token and the same parameters after the original request has completed successfully, the result of the original request is returned.</p> <important> <p>This token is listed as required, however, if you do not specify it, the Amazon Web Services SDKs automatically generate one for you. If you are not using the Amazon Web Services SDK or the CLI, you must provide this token or the request will fail.</p> </important>',
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getLensesLensAliasExportHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      LensAlias: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ).annotate({
        description:
          '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
      }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      LensVersion: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 32, {
            expected: 'a string of at most 32 characters',
          }),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ExportLensOutputSchema),
})

export const getLensesLensAliasHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      LensAlias: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ).annotate({
        description:
          '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
      }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      LensVersion: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 32, {
            expected: 'a string of at most 32 characters',
          }),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetLensOutputSchema),
})

export const getLensesLensAliasVersionDifferenceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      LensAlias: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ).annotate({
        description:
          '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
      }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      BaseLensVersion: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 32, {
            expected: 'a string of at most 32 characters',
          }),
        ),
      ),
      TargetLensVersion: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 32, {
            expected: 'a string of at most 32 characters',
          }),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetLensVersionDifferenceOutputSchema),
})

export const getLensesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      NextToken: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The token to use to retrieve the next set of results.',
        }),
      ),
      MaxResults: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(50))
          .annotate({ description: 'The maximum number of results to return for this request.' }),
      ),
      LensType: Schema.optionalKey(
        Schema.Literals(['AWS_OFFICIAL', 'CUSTOM_SHARED', 'CUSTOM_SELF']),
      ),
      LensStatus: Schema.optionalKey(Schema.Literals(['ALL', 'DRAFT', 'PUBLISHED'])),
      LensName: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 128, {
            expected: 'a string of at most 128 characters',
          }),
        ).annotate({ description: 'The full name of the lens.' }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListLensesOutputSchema),
})

export const getConsolidatedReportFormatHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      Format: Schema.Literals(['PDF', 'JSON']),
      IncludeSharedResources: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      NextToken: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The token to use to retrieve the next set of results.',
        }),
      ),
      MaxResults: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(15)),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetConsolidatedReportOutputSchema),
})

export const putImportLensHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      LensAlias: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 128, {
            expected: 'a string of at most 128 characters',
          }),
        ).annotate({
          description:
            '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
        }),
      ),
      JSONString: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 2, {
          expected: 'a string of at least 2 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 500000, {
          expected: 'a string of at most 500000 characters',
        }),
      ).annotate({ description: 'The JSON representation of a lens.' }),
      ClientRequestToken: Schema.String.annotate({
        description:
          '<p>A unique case-sensitive string used to ensure that this request is idempotent (executes only once).</p> <p>You should not reuse the same token for other requests. If you retry a request with the same client request token and the same parameters after the original request has completed successfully, the result of the original request is returned.</p> <important> <p>This token is listed as required, however, if you do not specify it, the Amazon Web Services SDKs automatically generate one for you. If you are not using the Amazon Web Services SDK or the CLI, you must provide this token or the request will fail.</p> </important>',
      }),
      Tags: Schema.optionalKey(
        Schema.Record(Schema.String, TagValueSchema).annotate({
          description: 'Tags to associate to a lens.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ImportLensOutputSchema),
})

export const postNotificationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      MaxResults: Schema.optionalKey(Schema.String),
      NextToken: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      WorkloadId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/[0-9a-f]{32}/)).annotate({
          description:
            'The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.',
        }),
      ),
      NextToken: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The token to use to retrieve the next set of results.',
        }),
      ),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(50),
        ).annotate({ description: 'The maximum number of results to return for this request.' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListNotificationsOutputSchema),
})

export const getShareInvitationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      WorkloadNamePrefix: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 100, {
            expected: 'a string of at most 100 characters',
          }),
        ).annotate({
          description:
            'An optional string added to the beginning of each workload name returned in the results.',
        }),
      ),
      LensNamePrefix: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 100, {
            expected: 'a string of at most 100 characters',
          }),
        ),
      ),
      ShareResourceType: Schema.optionalKey(Schema.Literals(['WORKLOAD', 'LENS'])),
      NextToken: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The token to use to retrieve the next set of results.',
        }),
      ),
      MaxResults: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(50)),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListShareInvitationsOutputSchema),
})

export const patchShareInvitationsShareInvitationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ ShareInvitationId: Schema.String.check(Schema.isPattern(/[0-9a-f]{32}/)) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      ShareInvitationAction: Schema.Literals(['ACCEPT', 'REJECT']).annotate({
        description: 'Share invitation action taken by contributor.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(UpdateShareInvitationOutputSchema),
})

export const getTagsWorkloadArnHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      WorkloadArn: Schema.String.annotate({ description: 'The ARN for the workload.' }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListTagsForResourceOutputSchema),
})

export const postTagsWorkloadArnHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      WorkloadArn: Schema.String.annotate({ description: 'The ARN for the workload.' }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      Tags: Schema.Record(Schema.String, TagValueSchema).annotate({
        description: 'The tags for the resource.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(TagResourceOutputSchema),
})

export const deleteTagsWorkloadArnTagKeysHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      WorkloadArn: Schema.String.annotate({ description: 'The ARN for the workload.' }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      tagKeys: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(TagKeySchema).check(Schema.isMinLength(1), Schema.isMaxLength(50)),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(UntagResourceOutputSchema),
})

export const postWorkloadsSummariesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      MaxResults: Schema.optionalKey(Schema.String),
      NextToken: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      WorkloadNamePrefix: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 100, {
            expected: 'a string of at most 100 characters',
          }),
        ).annotate({
          description:
            'An optional string added to the beginning of each workload name returned in the results.',
        }),
      ),
      NextToken: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The token to use to retrieve the next set of results.',
        }),
      ),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(50),
        ).annotate({ description: 'The maximum number of results to return for this request.' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListWorkloadsOutputSchema),
})

export const patchGlobalSettingsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      OrganizationSharingStatus: Schema.optionalKey(
        Schema.Literals(['ENABLED', 'DISABLED']).annotate({
          description: 'The status of organization sharing settings.',
        }),
      ),
    }),
  ),
})
