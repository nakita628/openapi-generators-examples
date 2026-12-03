import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const CategoryNameSchema = Type.String({
  ref: 'CategoryName',
  pattern: '^[0-9a-zA-Z._-]+',
  minLength: 1,
  maxLength: 200,
})

export type CategoryName = Static<typeof CategoryNameSchema>

export const TimestampMillisecondsSchema = Type.Integer({
  ref: 'TimestampMilliseconds',
  minimum: 0,
  maximum: 14400000,
})

export type TimestampMilliseconds = Static<typeof TimestampMillisecondsSchema>

export const AbsoluteTimeRangeSchema = Type.Object(
  {
    StartTime: Type.Optional(
      Type.Intersect([
        TimestampMillisecondsSchema,
        Type.Any({
          description:
            'The time, in milliseconds, when Amazon Transcribe starts searching for the specified criteria in your audio. If you include <code>StartTime</code> in your request, you must also include <code>EndTime</code>.',
        }),
      ]),
    ),
    EndTime: Type.Optional(
      Type.Intersect([
        TimestampMillisecondsSchema,
        Type.Any({
          description:
            'The time, in milliseconds, when Amazon Transcribe stops searching for the specified criteria in your audio. If you include <code>EndTime</code> in your request, you must also include <code>StartTime</code>.',
        }),
      ]),
    ),
    First: Type.Optional(
      Type.Intersect([
        TimestampMillisecondsSchema,
        Type.Any({
          description:
            'The time, in milliseconds, from the start of your media file until the specified value. Amazon Transcribe searches for your specified criteria in this time segment.',
        }),
      ]),
    ),
    Last: Type.Optional(
      Type.Intersect([
        TimestampMillisecondsSchema,
        Type.Any({
          description:
            'The time, in milliseconds, from the specified value until the end of your media file. Amazon Transcribe searches for your specified criteria in this time segment.',
        }),
      ]),
    ),
  },
  {
    ref: 'AbsoluteTimeRange',
    description:
      '<p>A time range, in milliseconds, between two points in your media file.</p> <p>You can use <code>StartTime</code> and <code>EndTime</code> to search a custom segment. For example, setting <code>StartTime</code> to 10000 and <code>EndTime</code> to 50000 only searches for your specified criteria in the audio contained between the 10,000 millisecond mark and the 50,000 millisecond mark of your media file. You must use <code>StartTime</code> and <code>EndTime</code> as a set; that is, if you include one, you must include both.</p> <p>You can use also <code>First</code> to search from the start of the audio until the time that you specify, or <code>Last</code> to search from the time that you specify until the end of the audio. For example, setting <code>First</code> to 50000 only searches for your specified criteria in the audio contained between the start of the media file to the 50,000 millisecond mark. You can use <code>First</code> and <code>Last</code> independently of each other.</p> <p>If you prefer to use percentage instead of milliseconds, see .</p>',
  },
)

export type AbsoluteTimeRange = Static<typeof AbsoluteTimeRangeSchema>

export const PercentageSchema = Type.Integer({ ref: 'Percentage', minimum: 0, maximum: 100 })

export type Percentage = Static<typeof PercentageSchema>

export const RelativeTimeRangeSchema = Type.Object(
  {
    StartPercentage: Type.Optional(
      Type.Intersect([
        PercentageSchema,
        Type.Any({
          description:
            'The time, in percentage, when Amazon Transcribe starts searching for the specified criteria in your media file. If you include <code>StartPercentage</code> in your request, you must also include <code>EndPercentage</code>.',
        }),
      ]),
    ),
    EndPercentage: Type.Optional(
      Type.Intersect([
        PercentageSchema,
        Type.Any({
          description:
            'The time, in percentage, when Amazon Transcribe stops searching for the specified criteria in your media file. If you include <code>EndPercentage</code> in your request, you must also include <code>StartPercentage</code>.',
        }),
      ]),
    ),
    First: Type.Optional(
      Type.Intersect([
        PercentageSchema,
        Type.Any({
          description:
            'The time, in percentage, from the start of your media file until the specified value. Amazon Transcribe searches for your specified criteria in this time segment.',
        }),
      ]),
    ),
    Last: Type.Optional(
      Type.Intersect([
        PercentageSchema,
        Type.Any({
          description:
            'The time, in percentage, from the specified value until the end of your media file. Amazon Transcribe searches for your specified criteria in this time segment.',
        }),
      ]),
    ),
  },
  {
    ref: 'RelativeTimeRange',
    description:
      '<p>A time range, in percentage, between two points in your media file.</p> <p>You can use <code>StartPercentage</code> and <code>EndPercentage</code> to search a custom segment. For example, setting <code>StartPercentage</code> to 10 and <code>EndPercentage</code> to 50 only searches for your specified criteria in the audio contained between the 10 percent mark and the 50 percent mark of your media file.</p> <p>You can use also <code>First</code> to search from the start of the media file until the time that you specify. Or use <code>Last</code> to search from the time that you specify until the end of the media file. For example, setting <code>First</code> to 10 only searches for your specified criteria in the audio contained in the first 10 percent of the media file.</p> <p>If you prefer to use milliseconds instead of percentage, see .</p>',
  },
)

export type RelativeTimeRange = Static<typeof RelativeTimeRangeSchema>

export const BooleanSchema = Type.Boolean({ ref: 'Boolean' })

export type Boolean = Static<typeof BooleanSchema>

export const NonTalkTimeFilterSchema = Type.Object(
  {
    Threshold: Type.Optional(
      Type.Intersect([
        TimestampMillisecondsSchema,
        Type.Any({
          description:
            'Specify the duration, in milliseconds, of the period of silence that you want to flag. For example, you can flag a silent period that lasts 30,000 milliseconds.',
        }),
      ]),
    ),
    AbsoluteTimeRange: Type.Optional(
      Type.Intersect([
        AbsoluteTimeRangeSchema,
        Type.Any({
          description:
            'Makes it possible to specify a time range (in milliseconds) in your audio, during which you want to search for a period of silence. See for more detail.',
        }),
      ]),
    ),
    RelativeTimeRange: Type.Optional(
      Type.Intersect([
        RelativeTimeRangeSchema,
        Type.Any({
          description:
            'Makes it possible to specify a time range (in percentage) in your media file, during which you want to search for a period of silence. See for more detail.',
        }),
      ]),
    ),
    Negate: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Set to <code>TRUE</code> to flag periods of speech. Set to <code>FALSE</code> to flag periods of silence',
        }),
      ]),
    ),
  },
  {
    ref: 'NonTalkTimeFilter',
    description:
      '<p>Flag the presence or absence of periods of silence in your Call Analytics transcription output.</p> <p>Rules using <code>NonTalkTimeFilter</code> are designed to match:</p> <ul> <li> <p>The presence of silence at specified periods throughout the call</p> </li> <li> <p>The presence of speech at specified periods throughout the call</p> </li> </ul> <p>See <a href="https://docs.aws.amazon.com/transcribe/latest/dg/tca-categories-batch.html#tca-rules-batch">Rule criteria for post-call categories</a> for usage examples.</p>',
  },
)

export type NonTalkTimeFilter = Static<typeof NonTalkTimeFilterSchema>

export const ParticipantRoleSchema = Type.Union([Type.Literal('AGENT'), Type.Literal('CUSTOMER')], {
  ref: 'ParticipantRole',
})

export type ParticipantRole = Static<typeof ParticipantRoleSchema>

export const InterruptionFilterSchema = Type.Object(
  {
    Threshold: Type.Optional(
      Type.Intersect([
        TimestampMillisecondsSchema,
        Type.Any({
          description:
            'Specify the duration of the interruptions in milliseconds. For example, you can flag speech that contains more than 10,000 milliseconds of interruptions.',
        }),
      ]),
    ),
    ParticipantRole: Type.Optional(
      Type.Intersect([
        ParticipantRoleSchema,
        Type.Any({
          description:
            'Specify the interrupter that you want to flag. Omitting this parameter is equivalent to specifying both participants.',
        }),
      ]),
    ),
    AbsoluteTimeRange: Type.Optional(
      Type.Intersect([
        AbsoluteTimeRangeSchema,
        Type.Any({
          description:
            'Makes it possible to specify a time range (in milliseconds) in your audio, during which you want to search for an interruption. See for more detail.',
        }),
      ]),
    ),
    RelativeTimeRange: Type.Optional(
      Type.Intersect([
        RelativeTimeRangeSchema,
        Type.Any({
          description:
            'Makes it possible to specify a time range (in percentage) in your media file, during which you want to search for an interruption. See for more detail.',
        }),
      ]),
    ),
    Negate: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Set to <code>TRUE</code> to flag speech that does not contain interruptions. Set to <code>FALSE</code> to flag speech that contains interruptions.',
        }),
      ]),
    ),
  },
  {
    ref: 'InterruptionFilter',
    description:
      '<p>Flag the presence or absence of interruptions in your Call Analytics transcription output.</p> <p>Rules using <code>InterruptionFilter</code> are designed to match:</p> <ul> <li> <p>Instances where an agent interrupts a customer</p> </li> <li> <p>Instances where a customer interrupts an agent</p> </li> <li> <p>Either participant interrupting the other</p> </li> <li> <p>A lack of interruptions</p> </li> </ul> <p>See <a href="https://docs.aws.amazon.com/transcribe/latest/dg/tca-categories-batch.html#tca-rules-batch">Rule criteria for post-call categories</a> for usage examples.</p>',
  },
)

export type InterruptionFilter = Static<typeof InterruptionFilterSchema>

export const TranscriptFilterTypeSchema = Type.Literal('EXACT', { ref: 'TranscriptFilterType' })

export type TranscriptFilterType = Static<typeof TranscriptFilterTypeSchema>

export const NonEmptyStringSchema = Type.String({
  ref: 'NonEmptyString',
  pattern: '.*\\S.*',
  minLength: 1,
  maxLength: 2000,
})

export type NonEmptyString = Static<typeof NonEmptyStringSchema>

export const StringTargetListSchema = Type.Array(NonEmptyStringSchema, {
  ref: 'StringTargetList',
  minItems: 1,
})

export type StringTargetList = Static<typeof StringTargetListSchema>

export const TranscriptFilterSchema = Type.Object(
  {
    TranscriptFilterType: Type.Intersect([
      TranscriptFilterTypeSchema,
      Type.Any({
        description:
          '<p>Flag the presence or absence of an exact match to the phrases that you specify. For example, if you specify the phrase "speak to a manager" as your <code>Targets</code> value, only that exact phrase is flagged.</p> <p>Note that semantic matching is not supported. For example, if your customer says "speak to <i>the</i> manager", instead of "speak to <i>a</i> manager", your content is not flagged.</p>',
      }),
    ]),
    AbsoluteTimeRange: Type.Optional(
      Type.Intersect([
        AbsoluteTimeRangeSchema,
        Type.Any({
          description:
            'Makes it possible to specify a time range (in milliseconds) in your audio, during which you want to search for the specified key words or phrases. See for more detail.',
        }),
      ]),
    ),
    RelativeTimeRange: Type.Optional(
      Type.Intersect([
        RelativeTimeRangeSchema,
        Type.Any({
          description:
            'Makes it possible to specify a time range (in percentage) in your media file, during which you want to search for the specified key words or phrases. See for more detail.',
        }),
      ]),
    ),
    ParticipantRole: Type.Optional(
      Type.Intersect([
        ParticipantRoleSchema,
        Type.Any({
          description:
            'Specify the participant that you want to flag. Omitting this parameter is equivalent to specifying both participants.',
        }),
      ]),
    ),
    Negate: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Set to <code>TRUE</code> to flag the absence of the phrase that you specified in your request. Set to <code>FALSE</code> to flag the presence of the phrase that you specified in your request.',
        }),
      ]),
    ),
    Targets: Type.Intersect([
      StringTargetListSchema,
      Type.Any({ description: 'Specify the phrases that you want to flag.' }),
    ]),
  },
  {
    ref: 'TranscriptFilter',
    description:
      '<p>Flag the presence or absence of specific words or phrases detected in your Call Analytics transcription output.</p> <p>Rules using <code>TranscriptFilter</code> are designed to match:</p> <ul> <li> <p>Custom words or phrases spoken by the agent, the customer, or both</p> </li> <li> <p>Custom words or phrases <b>not</b> spoken by the agent, the customer, or either</p> </li> <li> <p>Custom words or phrases that occur at a specific time frame</p> </li> </ul> <p>See <a href="https://docs.aws.amazon.com/transcribe/latest/dg/tca-categories-batch.html#tca-rules-batch">Rule criteria for post-call categories</a> and <a href="https://docs.aws.amazon.com/transcribe/latest/dg/tca-categories-stream.html#tca-rules-stream">Rule criteria for streaming categories</a> for usage examples.</p>',
  },
)

export type TranscriptFilter = Static<typeof TranscriptFilterSchema>

export const SentimentValueSchema = Type.Union(
  [
    Type.Literal('POSITIVE'),
    Type.Literal('NEGATIVE'),
    Type.Literal('NEUTRAL'),
    Type.Literal('MIXED'),
  ],
  { ref: 'SentimentValue' },
)

export type SentimentValue = Static<typeof SentimentValueSchema>

export const SentimentValueListSchema = Type.Array(SentimentValueSchema, {
  ref: 'SentimentValueList',
  minItems: 1,
  maxItems: 1,
})

export type SentimentValueList = Static<typeof SentimentValueListSchema>

export const SentimentFilterSchema = Type.Object(
  {
    Sentiments: Type.Intersect([
      SentimentValueListSchema,
      Type.Any({ description: 'Specify the sentiments that you want to flag.' }),
    ]),
    AbsoluteTimeRange: Type.Optional(
      Type.Intersect([
        AbsoluteTimeRangeSchema,
        Type.Any({
          description:
            'Makes it possible to specify a time range (in milliseconds) in your audio, during which you want to search for the specified sentiments. See for more detail.',
        }),
      ]),
    ),
    RelativeTimeRange: Type.Optional(
      Type.Intersect([
        RelativeTimeRangeSchema,
        Type.Any({
          description:
            'Makes it possible to specify a time range (in percentage) in your media file, during which you want to search for the specified sentiments. See for more detail.',
        }),
      ]),
    ),
    ParticipantRole: Type.Optional(
      Type.Intersect([
        ParticipantRoleSchema,
        Type.Any({
          description:
            'Specify the participant that you want to flag. Omitting this parameter is equivalent to specifying both participants.',
        }),
      ]),
    ),
    Negate: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "Set to <code>TRUE</code> to flag the sentiments that you didn't include in your request. Set to <code>FALSE</code> to flag the sentiments that you specified in your request.",
        }),
      ]),
    ),
  },
  {
    ref: 'SentimentFilter',
    description:
      '<p>Flag the presence or absence of specific sentiments detected in your Call Analytics transcription output.</p> <p>Rules using <code>SentimentFilter</code> are designed to match:</p> <ul> <li> <p>The presence or absence of a positive sentiment felt by the customer, agent, or both at specified points in the call</p> </li> <li> <p>The presence or absence of a negative sentiment felt by the customer, agent, or both at specified points in the call</p> </li> <li> <p>The presence or absence of a neutral sentiment felt by the customer, agent, or both at specified points in the call</p> </li> <li> <p>The presence or absence of a mixed sentiment felt by the customer, the agent, or both at specified points in the call</p> </li> </ul> <p>See <a href="https://docs.aws.amazon.com/transcribe/latest/dg/tca-categories-batch.html#tca-rules-batch">Rule criteria for post-call categories</a> for usage examples.</p>',
  },
)

export type SentimentFilter = Static<typeof SentimentFilterSchema>

export const RuleSchema = Type.Object(
  {
    NonTalkTimeFilter: Type.Optional(
      Type.Intersect([
        NonTalkTimeFilterSchema,
        Type.Any({
          description:
            'Flag the presence or absence of periods of silence in your Call Analytics transcription output. Refer to for more detail.',
        }),
      ]),
    ),
    InterruptionFilter: Type.Optional(
      Type.Intersect([
        InterruptionFilterSchema,
        Type.Any({
          description:
            'Flag the presence or absence of interruptions in your Call Analytics transcription output. Refer to for more detail.',
        }),
      ]),
    ),
    TranscriptFilter: Type.Optional(
      Type.Intersect([
        TranscriptFilterSchema,
        Type.Any({
          description:
            'Flag the presence or absence of specific words or phrases in your Call Analytics transcription output. Refer to for more detail.',
        }),
      ]),
    ),
    SentimentFilter: Type.Optional(
      Type.Intersect([
        SentimentFilterSchema,
        Type.Any({
          description:
            'Flag the presence or absence of specific sentiments in your Call Analytics transcription output. Refer to for more detail.',
        }),
      ]),
    ),
  },
  {
    ref: 'Rule',
    description:
      '<p>A rule is a set of criteria that you can specify to flag an attribute in your Call Analytics output. Rules define a Call Analytics category.</p> <p>Rules can include these parameters: , , , and .</p> <p>To learn more about Call Analytics rules and categories, see <a href="https://docs.aws.amazon.com/transcribe/latest/dg/tca-categories-batch.html">Creating categories for post-call transcriptions</a> and <a href="https://docs.aws.amazon.com/transcribe/latest/dg/tca-categories-stream.html">Creating categories for real-time transcriptions</a>.</p> <p>To learn more about Call Analytics, see <a href="https://docs.aws.amazon.com/transcribe/latest/dg/call-analytics.html">Analyzing call center audio with Call Analytics</a>.</p>',
  },
)

export type Rule = Static<typeof RuleSchema>

export const RuleListSchema = Type.Array(RuleSchema, { ref: 'RuleList', minItems: 1, maxItems: 20 })

export type RuleList = Static<typeof RuleListSchema>

export const DateTimeSchema = Type.String({ ref: 'DateTime', format: 'date-time' })

export type DateTime = Static<typeof DateTimeSchema>

export const InputTypeSchema = Type.Union([Type.Literal('REAL_TIME'), Type.Literal('POST_CALL')], {
  ref: 'InputType',
})

export type InputType = Static<typeof InputTypeSchema>

export const CategoryPropertiesSchema = Type.Object(
  {
    CategoryName: Type.Optional(
      Type.Intersect([
        CategoryNameSchema,
        Type.Any({
          description:
            'The name of the Call Analytics category. Category names are case sensitive and must be unique within an Amazon Web Services account.',
        }),
      ]),
    ),
    Rules: Type.Optional(
      Type.Intersect([
        RuleListSchema,
        Type.Any({
          description:
            'The rules used to define a Call Analytics category. Each category can have between 1 and 20 rules.',
        }),
      ]),
    ),
    CreateTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description:
            "<p>The date and time the specified Call Analytics category was created.</p> <p>Timestamps are in the format <code>YYYY-MM-DD'T'HH:MM:SS.SSSSSS-UTC</code>. For example, <code>2022-05-04T12:32:58.761000-07:00</code> represents 12:32 PM UTC-7 on May 4, 2022.</p>",
        }),
      ]),
    ),
    LastUpdateTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description:
            "<p>The date and time the specified Call Analytics category was last updated.</p> <p>Timestamps are in the format <code>YYYY-MM-DD'T'HH:MM:SS.SSSSSS-UTC</code>. For example, <code>2022-05-05T12:45:32.691000-07:00</code> represents 12:45 PM UTC-7 on May 5, 2022.</p>",
        }),
      ]),
    ),
    InputType: Type.Optional(
      Type.Intersect([
        InputTypeSchema,
        Type.Any({
          description:
            'The input type associated with the specified category. <code>POST_CALL</code> refers to a category that is applied to batch transcriptions; <code>REAL_TIME</code> refers to a category that is applied to streaming transcriptions.',
        }),
      ]),
    ),
  },
  {
    ref: 'CategoryProperties',
    description:
      'Provides you with the properties of the Call Analytics category you specified in your request. This includes the list of rules that define the specified category.',
  },
)

export type CategoryProperties = Static<typeof CategoryPropertiesSchema>

export const CreateCallAnalyticsCategoryResponseSchema = Type.Object(
  {
    CategoryProperties: Type.Optional(
      Type.Intersect([
        CategoryPropertiesSchema,
        Type.Any({
          description:
            'Provides you with the properties of your new category, including its associated rules.',
        }),
      ]),
    ),
  },
  { ref: 'CreateCallAnalyticsCategoryResponse' },
)

export type CreateCallAnalyticsCategoryResponse = Static<
  typeof CreateCallAnalyticsCategoryResponseSchema
>

export const CreateCallAnalyticsCategoryRequestSchema = Type.Object(
  {
    CategoryName: Type.Intersect([
      CategoryNameSchema,
      Type.Any({
        description:
          "<p>A unique name, chosen by you, for your Call Analytics category. It's helpful to use a detailed naming system that will make sense to you in the future. For example, it's better to use <code>sentiment-positive-last30seconds</code> for a category over a generic name like <code>test-category</code>.</p> <p>Category names are case sensitive.</p>",
      }),
    ]),
    Rules: Type.Intersect([
      RuleListSchema,
      Type.Any({
        description:
          "Rules define a Call Analytics category. When creating a new category, you must create between 1 and 20 rules for that category. For each rule, you specify a filter you want applied to the attributes of a call. For example, you can choose a sentiment filter that detects if a customer's sentiment was positive during the last 30 seconds of the call.",
      }),
    ]),
    InputType: Type.Optional(
      Type.Intersect([
        InputTypeSchema,
        Type.Any({
          description:
            '<p>Choose whether you want to create a real-time or a post-call category for your Call Analytics transcription.</p> <p>Specifying <code>POST_CALL</code> assigns your category to post-call transcriptions; categories with this input type cannot be applied to streaming (real-time) transcriptions.</p> <p>Specifying <code>REAL_TIME</code> assigns your category to streaming transcriptions; categories with this input type cannot be applied to post-call transcriptions.</p> <p>If you do not include <code>InputType</code>, your category is created as a post-call category by default.</p>',
        }),
      ]),
    ),
  },
  { ref: 'CreateCallAnalyticsCategoryRequest' },
)

export type CreateCallAnalyticsCategoryRequest = Static<
  typeof CreateCallAnalyticsCategoryRequestSchema
>

export const BadRequestExceptionSchema = Type.Any({ ref: 'BadRequestException' })

export type BadRequestException = Static<typeof BadRequestExceptionSchema>

export const LimitExceededExceptionSchema = Type.Any({ ref: 'LimitExceededException' })

export type LimitExceededException = Static<typeof LimitExceededExceptionSchema>

export const InternalFailureExceptionSchema = Type.Any({ ref: 'InternalFailureException' })

export type InternalFailureException = Static<typeof InternalFailureExceptionSchema>

export const ConflictExceptionSchema = Type.Any({ ref: 'ConflictException' })

export type ConflictException = Static<typeof ConflictExceptionSchema>

export const CLMLanguageCodeSchema = Type.Union(
  [
    Type.Literal('en-US'),
    Type.Literal('hi-IN'),
    Type.Literal('es-US'),
    Type.Literal('en-GB'),
    Type.Literal('en-AU'),
    Type.Literal('de-DE'),
    Type.Literal('ja-JP'),
  ],
  { ref: 'CLMLanguageCode' },
)

export type CLMLanguageCode = Static<typeof CLMLanguageCodeSchema>

export const BaseModelNameSchema = Type.Union(
  [Type.Literal('NarrowBand'), Type.Literal('WideBand')],
  { ref: 'BaseModelName' },
)

export type BaseModelName = Static<typeof BaseModelNameSchema>

export const ModelNameSchema = Type.String({
  ref: 'ModelName',
  pattern: '^[0-9a-zA-Z._-]+',
  minLength: 1,
  maxLength: 200,
})

export type ModelName = Static<typeof ModelNameSchema>

export const UriSchema = Type.String({
  ref: 'Uri',
  pattern: '(s3://|http(s*)://).+',
  minLength: 1,
  maxLength: 2000,
})

export type Uri = Static<typeof UriSchema>

export const DataAccessRoleArnSchema = Type.String({
  ref: 'DataAccessRoleArn',
  pattern:
    '^arn:(aws|aws-cn|aws-us-gov|aws-iso-{0,1}[a-z]{0,1}):iam::[0-9]{0,63}:role/[A-Za-z0-9:_/+=,@.-]{0,1024}$',
  minLength: 20,
  maxLength: 2048,
})

export type DataAccessRoleArn = Static<typeof DataAccessRoleArnSchema>

export const InputDataConfigSchema = Type.Object(
  {
    S3Uri: Type.Intersect([
      UriSchema,
      Type.Any({
        description:
          "<p>The Amazon S3 location (URI) of the text files you want to use to train your custom language model.</p> <p>Here's an example URI path: <code>s3://DOC-EXAMPLE-BUCKET/my-model-training-data/</code> </p>",
      }),
    ]),
    TuningDataS3Uri: Type.Optional(
      Type.Intersect([
        UriSchema,
        Type.Any({
          description:
            "<p>The Amazon S3 location (URI) of the text files you want to use to tune your custom language model.</p> <p>Here's an example URI path: <code>s3://DOC-EXAMPLE-BUCKET/my-model-tuning-data/</code> </p>",
        }),
      ]),
    ),
    DataAccessRoleArn: Type.Intersect([
      DataAccessRoleArnSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) of an IAM role that has permissions to access the Amazon S3 bucket that contains your input files. If the role that you specify doesn’t have the appropriate permissions to access the specified Amazon S3 location, your request fails.</p> <p>IAM role ARNs have the format <code>arn:partition:iam::account:role/role-name-with-path</code>. For example: <code>arn:aws:iam::111122223333:role/Admin</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_identifiers.html#identifiers-arns">IAM ARNs</a>.</p>',
      }),
    ]),
  },
  {
    ref: 'InputDataConfig',
    description:
      '<p>Contains the Amazon S3 location of the training data you want to use to create a new custom language model, and permissions to access this location.</p> <p>When using <code>InputDataConfig</code>, you must include these sub-parameters: <code>S3Uri</code> and <code>DataAccessRoleArn</code>. You can optionally include <code>TuningDataS3Uri</code>.</p>',
  },
)

export type InputDataConfig = Static<typeof InputDataConfigSchema>

export const ModelStatusSchema = Type.Union(
  [Type.Literal('IN_PROGRESS'), Type.Literal('FAILED'), Type.Literal('COMPLETED')],
  { ref: 'ModelStatus' },
)

export type ModelStatus = Static<typeof ModelStatusSchema>

export const CreateLanguageModelResponseSchema = Type.Object(
  {
    LanguageCode: Type.Optional(
      Type.Intersect([
        CLMLanguageCodeSchema,
        Type.Any({ description: 'The language code you selected for your custom language model.' }),
      ]),
    ),
    BaseModelName: Type.Optional(
      Type.Intersect([
        BaseModelNameSchema,
        Type.Any({
          description:
            'The Amazon Transcribe standard language model, or base model, you specified when creating your custom language model.',
        }),
      ]),
    ),
    ModelName: Type.Optional(
      Type.Intersect([
        ModelNameSchema,
        Type.Any({ description: 'The name of your custom language model.' }),
      ]),
    ),
    InputDataConfig: Type.Optional(
      Type.Intersect([
        InputDataConfigSchema,
        Type.Any({
          description:
            'Lists your data access role ARN (Amazon Resource Name) and the Amazon S3 locations you provided for your training (<code>S3Uri</code>) and tuning (<code>TuningDataS3Uri</code>) data.',
        }),
      ]),
    ),
    ModelStatus: Type.Optional(
      Type.Intersect([
        ModelStatusSchema,
        Type.Any({
          description:
            'The status of your custom language model. When the status displays as <code>COMPLETED</code>, your model is ready to use.',
        }),
      ]),
    ),
  },
  { ref: 'CreateLanguageModelResponse' },
)

export type CreateLanguageModelResponse = Static<typeof CreateLanguageModelResponseSchema>

export const TagKeySchema = Type.String({ ref: 'TagKey', minLength: 1, maxLength: 128 })

export type TagKey = Static<typeof TagKeySchema>

export const TagValueSchema = Type.String({ ref: 'TagValue', minLength: 0, maxLength: 256 })

export type TagValue = Static<typeof TagValueSchema>

export const TagSchema = Type.Object(
  {
    Key: Type.Intersect([
      TagKeySchema,
      Type.Any({
        description:
          "The first part of a key:value pair that forms a tag associated with a given resource. For example, in the tag <code>Department:Sales</code>, the key is 'Department'.",
      }),
    ]),
    Value: Type.Intersect([
      TagValueSchema,
      Type.Any({
        description:
          "<p>The second part of a key:value pair that forms a tag associated with a given resource. For example, in the tag <code>Department:Sales</code>, the value is 'Sales'.</p> <p>Note that you can set the value of a tag to an empty string, but you can't set the value of a tag to null. Omitting the tag value is the same as using an empty string.</p>",
      }),
    ]),
  },
  {
    ref: 'Tag',
    description:
      '<p>Adds metadata, in the form of a key:value pair, to the specified resource.</p> <p>For example, you could add the tag <code>Department:Sales</code> to a resource to indicate that it pertains to your organization\'s sales department. You can also use tags for tag-based access control.</p> <p>To learn more about tagging, see <a href="https://docs.aws.amazon.com/transcribe/latest/dg/tagging.html">Tagging resources</a>.</p>',
  },
)

export type Tag = Static<typeof TagSchema>

export const TagListSchema = Type.Array(TagSchema, { ref: 'TagList', minItems: 1, maxItems: 200 })

export type TagList = Static<typeof TagListSchema>

export const CreateLanguageModelRequestSchema = Type.Object(
  {
    LanguageCode: Type.Intersect([
      CLMLanguageCodeSchema,
      Type.Any({
        description:
          '<p>The language code that represents the language of your model. Each custom language model must contain terms in only one language, and the language you select for your custom language model must match the language of your training and tuning data.</p> <p>For a list of supported languages and their associated language codes, refer to the <a href="https://docs.aws.amazon.com/transcribe/latest/dg/supported-languages.html">Supported languages</a> table. Note that US English (<code>en-US</code>) is the only language supported with Amazon Transcribe Medical.</p> <p>A custom language model can only be used to transcribe files in the same language as the model. For example, if you create a custom language model using US English (<code>en-US</code>), you can only apply this model to files that contain English audio.</p>',
      }),
    ]),
    BaseModelName: Type.Intersect([
      BaseModelNameSchema,
      Type.Any({
        description:
          '<p>The Amazon Transcribe standard language model, or base model, used to create your custom language model. Amazon Transcribe offers two options for base models: Wideband and Narrowband.</p> <p>If the audio you want to transcribe has a sample rate of 16,000 Hz or greater, choose <code>WideBand</code>. To transcribe audio with a sample rate less than 16,000 Hz, choose <code>NarrowBand</code>.</p>',
      }),
    ]),
    ModelName: Type.Intersect([
      ModelNameSchema,
      Type.Any({
        description:
          '<p>A unique name, chosen by you, for your custom language model.</p> <p>This name is case sensitive, cannot contain spaces, and must be unique within an Amazon Web Services account. If you try to create a new custom language model with the same name as an existing custom language model, you get a <code>ConflictException</code> error.</p>',
      }),
    ]),
    InputDataConfig: Type.Intersect([
      InputDataConfigSchema,
      Type.Any({
        description:
          '<p>Contains the Amazon S3 location of the training data you want to use to create a new custom language model, and permissions to access this location.</p> <p>When using <code>InputDataConfig</code>, you must include these sub-parameters: <code>S3Uri</code>, which is the Amazon S3 location of your training data, and <code>DataAccessRoleArn</code>, which is the Amazon Resource Name (ARN) of the role that has permission to access your specified Amazon S3 location. You can optionally include <code>TuningDataS3Uri</code>, which is the Amazon S3 location of your tuning data. If you specify different Amazon S3 locations for training and tuning data, the ARN you use must have permissions to access both locations.</p>',
      }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            '<p>Adds one or more custom tags, each in the form of a key:value pair, to a new custom language model at the time you create this new model.</p> <p>To learn more about using tags with Amazon Transcribe, refer to <a href="https://docs.aws.amazon.com/transcribe/latest/dg/tagging.html">Tagging resources</a>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'CreateLanguageModelRequest' },
)

export type CreateLanguageModelRequest = Static<typeof CreateLanguageModelRequestSchema>

export const VocabularyNameSchema = Type.String({
  ref: 'VocabularyName',
  pattern: '^[0-9a-zA-Z._-]+',
  minLength: 1,
  maxLength: 200,
})

export type VocabularyName = Static<typeof VocabularyNameSchema>

export const LanguageCodeSchema = Type.Union(
  [
    Type.Literal('af-ZA'),
    Type.Literal('ar-AE'),
    Type.Literal('ar-SA'),
    Type.Literal('da-DK'),
    Type.Literal('de-CH'),
    Type.Literal('de-DE'),
    Type.Literal('en-AB'),
    Type.Literal('en-AU'),
    Type.Literal('en-GB'),
    Type.Literal('en-IE'),
    Type.Literal('en-IN'),
    Type.Literal('en-US'),
    Type.Literal('en-WL'),
    Type.Literal('es-ES'),
    Type.Literal('es-US'),
    Type.Literal('fa-IR'),
    Type.Literal('fr-CA'),
    Type.Literal('fr-FR'),
    Type.Literal('he-IL'),
    Type.Literal('hi-IN'),
    Type.Literal('id-ID'),
    Type.Literal('it-IT'),
    Type.Literal('ja-JP'),
    Type.Literal('ko-KR'),
    Type.Literal('ms-MY'),
    Type.Literal('nl-NL'),
    Type.Literal('pt-BR'),
    Type.Literal('pt-PT'),
    Type.Literal('ru-RU'),
    Type.Literal('ta-IN'),
    Type.Literal('te-IN'),
    Type.Literal('tr-TR'),
    Type.Literal('zh-CN'),
    Type.Literal('zh-TW'),
    Type.Literal('th-TH'),
    Type.Literal('en-ZA'),
    Type.Literal('en-NZ'),
    Type.Literal('vi-VN'),
    Type.Literal('sv-SE'),
  ],
  { ref: 'LanguageCode' },
)

export type LanguageCode = Static<typeof LanguageCodeSchema>

export const VocabularyStateSchema = Type.Union(
  [Type.Literal('PENDING'), Type.Literal('READY'), Type.Literal('FAILED')],
  { ref: 'VocabularyState' },
)

export type VocabularyState = Static<typeof VocabularyStateSchema>

export const FailureReasonSchema = Type.String({ ref: 'FailureReason' })

export type FailureReason = Static<typeof FailureReasonSchema>

export const CreateMedicalVocabularyResponseSchema = Type.Object(
  {
    VocabularyName: Type.Optional(
      Type.Intersect([
        VocabularyNameSchema,
        Type.Any({ description: 'The name you chose for your custom medical vocabulary.' }),
      ]),
    ),
    LanguageCode: Type.Optional(
      Type.Intersect([
        LanguageCodeSchema,
        Type.Any({
          description:
            'The language code you selected for your custom medical vocabulary. US English (<code>en-US</code>) is the only language supported with Amazon Transcribe Medical.',
        }),
      ]),
    ),
    VocabularyState: Type.Optional(
      Type.Intersect([
        VocabularyStateSchema,
        Type.Any({
          description:
            'The processing state of your custom medical vocabulary. If the state is <code>READY</code>, you can use the custom vocabulary in a <code>StartMedicalTranscriptionJob</code> request.',
        }),
      ]),
    ),
    LastModifiedTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description:
            "<p>The date and time you created your custom medical vocabulary.</p> <p>Timestamps are in the format <code>YYYY-MM-DD'T'HH:MM:SS.SSSSSS-UTC</code>. For example, <code>2022-05-04T12:32:58.761000-07:00</code> represents 12:32 PM UTC-7 on May 4, 2022.</p>",
        }),
      ]),
    ),
    FailureReason: Type.Optional(
      Type.Intersect([
        FailureReasonSchema,
        Type.Any({
          description:
            'If <code>VocabularyState</code> is <code>FAILED</code>, <code>FailureReason</code> contains information about why the medical transcription job request failed. See also: <a href="https://docs.aws.amazon.com/transcribe/latest/APIReference/CommonErrors.html">Common Errors</a>.',
        }),
      ]),
    ),
  },
  { ref: 'CreateMedicalVocabularyResponse' },
)

export type CreateMedicalVocabularyResponse = Static<typeof CreateMedicalVocabularyResponseSchema>

export const CreateMedicalVocabularyRequestSchema = Type.Object(
  {
    VocabularyName: Type.Intersect([
      VocabularyNameSchema,
      Type.Any({
        description:
          '<p>A unique name, chosen by you, for your new custom medical vocabulary.</p> <p>This name is case sensitive, cannot contain spaces, and must be unique within an Amazon Web Services account. If you try to create a new custom medical vocabulary with the same name as an existing custom medical vocabulary, you get a <code>ConflictException</code> error.</p>',
      }),
    ]),
    LanguageCode: Type.Intersect([
      LanguageCodeSchema,
      Type.Any({
        description:
          'The language code that represents the language of the entries in your custom vocabulary. US English (<code>en-US</code>) is the only language supported with Amazon Transcribe Medical.',
      }),
    ]),
    VocabularyFileUri: Type.Intersect([
      UriSchema,
      Type.Any({
        description:
          "<p>The Amazon S3 location (URI) of the text file that contains your custom medical vocabulary. The URI must be in the same Amazon Web Services Region as the resource you're calling.</p> <p>Here's an example URI path: <code>s3://DOC-EXAMPLE-BUCKET/my-vocab-file.txt</code> </p>",
      }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            '<p>Adds one or more custom tags, each in the form of a key:value pair, to a new custom medical vocabulary at the time you create this new custom vocabulary.</p> <p>To learn more about using tags with Amazon Transcribe, refer to <a href="https://docs.aws.amazon.com/transcribe/latest/dg/tagging.html">Tagging resources</a>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'CreateMedicalVocabularyRequest' },
)

export type CreateMedicalVocabularyRequest = Static<typeof CreateMedicalVocabularyRequestSchema>

export const CreateVocabularyResponseSchema = Type.Object(
  {
    VocabularyName: Type.Optional(
      Type.Intersect([
        VocabularyNameSchema,
        Type.Any({ description: 'The name you chose for your custom vocabulary.' }),
      ]),
    ),
    LanguageCode: Type.Optional(
      Type.Intersect([
        LanguageCodeSchema,
        Type.Any({ description: 'The language code you selected for your custom vocabulary.' }),
      ]),
    ),
    VocabularyState: Type.Optional(
      Type.Intersect([
        VocabularyStateSchema,
        Type.Any({
          description:
            'The processing state of your custom vocabulary. If the state is <code>READY</code>, you can use the custom vocabulary in a <code>StartTranscriptionJob</code> request.',
        }),
      ]),
    ),
    LastModifiedTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description:
            "<p>The date and time you created your custom vocabulary.</p> <p>Timestamps are in the format <code>YYYY-MM-DD'T'HH:MM:SS.SSSSSS-UTC</code>. For example, <code>2022-05-04T12:32:58.761000-07:00</code> represents 12:32 PM UTC-7 on May 4, 2022.</p>",
        }),
      ]),
    ),
    FailureReason: Type.Optional(
      Type.Intersect([
        FailureReasonSchema,
        Type.Any({
          description:
            'If <code>VocabularyState</code> is <code>FAILED</code>, <code>FailureReason</code> contains information about why the custom vocabulary request failed. See also: <a href="https://docs.aws.amazon.com/transcribe/latest/APIReference/CommonErrors.html">Common Errors</a>.',
        }),
      ]),
    ),
  },
  { ref: 'CreateVocabularyResponse' },
)

export type CreateVocabularyResponse = Static<typeof CreateVocabularyResponseSchema>

export const PhraseSchema = Type.String({
  ref: 'Phrase',
  pattern: '.+',
  minLength: 0,
  maxLength: 256,
})

export type Phrase = Static<typeof PhraseSchema>

export const PhrasesSchema = Type.Array(PhraseSchema, { ref: 'Phrases' })

export type Phrases = Static<typeof PhrasesSchema>

export const CreateVocabularyRequestSchema = Type.Object(
  {
    VocabularyName: Type.Intersect([
      VocabularyNameSchema,
      Type.Any({
        description:
          '<p>A unique name, chosen by you, for your new custom vocabulary.</p> <p>This name is case sensitive, cannot contain spaces, and must be unique within an Amazon Web Services account. If you try to create a new custom vocabulary with the same name as an existing custom vocabulary, you get a <code>ConflictException</code> error.</p>',
      }),
    ]),
    LanguageCode: Type.Intersect([
      LanguageCodeSchema,
      Type.Any({
        description:
          '<p>The language code that represents the language of the entries in your custom vocabulary. Each custom vocabulary must contain terms in only one language.</p> <p>A custom vocabulary can only be used to transcribe files in the same language as the custom vocabulary. For example, if you create a custom vocabulary using US English (<code>en-US</code>), you can only apply this custom vocabulary to files that contain English audio.</p> <p>For a list of supported languages and their associated language codes, refer to the <a href="https://docs.aws.amazon.com/transcribe/latest/dg/supported-languages.html">Supported languages</a> table.</p>',
      }),
    ]),
    Phrases: Type.Optional(
      Type.Intersect([
        PhrasesSchema,
        Type.Any({
          description:
            '<p>Use this parameter if you want to create your custom vocabulary by including all desired terms, as comma-separated values, within your request. The other option for creating your custom vocabulary is to save your entries in a text file and upload them to an Amazon S3 bucket, then specify the location of your file using the <code>VocabularyFileUri</code> parameter.</p> <p>Note that if you include <code>Phrases</code> in your request, you cannot use <code>VocabularyFileUri</code>; you must choose one or the other.</p> <p>Each language has a character set that contains all allowed characters for that specific language. If you use unsupported characters, your custom vocabulary filter request fails. Refer to <a href="https://docs.aws.amazon.com/transcribe/latest/dg/charsets.html">Character Sets for Custom Vocabularies</a> to get the character set for your language.</p>',
        }),
      ]),
    ),
    VocabularyFileUri: Type.Optional(
      Type.Intersect([
        UriSchema,
        Type.Any({
          description:
            "<p>The Amazon S3 location of the text file that contains your custom vocabulary. The URI must be located in the same Amazon Web Services Region as the resource you're calling.</p> <p>Here's an example URI path: <code>s3://DOC-EXAMPLE-BUCKET/my-vocab-file.txt</code> </p> <p>Note that if you include <code>VocabularyFileUri</code> in your request, you cannot use the <code>Phrases</code> flag; you must choose one or the other.</p>",
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            '<p>Adds one or more custom tags, each in the form of a key:value pair, to a new custom vocabulary at the time you create this new custom vocabulary.</p> <p>To learn more about using tags with Amazon Transcribe, refer to <a href="https://docs.aws.amazon.com/transcribe/latest/dg/tagging.html">Tagging resources</a>.</p>',
        }),
      ]),
    ),
    DataAccessRoleArn: Type.Optional(
      Type.Intersect([
        DataAccessRoleArnSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of an IAM role that has permissions to access the Amazon S3 bucket that contains your input files (in this case, your custom vocabulary). If the role that you specify doesn’t have the appropriate permissions to access the specified Amazon S3 location, your request fails.</p> <p>IAM role ARNs have the format <code>arn:partition:iam::account:role/role-name-with-path</code>. For example: <code>arn:aws:iam::111122223333:role/Admin</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_identifiers.html#identifiers-arns">IAM ARNs</a>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'CreateVocabularyRequest' },
)

export type CreateVocabularyRequest = Static<typeof CreateVocabularyRequestSchema>

export const VocabularyFilterNameSchema = Type.String({
  ref: 'VocabularyFilterName',
  pattern: '^[0-9a-zA-Z._-]+',
  minLength: 1,
  maxLength: 200,
})

export type VocabularyFilterName = Static<typeof VocabularyFilterNameSchema>

export const CreateVocabularyFilterResponseSchema = Type.Object(
  {
    VocabularyFilterName: Type.Optional(
      Type.Intersect([
        VocabularyFilterNameSchema,
        Type.Any({ description: 'The name you chose for your custom vocabulary filter.' }),
      ]),
    ),
    LanguageCode: Type.Optional(
      Type.Intersect([
        LanguageCodeSchema,
        Type.Any({
          description: 'The language code you selected for your custom vocabulary filter.',
        }),
      ]),
    ),
    LastModifiedTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description:
            "<p>The date and time you created your custom vocabulary filter.</p> <p>Timestamps are in the format <code>YYYY-MM-DD'T'HH:MM:SS.SSSSSS-UTC</code>. For example, <code>2022-05-04T12:32:58.761000-07:00</code> represents 12:32 PM UTC-7 on May 4, 2022.</p>",
        }),
      ]),
    ),
  },
  { ref: 'CreateVocabularyFilterResponse' },
)

export type CreateVocabularyFilterResponse = Static<typeof CreateVocabularyFilterResponseSchema>

export const WordSchema = Type.String({ ref: 'Word', minLength: 1, maxLength: 256 })

export type Word = Static<typeof WordSchema>

export const WordsSchema = Type.Array(WordSchema, { ref: 'Words', minItems: 1 })

export type Words = Static<typeof WordsSchema>

export const CreateVocabularyFilterRequestSchema = Type.Object(
  {
    VocabularyFilterName: Type.Intersect([
      VocabularyFilterNameSchema,
      Type.Any({
        description:
          '<p>A unique name, chosen by you, for your new custom vocabulary filter.</p> <p>This name is case sensitive, cannot contain spaces, and must be unique within an Amazon Web Services account. If you try to create a new custom vocabulary filter with the same name as an existing custom vocabulary filter, you get a <code>ConflictException</code> error.</p>',
      }),
    ]),
    LanguageCode: Type.Intersect([
      LanguageCodeSchema,
      Type.Any({
        description:
          '<p>The language code that represents the language of the entries in your vocabulary filter. Each custom vocabulary filter must contain terms in only one language.</p> <p>A custom vocabulary filter can only be used to transcribe files in the same language as the filter. For example, if you create a custom vocabulary filter using US English (<code>en-US</code>), you can only apply this filter to files that contain English audio.</p> <p>For a list of supported languages and their associated language codes, refer to the <a href="https://docs.aws.amazon.com/transcribe/latest/dg/supported-languages.html">Supported languages</a> table.</p>',
      }),
    ]),
    Words: Type.Optional(
      Type.Intersect([
        WordsSchema,
        Type.Any({
          description:
            '<p>Use this parameter if you want to create your custom vocabulary filter by including all desired terms, as comma-separated values, within your request. The other option for creating your vocabulary filter is to save your entries in a text file and upload them to an Amazon S3 bucket, then specify the location of your file using the <code>VocabularyFilterFileUri</code> parameter.</p> <p>Note that if you include <code>Words</code> in your request, you cannot use <code>VocabularyFilterFileUri</code>; you must choose one or the other.</p> <p>Each language has a character set that contains all allowed characters for that specific language. If you use unsupported characters, your custom vocabulary filter request fails. Refer to <a href="https://docs.aws.amazon.com/transcribe/latest/dg/charsets.html">Character Sets for Custom Vocabularies</a> to get the character set for your language.</p>',
        }),
      ]),
    ),
    VocabularyFilterFileUri: Type.Optional(
      Type.Intersect([
        UriSchema,
        Type.Any({
          description:
            "<p>The Amazon S3 location of the text file that contains your custom vocabulary filter terms. The URI must be located in the same Amazon Web Services Region as the resource you're calling.</p> <p>Here's an example URI path: <code>s3://DOC-EXAMPLE-BUCKET/my-vocab-filter-file.txt</code> </p> <p>Note that if you include <code>VocabularyFilterFileUri</code> in your request, you cannot use <code>Words</code>; you must choose one or the other.</p>",
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            '<p>Adds one or more custom tags, each in the form of a key:value pair, to a new custom vocabulary filter at the time you create this new vocabulary filter.</p> <p>To learn more about using tags with Amazon Transcribe, refer to <a href="https://docs.aws.amazon.com/transcribe/latest/dg/tagging.html">Tagging resources</a>.</p>',
        }),
      ]),
    ),
    DataAccessRoleArn: Type.Optional(
      Type.Intersect([
        DataAccessRoleArnSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of an IAM role that has permissions to access the Amazon S3 bucket that contains your input files (in this case, your custom vocabulary filter). If the role that you specify doesn’t have the appropriate permissions to access the specified Amazon S3 location, your request fails.</p> <p>IAM role ARNs have the format <code>arn:partition:iam::account:role/role-name-with-path</code>. For example: <code>arn:aws:iam::111122223333:role/Admin</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_identifiers.html#identifiers-arns">IAM ARNs</a>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'CreateVocabularyFilterRequest' },
)

export type CreateVocabularyFilterRequest = Static<typeof CreateVocabularyFilterRequestSchema>

export const DeleteCallAnalyticsCategoryResponseSchema = Type.Object(
  {},
  { ref: 'DeleteCallAnalyticsCategoryResponse' },
)

export type DeleteCallAnalyticsCategoryResponse = Static<
  typeof DeleteCallAnalyticsCategoryResponseSchema
>

export const DeleteCallAnalyticsCategoryRequestSchema = Type.Object(
  {
    CategoryName: Type.Intersect([
      CategoryNameSchema,
      Type.Any({
        description:
          'The name of the Call Analytics category you want to delete. Category names are case sensitive.',
      }),
    ]),
  },
  { ref: 'DeleteCallAnalyticsCategoryRequest' },
)

export type DeleteCallAnalyticsCategoryRequest = Static<
  typeof DeleteCallAnalyticsCategoryRequestSchema
>

export const NotFoundExceptionSchema = Type.Any({ ref: 'NotFoundException' })

export type NotFoundException = Static<typeof NotFoundExceptionSchema>

export const DeleteCallAnalyticsJobResponseSchema = Type.Object(
  {},
  { ref: 'DeleteCallAnalyticsJobResponse' },
)

export type DeleteCallAnalyticsJobResponse = Static<typeof DeleteCallAnalyticsJobResponseSchema>

export const CallAnalyticsJobNameSchema = Type.String({
  ref: 'CallAnalyticsJobName',
  pattern: '^[0-9a-zA-Z._-]+',
  minLength: 1,
  maxLength: 200,
})

export type CallAnalyticsJobName = Static<typeof CallAnalyticsJobNameSchema>

export const DeleteCallAnalyticsJobRequestSchema = Type.Object(
  {
    CallAnalyticsJobName: Type.Intersect([
      CallAnalyticsJobNameSchema,
      Type.Any({
        description:
          'The name of the Call Analytics job you want to delete. Job names are case sensitive.',
      }),
    ]),
  },
  { ref: 'DeleteCallAnalyticsJobRequest' },
)

export type DeleteCallAnalyticsJobRequest = Static<typeof DeleteCallAnalyticsJobRequestSchema>

export const DeleteLanguageModelRequestSchema = Type.Object(
  {
    ModelName: Type.Intersect([
      ModelNameSchema,
      Type.Any({
        description:
          'The name of the custom language model you want to delete. Model names are case sensitive.',
      }),
    ]),
  },
  { ref: 'DeleteLanguageModelRequest' },
)

export type DeleteLanguageModelRequest = Static<typeof DeleteLanguageModelRequestSchema>

export const TranscriptionJobNameSchema = Type.String({
  ref: 'TranscriptionJobName',
  pattern: '^[0-9a-zA-Z._-]+',
  minLength: 1,
  maxLength: 200,
})

export type TranscriptionJobName = Static<typeof TranscriptionJobNameSchema>

export const DeleteMedicalTranscriptionJobRequestSchema = Type.Object(
  {
    MedicalTranscriptionJobName: Type.Intersect([
      TranscriptionJobNameSchema,
      Type.Any({
        description:
          'The name of the medical transcription job you want to delete. Job names are case sensitive.',
      }),
    ]),
  },
  { ref: 'DeleteMedicalTranscriptionJobRequest' },
)

export type DeleteMedicalTranscriptionJobRequest = Static<
  typeof DeleteMedicalTranscriptionJobRequestSchema
>

export const DeleteMedicalVocabularyRequestSchema = Type.Object(
  {
    VocabularyName: Type.Intersect([
      VocabularyNameSchema,
      Type.Any({
        description:
          'The name of the custom medical vocabulary you want to delete. Custom medical vocabulary names are case sensitive.',
      }),
    ]),
  },
  { ref: 'DeleteMedicalVocabularyRequest' },
)

export type DeleteMedicalVocabularyRequest = Static<typeof DeleteMedicalVocabularyRequestSchema>

export const DeleteTranscriptionJobRequestSchema = Type.Object(
  {
    TranscriptionJobName: Type.Intersect([
      TranscriptionJobNameSchema,
      Type.Any({
        description:
          'The name of the transcription job you want to delete. Job names are case sensitive.',
      }),
    ]),
  },
  { ref: 'DeleteTranscriptionJobRequest' },
)

export type DeleteTranscriptionJobRequest = Static<typeof DeleteTranscriptionJobRequestSchema>

export const DeleteVocabularyRequestSchema = Type.Object(
  {
    VocabularyName: Type.Intersect([
      VocabularyNameSchema,
      Type.Any({
        description:
          'The name of the custom vocabulary you want to delete. Custom vocabulary names are case sensitive.',
      }),
    ]),
  },
  { ref: 'DeleteVocabularyRequest' },
)

export type DeleteVocabularyRequest = Static<typeof DeleteVocabularyRequestSchema>

export const DeleteVocabularyFilterRequestSchema = Type.Object(
  {
    VocabularyFilterName: Type.Intersect([
      VocabularyFilterNameSchema,
      Type.Any({
        description:
          'The name of the custom vocabulary filter you want to delete. Custom vocabulary filter names are case sensitive.',
      }),
    ]),
  },
  { ref: 'DeleteVocabularyFilterRequest' },
)

export type DeleteVocabularyFilterRequest = Static<typeof DeleteVocabularyFilterRequestSchema>

export const LanguageModelSchema = Type.Object(
  {
    ModelName: Type.Optional(
      Type.Intersect([
        ModelNameSchema,
        Type.Any({
          description:
            '<p>A unique name, chosen by you, for your custom language model.</p> <p>This name is case sensitive, cannot contain spaces, and must be unique within an Amazon Web Services account.</p>',
        }),
      ]),
    ),
    CreateTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description:
            "<p>The date and time the specified custom language model was created.</p> <p>Timestamps are in the format <code>YYYY-MM-DD'T'HH:MM:SS.SSSSSS-UTC</code>. For example, <code>2022-05-04T12:32:58.761000-07:00</code> represents 12:32 PM UTC-7 on May 4, 2022.</p>",
        }),
      ]),
    ),
    LastModifiedTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description:
            "<p>The date and time the specified custom language model was last modified.</p> <p>Timestamps are in the format <code>YYYY-MM-DD'T'HH:MM:SS.SSSSSS-UTC</code>. For example, <code>2022-05-04T12:32:58.761000-07:00</code> represents 12:32 PM UTC-7 on May 4, 2022.</p>",
        }),
      ]),
    ),
    LanguageCode: Type.Optional(
      Type.Intersect([
        CLMLanguageCodeSchema,
        Type.Any({
          description:
            '<p>The language code used to create your custom language model. Each custom language model must contain terms in only one language, and the language you select for your custom language model must match the language of your training and tuning data.</p> <p>For a list of supported languages and their associated language codes, refer to the <a href="https://docs.aws.amazon.com/transcribe/latest/dg/supported-languages.html">Supported languages</a> table. Note that U.S. English (<code>en-US</code>) is the only language supported with Amazon Transcribe Medical.</p>',
        }),
      ]),
    ),
    BaseModelName: Type.Optional(
      Type.Intersect([
        BaseModelNameSchema,
        Type.Any({
          description:
            'The Amazon Transcribe standard language model, or base model, used to create your custom language model.',
        }),
      ]),
    ),
    ModelStatus: Type.Optional(
      Type.Intersect([
        ModelStatusSchema,
        Type.Any({
          description:
            'The status of the specified custom language model. When the status displays as <code>COMPLETED</code> the model is ready for use.',
        }),
      ]),
    ),
    UpgradeAvailability: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>Shows if a more current base model is available for use with the specified custom language model.</p> <p>If <code>false</code>, your custom language model is using the most up-to-date base model.</p> <p>If <code>true</code>, there is a newer base model available than the one your language model is using.</p> <p>Note that to update a base model, you must recreate the custom language model using the new base model. Base model upgrades for existing custom language models are not supported.</p>',
        }),
      ]),
    ),
    FailureReason: Type.Optional(
      Type.Intersect([
        FailureReasonSchema,
        Type.Any({
          description:
            'If <code>ModelStatus</code> is <code>FAILED</code>, <code>FailureReason</code> contains information about why the custom language model request failed. See also: <a href="https://docs.aws.amazon.com/transcribe/latest/APIReference/CommonErrors.html">Common Errors</a>.',
        }),
      ]),
    ),
    InputDataConfig: Type.Optional(
      Type.Intersect([
        InputDataConfigSchema,
        Type.Any({
          description:
            'The Amazon S3 location of the input files used to train and tune your custom language model, in addition to the data access role ARN (Amazon Resource Name) that has permissions to access these data.',
        }),
      ]),
    ),
  },
  {
    ref: 'LanguageModel',
    description:
      "<p>Provides information about a custom language model, including:</p> <ul> <li> <p>The base model name</p> </li> <li> <p>When the model was created</p> </li> <li> <p>The location of the files used to train the model</p> </li> <li> <p>When the model was last modified</p> </li> <li> <p>The name you chose for the model</p> </li> <li> <p>The model's language</p> </li> <li> <p>The model's processing state</p> </li> <li> <p>Any available upgrades for the base model</p> </li> </ul>",
  },
)

export type LanguageModel = Static<typeof LanguageModelSchema>

export const DescribeLanguageModelResponseSchema = Type.Object(
  {
    LanguageModel: Type.Optional(
      Type.Intersect([
        LanguageModelSchema,
        Type.Any({
          description:
            "<p>Provides information about the specified custom language model.</p> <p>This parameter also shows if the base language model you used to create your custom language model has been updated. If Amazon Transcribe has updated the base model, you can create a new custom language model using the updated base model.</p> <p>If you tried to create a new custom language model and the request wasn't successful, you can use this <code>DescribeLanguageModel</code> to help identify the reason for this failure.</p>",
        }),
      ]),
    ),
  },
  { ref: 'DescribeLanguageModelResponse' },
)

export type DescribeLanguageModelResponse = Static<typeof DescribeLanguageModelResponseSchema>

export const DescribeLanguageModelRequestSchema = Type.Object(
  {
    ModelName: Type.Intersect([
      ModelNameSchema,
      Type.Any({
        description:
          'The name of the custom language model you want information about. Model names are case sensitive.',
      }),
    ]),
  },
  { ref: 'DescribeLanguageModelRequest' },
)

export type DescribeLanguageModelRequest = Static<typeof DescribeLanguageModelRequestSchema>

export const GetCallAnalyticsCategoryResponseSchema = Type.Object(
  {
    CategoryProperties: Type.Optional(
      Type.Intersect([
        CategoryPropertiesSchema,
        Type.Any({
          description:
            'Provides you with the properties of the Call Analytics category you specified in your <code>GetCallAnalyticsCategory</code> request.',
        }),
      ]),
    ),
  },
  { ref: 'GetCallAnalyticsCategoryResponse' },
)

export type GetCallAnalyticsCategoryResponse = Static<typeof GetCallAnalyticsCategoryResponseSchema>

export const GetCallAnalyticsCategoryRequestSchema = Type.Object(
  {
    CategoryName: Type.Intersect([
      CategoryNameSchema,
      Type.Any({
        description:
          'The name of the Call Analytics category you want information about. Category names are case sensitive.',
      }),
    ]),
  },
  { ref: 'GetCallAnalyticsCategoryRequest' },
)

export type GetCallAnalyticsCategoryRequest = Static<typeof GetCallAnalyticsCategoryRequestSchema>

export const CallAnalyticsJobStatusSchema = Type.Union(
  [
    Type.Literal('QUEUED'),
    Type.Literal('IN_PROGRESS'),
    Type.Literal('FAILED'),
    Type.Literal('COMPLETED'),
  ],
  { ref: 'CallAnalyticsJobStatus' },
)

export type CallAnalyticsJobStatus = Static<typeof CallAnalyticsJobStatusSchema>

export const MediaSampleRateHertzSchema = Type.Integer({
  ref: 'MediaSampleRateHertz',
  minimum: 8000,
  maximum: 48000,
})

export type MediaSampleRateHertz = Static<typeof MediaSampleRateHertzSchema>

export const MediaFormatSchema = Type.Union(
  [
    Type.Literal('mp3'),
    Type.Literal('mp4'),
    Type.Literal('wav'),
    Type.Literal('flac'),
    Type.Literal('ogg'),
    Type.Literal('amr'),
    Type.Literal('webm'),
  ],
  { ref: 'MediaFormat' },
)

export type MediaFormat = Static<typeof MediaFormatSchema>

export const MediaSchema = Type.Object(
  {
    MediaFileUri: Type.Optional(
      Type.Intersect([
        UriSchema,
        Type.Any({
          description:
            "<p>The Amazon S3 location of the media file you want to transcribe. For example:</p> <ul> <li> <p> <code>s3://DOC-EXAMPLE-BUCKET/my-media-file.flac</code> </p> </li> <li> <p> <code>s3://DOC-EXAMPLE-BUCKET/media-files/my-media-file.flac</code> </p> </li> </ul> <p>Note that the Amazon S3 bucket that contains your input media must be located in the same Amazon Web Services Region where you're making your transcription request.</p>",
        }),
      ]),
    ),
    RedactedMediaFileUri: Type.Optional(
      Type.Intersect([
        UriSchema,
        Type.Any({
          description:
            "<p>The Amazon S3 location of the media file you want to redact. For example:</p> <ul> <li> <p> <code>s3://DOC-EXAMPLE-BUCKET/my-media-file.flac</code> </p> </li> <li> <p> <code>s3://DOC-EXAMPLE-BUCKET/media-files/my-media-file.flac</code> </p> </li> </ul> <p>Note that the Amazon S3 bucket that contains your input media must be located in the same Amazon Web Services Region where you're making your transcription request.</p> <important> <p> <code>RedactedMediaFileUri</code> produces a redacted audio file in addition to a redacted transcript. It is only supported for Call Analytics (<code>StartCallAnalyticsJob</code>) transcription requests.</p> </important>",
        }),
      ]),
    ),
  },
  {
    ref: 'Media',
    description:
      '<p>Describes the Amazon S3 location of the media file you want to use in your request.</p> <p>For information on supported media formats, refer to the <a href="https://docs.aws.amazon.com/APIReference/API_StartTranscriptionJob.html#transcribe-StartTranscriptionJob-request-MediaFormat">MediaFormat</a> parameter or the <a href="https://docs.aws.amazon.com/transcribe/latest/dg/how-input.html#how-input-audio">Media formats</a> section in the Amazon S3 Developer Guide.</p>',
  },
)

export type Media = Static<typeof MediaSchema>

export const TranscriptSchema = Type.Object(
  {
    TranscriptFileUri: Type.Optional(
      Type.Intersect([
        UriSchema,
        Type.Any({
          description:
            "<p>The Amazon S3 location of your transcript. You can use this URI to access or download your transcript.</p> <p>If you included <code>OutputBucketName</code> in your transcription job request, this is the URI of that bucket. If you also included <code>OutputKey</code> in your request, your output is located in the path you specified in your request.</p> <p>If you didn't include <code>OutputBucketName</code> in your transcription job request, your transcript is stored in a service-managed bucket, and <code>TranscriptFileUri</code> provides you with a temporary URI you can use for secure access to your transcript.</p> <note> <p>Temporary URIs for service-managed Amazon S3 buckets are only valid for 15 minutes. If you get an <code>AccesDenied</code> error, you can get a new temporary URI by running a <code>GetTranscriptionJob</code> or <code>ListTranscriptionJob</code> request.</p> </note>",
        }),
      ]),
    ),
    RedactedTranscriptFileUri: Type.Optional(
      Type.Intersect([
        UriSchema,
        Type.Any({
          description:
            "<p>The Amazon S3 location of your redacted transcript. You can use this URI to access or download your transcript.</p> <p>If you included <code>OutputBucketName</code> in your transcription job request, this is the URI of that bucket. If you also included <code>OutputKey</code> in your request, your output is located in the path you specified in your request.</p> <p>If you didn't include <code>OutputBucketName</code> in your transcription job request, your transcript is stored in a service-managed bucket, and <code>RedactedTranscriptFileUri</code> provides you with a temporary URI you can use for secure access to your transcript.</p> <note> <p>Temporary URIs for service-managed Amazon S3 buckets are only valid for 15 minutes. If you get an <code>AccesDenied</code> error, you can get a new temporary URI by running a <code>GetTranscriptionJob</code> or <code>ListTranscriptionJob</code> request.</p> </note>",
        }),
      ]),
    ),
  },
  {
    ref: 'Transcript',
    description: 'Provides you with the Amazon S3 URI you can use to access your transcript.',
  },
)

export type Transcript = Static<typeof TranscriptSchema>

export const IdentifiedLanguageScoreSchema = Type.Number({ ref: 'IdentifiedLanguageScore' })

export type IdentifiedLanguageScore = Static<typeof IdentifiedLanguageScoreSchema>

export const VocabularyFilterMethodSchema = Type.Union(
  [Type.Literal('remove'), Type.Literal('mask'), Type.Literal('tag')],
  { ref: 'VocabularyFilterMethod' },
)

export type VocabularyFilterMethod = Static<typeof VocabularyFilterMethodSchema>

export const RedactionTypeSchema = Type.Literal('PII', { ref: 'RedactionType' })

export type RedactionType = Static<typeof RedactionTypeSchema>

export const RedactionOutputSchema = Type.Union(
  [Type.Literal('redacted'), Type.Literal('redacted_and_unredacted')],
  { ref: 'RedactionOutput' },
)

export type RedactionOutput = Static<typeof RedactionOutputSchema>

export const PiiEntityTypeSchema = Type.Union(
  [
    Type.Literal('BANK_ACCOUNT_NUMBER'),
    Type.Literal('BANK_ROUTING'),
    Type.Literal('CREDIT_DEBIT_NUMBER'),
    Type.Literal('CREDIT_DEBIT_CVV'),
    Type.Literal('CREDIT_DEBIT_EXPIRY'),
    Type.Literal('PIN'),
    Type.Literal('EMAIL'),
    Type.Literal('ADDRESS'),
    Type.Literal('NAME'),
    Type.Literal('PHONE'),
    Type.Literal('SSN'),
    Type.Literal('ALL'),
  ],
  { ref: 'PiiEntityType' },
)

export type PiiEntityType = Static<typeof PiiEntityTypeSchema>

export const PiiEntityTypesSchema = Type.Array(PiiEntityTypeSchema, {
  ref: 'PiiEntityTypes',
  minItems: 0,
  maxItems: 11,
})

export type PiiEntityTypes = Static<typeof PiiEntityTypesSchema>

export const ContentRedactionSchema = Type.Object(
  {
    RedactionType: Type.Intersect([
      RedactionTypeSchema,
      Type.Any({
        description:
          'Specify the category of information you want to redact; <code>PII</code> (personally identifiable information) is the only valid value. You can use <code>PiiEntityTypes</code> to choose which types of PII you want to redact.',
      }),
    ]),
    RedactionOutput: Type.Intersect([
      RedactionOutputSchema,
      Type.Any({
        description:
          '<p>Specify if you want only a redacted transcript, or if you want a redacted and an unredacted transcript.</p> <p>When you choose <code>redacted</code> Amazon Transcribe creates only a redacted transcript.</p> <p>When you choose <code>redacted_and_unredacted</code> Amazon Transcribe creates a redacted and an unredacted transcript (as two separate files).</p>',
      }),
    ]),
    PiiEntityTypes: Type.Optional(
      Type.Intersect([
        PiiEntityTypesSchema,
        Type.Any({
          description:
            "Specify which types of personally identifiable information (PII) you want to redact in your transcript. You can include as many types as you'd like, or you can select <code>ALL</code>.",
        }),
      ]),
    ),
  },
  {
    ref: 'ContentRedaction',
    description:
      'Makes it possible to redact or flag specified personally identifiable information (PII) in your transcript. If you use <code>ContentRedaction</code>, you must also include the sub-parameters: <code>PiiEntityTypes</code>, <code>RedactionOutput</code>, and <code>RedactionType</code>.',
  },
)

export type ContentRedaction = Static<typeof ContentRedactionSchema>

export const LanguageOptionsSchema = Type.Array(LanguageCodeSchema, {
  ref: 'LanguageOptions',
  minItems: 1,
})

export type LanguageOptions = Static<typeof LanguageOptionsSchema>

export const LanguageIdSettingsSchema = Type.Object(
  {
    VocabularyName: Type.Optional(
      Type.Intersect([
        VocabularyNameSchema,
        Type.Any({
          description:
            "<p>The name of the custom vocabulary you want to use when processing your transcription job. Custom vocabulary names are case sensitive.</p> <p>The language of the specified custom vocabulary must match the language code that you specify in your transcription request. If the languages don't match, the custom vocabulary isn't applied. There are no errors or warnings associated with a language mismatch.</p>",
        }),
      ]),
    ),
    VocabularyFilterName: Type.Optional(
      Type.Intersect([
        VocabularyFilterNameSchema,
        Type.Any({
          description:
            "<p>The name of the custom vocabulary filter you want to use when processing your transcription job. Custom vocabulary filter names are case sensitive.</p> <p>The language of the specified custom vocabulary filter must match the language code that you specify in your transcription request. If the languages don't match, the custom vocabulary filter isn't applied. There are no errors or warnings associated with a language mismatch.</p> <p>Note that if you include <code>VocabularyFilterName</code> in your request, you must also include <code>VocabularyFilterMethod</code>.</p>",
        }),
      ]),
    ),
    LanguageModelName: Type.Optional(
      Type.Intersect([
        ModelNameSchema,
        Type.Any({
          description:
            "<p>The name of the custom language model you want to use when processing your transcription job. Note that custom language model names are case sensitive.</p> <p>The language of the specified custom language model must match the language code that you specify in your transcription request. If the languages don't match, the custom language model isn't applied. There are no errors or warnings associated with a language mismatch.</p>",
        }),
      ]),
    ),
  },
  {
    ref: 'LanguageIdSettings',
    description:
      "<p>If using automatic language identification in your request and you want to apply a custom language model, a custom vocabulary, or a custom vocabulary filter, include <code>LanguageIdSettings</code> with the relevant sub-parameters (<code>VocabularyName</code>, <code>LanguageModelName</code>, and <code>VocabularyFilterName</code>). Note that multi-language identification (<code>IdentifyMultipleLanguages</code>) doesn't support custom language models.</p> <p> <code>LanguageIdSettings</code> supports two to five language codes. Each language code you include can have an associated custom language model, custom vocabulary, and custom vocabulary filter. The language codes that you specify must match the languages of the associated custom language models, custom vocabularies, and custom vocabulary filters.</p> <p>It's recommended that you include <code>LanguageOptions</code> when using <code>LanguageIdSettings</code> to ensure that the correct language dialect is identified. For example, if you specify a custom vocabulary that is in <code>en-US</code> but Amazon Transcribe determines that the language spoken in your media is <code>en-AU</code>, your custom vocabulary <i>is not</i> applied to your transcription. If you include <code>LanguageOptions</code> and include <code>en-US</code> as the only English language dialect, your custom vocabulary <i>is</i> applied to your transcription.</p> <p>If you want to include a custom language model with your request but <b>do not</b> want to use automatic language identification, use instead the <code/> parameter with the <code>LanguageModelName</code> sub-parameter. If you want to include a custom vocabulary or a custom vocabulary filter (or both) with your request but <b>do not</b> want to use automatic language identification, use instead the <code/> parameter with the <code>VocabularyName</code> or <code>VocabularyFilterName</code> (or both) sub-parameter.</p>",
  },
)

export type LanguageIdSettings = Static<typeof LanguageIdSettingsSchema>

export const LanguageIdSettingsMapSchema = Type.Record(Type.String(), LanguageIdSettingsSchema, {
  ref: 'LanguageIdSettingsMap',
  minProperties: 1,
  maxProperties: 5,
})

export type LanguageIdSettingsMap = Static<typeof LanguageIdSettingsMapSchema>

export const CallAnalyticsJobSettingsSchema = Type.Object(
  {
    VocabularyName: Type.Optional(
      Type.Intersect([
        VocabularyNameSchema,
        Type.Any({
          description:
            'The name of the custom vocabulary you want to include in your Call Analytics transcription request. Custom vocabulary names are case sensitive.',
        }),
      ]),
    ),
    VocabularyFilterName: Type.Optional(
      Type.Intersect([
        VocabularyFilterNameSchema,
        Type.Any({
          description:
            '<p>The name of the custom vocabulary filter you want to include in your Call Analytics transcription request. Custom vocabulary filter names are case sensitive.</p> <p>Note that if you include <code>VocabularyFilterName</code> in your request, you must also include <code>VocabularyFilterMethod</code>.</p>',
        }),
      ]),
    ),
    VocabularyFilterMethod: Type.Optional(
      Type.Intersect([
        VocabularyFilterMethodSchema,
        Type.Any({
          description:
            '<p>Specify how you want your custom vocabulary filter applied to your transcript.</p> <p>To replace words with <code>***</code>, choose <code>mask</code>.</p> <p>To delete words, choose <code>remove</code>.</p> <p>To flag words without changing them, choose <code>tag</code>.</p>',
        }),
      ]),
    ),
    LanguageModelName: Type.Optional(
      Type.Intersect([
        ModelNameSchema,
        Type.Any({
          description:
            "<p>The name of the custom language model you want to use when processing your Call Analytics job. Note that custom language model names are case sensitive.</p> <p>The language of the specified custom language model must match the language code that you specify in your transcription request. If the languages don't match, the custom language model isn't applied. There are no errors or warnings associated with a language mismatch.</p>",
        }),
      ]),
    ),
    ContentRedaction: Type.Optional(ContentRedactionSchema),
    LanguageOptions: Type.Optional(
      Type.Intersect([
        LanguageOptionsSchema,
        Type.Any({
          description:
            '<p>You can specify two or more language codes that represent the languages you think may be present in your media. Including more than five is not recommended. If you\'re unsure what languages are present, do not include this parameter.</p> <p>Including language options can improve the accuracy of language identification.</p> <p>For a list of languages supported with Call Analytics, refer to the <a href="https://docs.aws.amazon.com/transcribe/latest/dg/supported-languages.html">Supported languages</a> table.</p> <p>To transcribe speech in Modern Standard Arabic (<code>ar-SA</code>), your media file must be encoded at a sample rate of 16,000 Hz or higher.</p>',
        }),
      ]),
    ),
    LanguageIdSettings: Type.Optional(
      Type.Intersect([
        LanguageIdSettingsMapSchema,
        Type.Any({
          description:
            '<p>If using automatic language identification in your request and you want to apply a custom language model, a custom vocabulary, or a custom vocabulary filter, include <code>LanguageIdSettings</code> with the relevant sub-parameters (<code>VocabularyName</code>, <code>LanguageModelName</code>, and <code>VocabularyFilterName</code>).</p> <p> <code>LanguageIdSettings</code> supports two to five language codes. Each language code you include can have an associated custom language model, custom vocabulary, and custom vocabulary filter. The language codes that you specify must match the languages of the associated custom language models, custom vocabularies, and custom vocabulary filters.</p> <p>It\'s recommended that you include <code>LanguageOptions</code> when using <code>LanguageIdSettings</code> to ensure that the correct language dialect is identified. For example, if you specify a custom vocabulary that is in <code>en-US</code> but Amazon Transcribe determines that the language spoken in your media is <code>en-AU</code>, your custom vocabulary <i>is not</i> applied to your transcription. If you include <code>LanguageOptions</code> and include <code>en-US</code> as the only English language dialect, your custom vocabulary <i>is</i> applied to your transcription.</p> <p>If you want to include a custom language model, custom vocabulary, or custom vocabulary filter with your request but <b>do not</b> want to use automatic language identification, use instead the <code/> parameter with the <code>LanguageModelName</code>, <code>VocabularyName</code>, or <code>VocabularyFilterName</code> sub-parameters.</p> <p>For a list of languages supported with Call Analytics, refer to <a href="https://docs.aws.amazon.com/transcribe/latest/dg/supported-languages.html">Supported languages and language-specific features</a>.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'CallAnalyticsJobSettings',
    description:
      'Provides additional optional settings for your request, including content redaction, automatic language identification; allows you to apply custom language models, custom vocabulary filters, and custom vocabularies.',
  },
)

export type CallAnalyticsJobSettings = Static<typeof CallAnalyticsJobSettingsSchema>

export const ChannelIdSchema = Type.Integer({ ref: 'ChannelId', minimum: 0, maximum: 1 })

export type ChannelId = Static<typeof ChannelIdSchema>

export const ChannelDefinitionSchema = Type.Object(
  {
    ChannelId: Type.Optional(
      Type.Intersect([
        ChannelIdSchema,
        Type.Any({ description: 'Specify the audio channel you want to define.' }),
      ]),
    ),
    ParticipantRole: Type.Optional(
      Type.Intersect([
        ParticipantRoleSchema,
        Type.Any({
          description:
            'Specify the speaker you want to define. Omitting this parameter is equivalent to specifying both participants.',
        }),
      ]),
    ),
  },
  {
    ref: 'ChannelDefinition',
    description:
      "Makes it possible to specify which speaker is on which channel. For example, if your agent is the first participant to speak, you would set <code>ChannelId</code> to <code>0</code> (to indicate the first channel) and <code>ParticipantRole</code> to <code>AGENT</code> (to indicate that it's the agent speaking).",
  },
)

export type ChannelDefinition = Static<typeof ChannelDefinitionSchema>

export const ChannelDefinitionsSchema = Type.Array(ChannelDefinitionSchema, {
  ref: 'ChannelDefinitions',
  minItems: 2,
  maxItems: 2,
})

export type ChannelDefinitions = Static<typeof ChannelDefinitionsSchema>

export const CallAnalyticsJobSchema = Type.Object(
  {
    CallAnalyticsJobName: Type.Optional(
      Type.Intersect([
        CallAnalyticsJobNameSchema,
        Type.Any({
          description:
            'The name of the Call Analytics job. Job names are case sensitive and must be unique within an Amazon Web Services account.',
        }),
      ]),
    ),
    CallAnalyticsJobStatus: Type.Optional(
      Type.Intersect([
        CallAnalyticsJobStatusSchema,
        Type.Any({
          description:
            '<p>Provides the status of the specified Call Analytics job.</p> <p>If the status is <code>COMPLETED</code>, the job is finished and you can find the results at the location specified in <code>TranscriptFileUri</code> (or <code>RedactedTranscriptFileUri</code>, if you requested transcript redaction). If the status is <code>FAILED</code>, <code>FailureReason</code> provides details on why your transcription job failed.</p>',
        }),
      ]),
    ),
    LanguageCode: Type.Optional(
      Type.Intersect([
        LanguageCodeSchema,
        Type.Any({
          description:
            '<p>The language code used to create your Call Analytics job. For a list of supported languages and their associated language codes, refer to the <a href="https://docs.aws.amazon.com/transcribe/latest/dg/supported-languages.html">Supported languages</a> table.</p> <p>If you don\'t know the language spoken in your media file, you can omit this field and let Amazon Transcribe automatically identify the language of your media. To improve the accuracy of language identification, you can include several language codes and Amazon Transcribe chooses the closest match for your transcription.</p>',
        }),
      ]),
    ),
    MediaSampleRateHertz: Type.Optional(
      Type.Intersect([
        MediaSampleRateHertzSchema,
        Type.Any({
          description: 'The sample rate, in hertz, of the audio track in your input media file.',
        }),
      ]),
    ),
    MediaFormat: Type.Optional(
      Type.Intersect([
        MediaFormatSchema,
        Type.Any({ description: 'The format of the input media file.' }),
      ]),
    ),
    Media: Type.Optional(
      Type.Intersect([
        MediaSchema,
        Type.Any({
          description:
            'Provides the Amazon S3 location of the media file you used in your Call Analytics request.',
        }),
      ]),
    ),
    Transcript: Type.Optional(TranscriptSchema),
    StartTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description:
            "<p>The date and time the specified Call Analytics job began processing.</p> <p>Timestamps are in the format <code>YYYY-MM-DD'T'HH:MM:SS.SSSSSS-UTC</code>. For example, <code>2022-05-04T12:32:58.789000-07:00</code> represents a transcription job that started processing at 12:32 PM UTC-7 on May 4, 2022.</p>",
        }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description:
            "<p>The date and time the specified Call Analytics job request was made.</p> <p>Timestamps are in the format <code>YYYY-MM-DD'T'HH:MM:SS.SSSSSS-UTC</code>. For example, <code>2022-05-04T12:32:58.761000-07:00</code> represents a transcription job that started processing at 12:32 PM UTC-7 on May 4, 2022.</p>",
        }),
      ]),
    ),
    CompletionTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description:
            "<p>The date and time the specified Call Analytics job finished processing.</p> <p>Timestamps are in the format <code>YYYY-MM-DD'T'HH:MM:SS.SSSSSS-UTC</code>. For example, <code>2022-05-04T12:33:13.922000-07:00</code> represents a transcription job that started processing at 12:33 PM UTC-7 on May 4, 2022.</p>",
        }),
      ]),
    ),
    FailureReason: Type.Optional(
      Type.Intersect([
        FailureReasonSchema,
        Type.Any({
          description:
            '<p>If <code>CallAnalyticsJobStatus</code> is <code>FAILED</code>, <code>FailureReason</code> contains information about why the Call Analytics job request failed.</p> <p>The <code>FailureReason</code> field contains one of the following values:</p> <ul> <li> <p> <code>Unsupported media format</code>.</p> <p>The media format specified in <code>MediaFormat</code> isn\'t valid. Refer to <b>MediaFormat</b> for a list of supported formats.</p> </li> <li> <p> <code>The media format provided does not match the detected media format</code>.</p> <p>The media format specified in <code>MediaFormat</code> doesn\'t match the format of the input file. Check the media format of your media file and correct the specified value.</p> </li> <li> <p> <code>Invalid sample rate for audio file</code>.</p> <p>The sample rate specified in <code>MediaSampleRateHertz</code> isn\'t valid. The sample rate must be between 8,000 and 48,000 hertz.</p> </li> <li> <p> <code>The sample rate provided does not match the detected sample rate</code>.</p> <p>The sample rate specified in <code>MediaSampleRateHertz</code> doesn\'t match the sample rate detected in your input media file. Check the sample rate of your media file and correct the specified value.</p> </li> <li> <p> <code>Invalid file size: file size too large</code>.</p> <p>The size of your media file is larger than what Amazon Transcribe can process. For more information, refer to <a href="https://docs.aws.amazon.com/transcribe/latest/dg/limits-guidelines.html#limits">Guidelines and quotas</a>.</p> </li> <li> <p> <code>Invalid number of channels: number of channels too large</code>.</p> <p>Your audio contains more channels than Amazon Transcribe is able to process. For more information, refer to <a href="https://docs.aws.amazon.com/transcribe/latest/dg/limits-guidelines.html#limits">Guidelines and quotas</a>.</p> </li> </ul>',
        }),
      ]),
    ),
    DataAccessRoleArn: Type.Optional(
      Type.Intersect([
        DataAccessRoleArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) you included in your request.' }),
      ]),
    ),
    IdentifiedLanguageScore: Type.Optional(
      Type.Intersect([
        IdentifiedLanguageScoreSchema,
        Type.Any({
          description:
            '<p>The confidence score associated with the language identified in your media file.</p> <p>Confidence scores are values between 0 and 1; a larger value indicates a higher probability that the identified language correctly matches the language spoken in your media.</p>',
        }),
      ]),
    ),
    Settings: Type.Optional(
      Type.Intersect([
        CallAnalyticsJobSettingsSchema,
        Type.Any({
          description:
            'Provides information on any additional settings that were included in your request. Additional settings include content redaction and language identification settings.',
        }),
      ]),
    ),
    ChannelDefinitions: Type.Optional(
      Type.Intersect([
        ChannelDefinitionsSchema,
        Type.Any({ description: 'Indicates which speaker is on which channel.' }),
      ]),
    ),
  },
  {
    ref: 'CallAnalyticsJob',
    description:
      "<p>Provides detailed information about a Call Analytics job.</p> <p>To view the job's status, refer to <code>CallAnalyticsJobStatus</code>. If the status is <code>COMPLETED</code>, the job is finished. You can find your completed transcript at the URI specified in <code>TranscriptFileUri</code>. If the status is <code>FAILED</code>, <code>FailureReason</code> provides details on why your transcription job failed.</p> <p>If you enabled personally identifiable information (PII) redaction, the redacted transcript appears at the location specified in <code>RedactedTranscriptFileUri</code>.</p> <p>If you chose to redact the audio in your media file, you can find your redacted media file at the location specified in the <code>RedactedMediaFileUri</code> field of your response.</p>",
  },
)

export type CallAnalyticsJob = Static<typeof CallAnalyticsJobSchema>

export const GetCallAnalyticsJobResponseSchema = Type.Object(
  {
    CallAnalyticsJob: Type.Optional(
      Type.Intersect([
        CallAnalyticsJobSchema,
        Type.Any({
          description:
            'Provides detailed information about the specified Call Analytics job, including job status and, if applicable, failure reason.',
        }),
      ]),
    ),
  },
  { ref: 'GetCallAnalyticsJobResponse' },
)

export type GetCallAnalyticsJobResponse = Static<typeof GetCallAnalyticsJobResponseSchema>

export const GetCallAnalyticsJobRequestSchema = Type.Object(
  {
    CallAnalyticsJobName: Type.Intersect([
      CallAnalyticsJobNameSchema,
      Type.Any({
        description:
          'The name of the Call Analytics job you want information about. Job names are case sensitive.',
      }),
    ]),
  },
  { ref: 'GetCallAnalyticsJobRequest' },
)

export type GetCallAnalyticsJobRequest = Static<typeof GetCallAnalyticsJobRequestSchema>

export const TranscriptionJobStatusSchema = Type.Union(
  [
    Type.Literal('QUEUED'),
    Type.Literal('IN_PROGRESS'),
    Type.Literal('FAILED'),
    Type.Literal('COMPLETED'),
  ],
  { ref: 'TranscriptionJobStatus' },
)

export type TranscriptionJobStatus = Static<typeof TranscriptionJobStatusSchema>

export const MedicalMediaSampleRateHertzSchema = Type.Integer({
  ref: 'MedicalMediaSampleRateHertz',
  minimum: 16000,
  maximum: 48000,
})

export type MedicalMediaSampleRateHertz = Static<typeof MedicalMediaSampleRateHertzSchema>

export const MedicalTranscriptSchema = Type.Object(
  {
    TranscriptFileUri: Type.Optional(
      Type.Intersect([
        UriSchema,
        Type.Any({
          description:
            '<p>The Amazon S3 location of your transcript. You can use this URI to access or download your transcript.</p> <p>Note that this is the Amazon S3 location you specified in your request using the <code>OutputBucketName</code> parameter.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'MedicalTranscript',
    description: 'Provides you with the Amazon S3 URI you can use to access your transcript.',
  },
)

export type MedicalTranscript = Static<typeof MedicalTranscriptSchema>

export const MaxSpeakersSchema = Type.Integer({ ref: 'MaxSpeakers', minimum: 2, maximum: 10 })

export type MaxSpeakers = Static<typeof MaxSpeakersSchema>

export const MaxAlternativesSchema = Type.Integer({
  ref: 'MaxAlternatives',
  minimum: 2,
  maximum: 10,
})

export type MaxAlternatives = Static<typeof MaxAlternativesSchema>

export const MedicalTranscriptionSettingSchema = Type.Object(
  {
    ShowSpeakerLabels: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>Enables speaker partitioning (diarization) in your transcription output. Speaker partitioning labels the speech from individual speakers in your media file.</p> <p>If you enable <code>ShowSpeakerLabels</code> in your request, you must also include <code>MaxSpeakerLabels</code>.</p> <p>You can\'t include <code>ShowSpeakerLabels</code> and <code>ChannelIdentification</code> in the same request. Including both parameters returns a <code>BadRequestException</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/transcribe/latest/dg/diarization.html">Partitioning speakers (diarization)</a>.</p>',
        }),
      ]),
    ),
    MaxSpeakerLabels: Type.Optional(
      Type.Intersect([
        MaxSpeakersSchema,
        Type.Any({
          description:
            '<p>Specify the maximum number of speakers you want to partition in your media.</p> <p>Note that if your media contains more speakers than the specified number, multiple speakers are treated as a single speaker.</p> <p>If you specify the <code>MaxSpeakerLabels</code> field, you must set the <code>ShowSpeakerLabels</code> field to true.</p>',
        }),
      ]),
    ),
    ChannelIdentification: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>Enables channel identification in multi-channel audio.</p> <p>Channel identification transcribes the audio on each channel independently, then appends the output for each channel into one transcript.</p> <p>If you have multi-channel audio and do not enable channel identification, your audio is transcribed in a continuous manner and your transcript does not separate the speech by channel.</p> <p>You can\'t include both <code>ShowSpeakerLabels</code> and <code>ChannelIdentification</code> in the same request. Including both parameters returns a <code>BadRequestException</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/transcribe/latest/dg/channel-id.html">Transcribing multi-channel audio</a>.</p>',
        }),
      ]),
    ),
    ShowAlternatives: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>To include alternative transcriptions within your transcription output, include <code>ShowAlternatives</code> in your transcription request.</p> <p>If you include <code>ShowAlternatives</code>, you must also include <code>MaxAlternatives</code>, which is the maximum number of alternative transcriptions you want Amazon Transcribe Medical to generate.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/transcribe/latest/dg/how-alternatives.html">Alternative transcriptions</a>.</p>',
        }),
      ]),
    ),
    MaxAlternatives: Type.Optional(
      Type.Intersect([
        MaxAlternativesSchema,
        Type.Any({
          description:
            '<p>Indicate the maximum number of alternative transcriptions you want Amazon Transcribe Medical to include in your transcript.</p> <p>If you select a number greater than the number of alternative transcriptions generated by Amazon Transcribe Medical, only the actual number of alternative transcriptions are included.</p> <p>If you include <code>MaxAlternatives</code> in your request, you must also include <code>ShowAlternatives</code> with a value of <code>true</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/transcribe/latest/dg/how-alternatives.html">Alternative transcriptions</a>.</p>',
        }),
      ]),
    ),
    VocabularyName: Type.Optional(
      Type.Intersect([
        VocabularyNameSchema,
        Type.Any({
          description:
            "<p>The name of the custom vocabulary you want to use when processing your medical transcription job. Custom vocabulary names are case sensitive.</p> <p>The language of the specified custom vocabulary must match the language code that you specify in your transcription request. If the languages don't match, the custom vocabulary isn't applied. There are no errors or warnings associated with a language mismatch. US English (<code>en-US</code>) is the only valid language for Amazon Transcribe Medical.</p>",
        }),
      ]),
    ),
  },
  {
    ref: 'MedicalTranscriptionSetting',
    description:
      'Allows additional optional settings in your request, including channel identification, alternative transcriptions, and speaker partitioning. You can use that to apply custom vocabularies to your medical transcription job.',
  },
)

export type MedicalTranscriptionSetting = Static<typeof MedicalTranscriptionSettingSchema>

export const MedicalContentIdentificationTypeSchema = Type.Literal('PHI', {
  ref: 'MedicalContentIdentificationType',
})

export type MedicalContentIdentificationType = Static<typeof MedicalContentIdentificationTypeSchema>

export const SpecialtySchema = Type.Literal('PRIMARYCARE', { ref: 'Specialty' })

export type Specialty = Static<typeof SpecialtySchema>

export const TypeSchema = Type.Union([Type.Literal('CONVERSATION'), Type.Literal('DICTATION')], {
  ref: 'Type',
})

export type TypeType = Static<typeof TypeSchema>

export const MedicalTranscriptionJobSchema = Type.Object(
  {
    MedicalTranscriptionJobName: Type.Optional(
      Type.Intersect([
        TranscriptionJobNameSchema,
        Type.Any({
          description:
            'The name of the medical transcription job. Job names are case sensitive and must be unique within an Amazon Web Services account.',
        }),
      ]),
    ),
    TranscriptionJobStatus: Type.Optional(
      Type.Intersect([
        TranscriptionJobStatusSchema,
        Type.Any({
          description:
            '<p>Provides the status of the specified medical transcription job.</p> <p>If the status is <code>COMPLETED</code>, the job is finished and you can find the results at the location specified in <code>TranscriptFileUri</code>. If the status is <code>FAILED</code>, <code>FailureReason</code> provides details on why your transcription job failed.</p>',
        }),
      ]),
    ),
    LanguageCode: Type.Optional(
      Type.Intersect([
        LanguageCodeSchema,
        Type.Any({
          description:
            'The language code used to create your medical transcription job. US English (<code>en-US</code>) is the only supported language for medical transcriptions.',
        }),
      ]),
    ),
    MediaSampleRateHertz: Type.Optional(
      Type.Intersect([
        MedicalMediaSampleRateHertzSchema,
        Type.Any({
          description: 'The sample rate, in hertz, of the audio track in your input media file.',
        }),
      ]),
    ),
    MediaFormat: Type.Optional(
      Type.Intersect([
        MediaFormatSchema,
        Type.Any({ description: 'The format of the input media file.' }),
      ]),
    ),
    Media: Type.Optional(MediaSchema),
    Transcript: Type.Optional(
      Type.Intersect([
        MedicalTranscriptSchema,
        Type.Any({
          description: 'Provides you with the Amazon S3 URI you can use to access your transcript.',
        }),
      ]),
    ),
    StartTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description:
            "<p>The date and time the specified medical transcription job began processing.</p> <p>Timestamps are in the format <code>YYYY-MM-DD'T'HH:MM:SS.SSSSSS-UTC</code>. For example, <code>2022-05-04T12:32:58.789000-07:00</code> represents a transcription job that started processing at 12:32 PM UTC-7 on May 4, 2022.</p>",
        }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description:
            "<p>The date and time the specified medical transcription job request was made.</p> <p>Timestamps are in the format <code>YYYY-MM-DD'T'HH:MM:SS.SSSSSS-UTC</code>. For example, <code>2022-05-04T12:32:58.761000-07:00</code> represents a transcription job that started processing at 12:32 PM UTC-7 on May 4, 2022.</p>",
        }),
      ]),
    ),
    CompletionTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description:
            "<p>The date and time the specified medical transcription job finished processing.</p> <p>Timestamps are in the format <code>YYYY-MM-DD'T'HH:MM:SS.SSSSSS-UTC</code>. For example, <code>2022-05-04T12:33:13.922000-07:00</code> represents a transcription job that started processing at 12:33 PM UTC-7 on May 4, 2022.</p>",
        }),
      ]),
    ),
    FailureReason: Type.Optional(
      Type.Intersect([
        FailureReasonSchema,
        Type.Any({
          description:
            '<p>If <code>TranscriptionJobStatus</code> is <code>FAILED</code>, <code>FailureReason</code> contains information about why the transcription job request failed.</p> <p>The <code>FailureReason</code> field contains one of the following values:</p> <ul> <li> <p> <code>Unsupported media format</code>.</p> <p>The media format specified in <code>MediaFormat</code> isn\'t valid. Refer to <b>MediaFormat</b> for a list of supported formats.</p> </li> <li> <p> <code>The media format provided does not match the detected media format</code>.</p> <p>The media format specified in <code>MediaFormat</code> doesn\'t match the format of the input file. Check the media format of your media file and correct the specified value.</p> </li> <li> <p> <code>Invalid sample rate for audio file</code>.</p> <p>The sample rate specified in <code>MediaSampleRateHertz</code> isn\'t valid. The sample rate must be between 16,000 and 48,000 hertz.</p> </li> <li> <p> <code>The sample rate provided does not match the detected sample rate</code>.</p> <p>The sample rate specified in <code>MediaSampleRateHertz</code> doesn\'t match the sample rate detected in your input media file. Check the sample rate of your media file and correct the specified value.</p> </li> <li> <p> <code>Invalid file size: file size too large</code>.</p> <p>The size of your media file is larger than what Amazon Transcribe can process. For more information, refer to <a href="https://docs.aws.amazon.com/transcribe/latest/dg/limits-guidelines.html#limits">Guidelines and quotas</a>.</p> </li> <li> <p> <code>Invalid number of channels: number of channels too large</code>.</p> <p>Your audio contains more channels than Amazon Transcribe is able to process. For more information, refer to <a href="https://docs.aws.amazon.com/transcribe/latest/dg/limits-guidelines.html#limits">Guidelines and quotas</a>.</p> </li> </ul>',
        }),
      ]),
    ),
    Settings: Type.Optional(
      Type.Intersect([
        MedicalTranscriptionSettingSchema,
        Type.Any({
          description:
            'Provides information on any additional settings that were included in your request. Additional settings include channel identification, alternative transcriptions, speaker partitioning, custom vocabularies, and custom vocabulary filters.',
        }),
      ]),
    ),
    ContentIdentificationType: Type.Optional(
      Type.Intersect([
        MedicalContentIdentificationTypeSchema,
        Type.Any({
          description:
            'Indicates whether content identification was enabled for your transcription request.',
        }),
      ]),
    ),
    Specialty: Type.Optional(
      Type.Intersect([
        SpecialtySchema,
        Type.Any({ description: 'Describes the medical specialty represented in your media.' }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        TypeSchema,
        Type.Any({
          description:
            'Indicates whether the input media is a dictation or a conversation, as specified in the <code>StartMedicalTranscriptionJob</code> request.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'The tags, each in the form of a key:value pair, assigned to the specified medical transcription job.',
        }),
      ]),
    ),
  },
  {
    ref: 'MedicalTranscriptionJob',
    description:
      '<p>Provides detailed information about a medical transcription job.</p> <p>To view the status of the specified medical transcription job, check the <code>TranscriptionJobStatus</code> field. If the status is <code>COMPLETED</code>, the job is finished and you can find the results at the location specified in <code>TranscriptFileUri</code>. If the status is <code>FAILED</code>, <code>FailureReason</code> provides details on why your transcription job failed.</p>',
  },
)

export type MedicalTranscriptionJob = Static<typeof MedicalTranscriptionJobSchema>

export const GetMedicalTranscriptionJobResponseSchema = Type.Object(
  {
    MedicalTranscriptionJob: Type.Optional(
      Type.Intersect([
        MedicalTranscriptionJobSchema,
        Type.Any({
          description:
            'Provides detailed information about the specified medical transcription job, including job status and, if applicable, failure reason.',
        }),
      ]),
    ),
  },
  { ref: 'GetMedicalTranscriptionJobResponse' },
)

export type GetMedicalTranscriptionJobResponse = Static<
  typeof GetMedicalTranscriptionJobResponseSchema
>

export const GetMedicalTranscriptionJobRequestSchema = Type.Object(
  {
    MedicalTranscriptionJobName: Type.Intersect([
      TranscriptionJobNameSchema,
      Type.Any({
        description:
          'The name of the medical transcription job you want information about. Job names are case sensitive.',
      }),
    ]),
  },
  { ref: 'GetMedicalTranscriptionJobRequest' },
)

export type GetMedicalTranscriptionJobRequest = Static<
  typeof GetMedicalTranscriptionJobRequestSchema
>

export const GetMedicalVocabularyResponseSchema = Type.Object(
  {
    VocabularyName: Type.Optional(
      Type.Intersect([
        VocabularyNameSchema,
        Type.Any({
          description: 'The name of the custom medical vocabulary you requested information about.',
        }),
      ]),
    ),
    LanguageCode: Type.Optional(
      Type.Intersect([
        LanguageCodeSchema,
        Type.Any({
          description:
            'The language code you selected for your custom medical vocabulary. US English (<code>en-US</code>) is the only language supported with Amazon Transcribe Medical.',
        }),
      ]),
    ),
    VocabularyState: Type.Optional(
      Type.Intersect([
        VocabularyStateSchema,
        Type.Any({
          description:
            'The processing state of your custom medical vocabulary. If the state is <code>READY</code>, you can use the custom vocabulary in a <code>StartMedicalTranscriptionJob</code> request.',
        }),
      ]),
    ),
    LastModifiedTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description:
            "<p>The date and time the specified custom medical vocabulary was last modified.</p> <p>Timestamps are in the format <code>YYYY-MM-DD'T'HH:MM:SS.SSSSSS-UTC</code>. For example, <code>2022-05-04T12:32:58.761000-07:00</code> represents 12:32 PM UTC-7 on May 4, 2022.</p>",
        }),
      ]),
    ),
    FailureReason: Type.Optional(
      Type.Intersect([
        FailureReasonSchema,
        Type.Any({
          description:
            'If <code>VocabularyState</code> is <code>FAILED</code>, <code>FailureReason</code> contains information about why the custom medical vocabulary request failed. See also: <a href="https://docs.aws.amazon.com/transcribe/latest/APIReference/CommonErrors.html">Common Errors</a>.',
        }),
      ]),
    ),
    DownloadUri: Type.Optional(
      Type.Intersect([
        UriSchema,
        Type.Any({
          description:
            'The S3 location where the specified custom medical vocabulary is stored; use this URI to view or download the custom vocabulary.',
        }),
      ]),
    ),
  },
  { ref: 'GetMedicalVocabularyResponse' },
)

export type GetMedicalVocabularyResponse = Static<typeof GetMedicalVocabularyResponseSchema>

export const GetMedicalVocabularyRequestSchema = Type.Object(
  {
    VocabularyName: Type.Intersect([
      VocabularyNameSchema,
      Type.Any({
        description:
          'The name of the custom medical vocabulary you want information about. Custom medical vocabulary names are case sensitive.',
      }),
    ]),
  },
  { ref: 'GetMedicalVocabularyRequest' },
)

export type GetMedicalVocabularyRequest = Static<typeof GetMedicalVocabularyRequestSchema>

export const SettingsSchema = Type.Object(
  {
    VocabularyName: Type.Optional(
      Type.Intersect([
        VocabularyNameSchema,
        Type.Any({
          description:
            'The name of the custom vocabulary you want to use in your transcription job request. This name is case sensitive, cannot contain spaces, and must be unique within an Amazon Web Services account.',
        }),
      ]),
    ),
    ShowSpeakerLabels: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>Enables speaker partitioning (diarization) in your transcription output. Speaker partitioning labels the speech from individual speakers in your media file.</p> <p>If you enable <code>ShowSpeakerLabels</code> in your request, you must also include <code>MaxSpeakerLabels</code>.</p> <p>You can\'t include both <code>ShowSpeakerLabels</code> and <code>ChannelIdentification</code> in the same request. Including both parameters returns a <code>BadRequestException</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/transcribe/latest/dg/diarization.html">Partitioning speakers (diarization)</a>.</p>',
        }),
      ]),
    ),
    MaxSpeakerLabels: Type.Optional(
      Type.Intersect([
        MaxSpeakersSchema,
        Type.Any({
          description:
            '<p>Specify the maximum number of speakers you want to partition in your media.</p> <p>Note that if your media contains more speakers than the specified number, multiple speakers are treated as a single speaker.</p> <p>If you specify the <code>MaxSpeakerLabels</code> field, you must set the <code>ShowSpeakerLabels</code> field to true.</p>',
        }),
      ]),
    ),
    ChannelIdentification: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>Enables channel identification in multi-channel audio.</p> <p>Channel identification transcribes the audio on each channel independently, then appends the output for each channel into one transcript.</p> <p>You can\'t include both <code>ShowSpeakerLabels</code> and <code>ChannelIdentification</code> in the same request. Including both parameters returns a <code>BadRequestException</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/transcribe/latest/dg/channel-id.html">Transcribing multi-channel audio</a>.</p>',
        }),
      ]),
    ),
    ShowAlternatives: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>To include alternative transcriptions within your transcription output, include <code>ShowAlternatives</code> in your transcription request.</p> <p>If you have multi-channel audio and do not enable channel identification, your audio is transcribed in a continuous manner and your transcript does not separate the speech by channel.</p> <p>If you include <code>ShowAlternatives</code>, you must also include <code>MaxAlternatives</code>, which is the maximum number of alternative transcriptions you want Amazon Transcribe to generate.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/transcribe/latest/dg/how-alternatives.html">Alternative transcriptions</a>.</p>',
        }),
      ]),
    ),
    MaxAlternatives: Type.Optional(
      Type.Intersect([
        MaxAlternativesSchema,
        Type.Any({
          description:
            '<p>Indicate the maximum number of alternative transcriptions you want Amazon Transcribe to include in your transcript.</p> <p>If you select a number greater than the number of alternative transcriptions generated by Amazon Transcribe, only the actual number of alternative transcriptions are included.</p> <p>If you include <code>MaxAlternatives</code> in your request, you must also include <code>ShowAlternatives</code> with a value of <code>true</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/transcribe/latest/dg/how-alternatives.html">Alternative transcriptions</a>.</p>',
        }),
      ]),
    ),
    VocabularyFilterName: Type.Optional(
      Type.Intersect([
        VocabularyFilterNameSchema,
        Type.Any({
          description:
            '<p>The name of the custom vocabulary filter you want to use in your transcription job request. This name is case sensitive, cannot contain spaces, and must be unique within an Amazon Web Services account.</p> <p>Note that if you include <code>VocabularyFilterName</code> in your request, you must also include <code>VocabularyFilterMethod</code>.</p>',
        }),
      ]),
    ),
    VocabularyFilterMethod: Type.Optional(
      Type.Intersect([
        VocabularyFilterMethodSchema,
        Type.Any({
          description:
            '<p>Specify how you want your custom vocabulary filter applied to your transcript.</p> <p>To replace words with <code>***</code>, choose <code>mask</code>.</p> <p>To delete words, choose <code>remove</code>.</p> <p>To flag words without changing them, choose <code>tag</code>.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'Settings',
    description:
      'Allows additional optional settings in your request, including channel identification, alternative transcriptions, and speaker partitioning. You can use that to apply custom vocabularies to your transcription job.',
  },
)

export type Settings = Static<typeof SettingsSchema>

export const ModelSettingsSchema = Type.Object(
  {
    LanguageModelName: Type.Optional(
      Type.Intersect([
        ModelNameSchema,
        Type.Any({
          description:
            "<p>The name of the custom language model you want to use when processing your transcription job. Note that custom language model names are case sensitive.</p> <p>The language of the specified custom language model must match the language code that you specify in your transcription request. If the languages don't match, the custom language model isn't applied. There are no errors or warnings associated with a language mismatch.</p>",
        }),
      ]),
    ),
  },
  {
    ref: 'ModelSettings',
    description:
      "<p>Provides the name of the custom language model that was included in the specified transcription job.</p> <p>Only use <code>ModelSettings</code> with the <code>LanguageModelName</code> sub-parameter if you're <b>not</b> using automatic language identification (<code/>). If using <code>LanguageIdSettings</code> in your request, this parameter contains a <code>LanguageModelName</code> sub-parameter.</p>",
  },
)

export type ModelSettings = Static<typeof ModelSettingsSchema>

export const JobExecutionSettingsSchema = Type.Object(
  {
    AllowDeferredExecution: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>Makes it possible to enable job queuing when your concurrent request limit is exceeded. When <code>AllowDeferredExecution</code> is set to <code>true</code>, transcription job requests are placed in a queue until the number of jobs falls below the concurrent request limit. If <code>AllowDeferredExecution</code> is set to <code>false</code> and the number of transcription job requests exceed the concurrent request limit, you get a <code>LimitExceededException</code> error.</p> <p>If you include <code>AllowDeferredExecution</code> in your request, you must also include <code>DataAccessRoleArn</code>.</p>',
        }),
      ]),
    ),
    DataAccessRoleArn: Type.Optional(
      Type.Intersect([
        DataAccessRoleArnSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of an IAM role that has permissions to access the Amazon S3 bucket that contains your input files. If the role that you specify doesn’t have the appropriate permissions to access the specified Amazon S3 location, your request fails.</p> <p>IAM role ARNs have the format <code>arn:partition:iam::account:role/role-name-with-path</code>. For example: <code>arn:aws:iam::111122223333:role/Admin</code>. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_identifiers.html#identifiers-arns">IAM ARNs</a>.</p> <p>Note that if you include <code>DataAccessRoleArn</code> in your request, you must also include <code>AllowDeferredExecution</code>.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'JobExecutionSettings',
    description:
      '<p>Makes it possible to control how your transcription job is processed. Currently, the only <code>JobExecutionSettings</code> modification you can choose is enabling job queueing using the <code>AllowDeferredExecution</code> sub-parameter.</p> <p>If you include <code>JobExecutionSettings</code> in your request, you must also include the sub-parameters: <code>AllowDeferredExecution</code> and <code>DataAccessRoleArn</code>.</p>',
  },
)

export type JobExecutionSettings = Static<typeof JobExecutionSettingsSchema>

export const DurationInSecondsSchema = Type.Number({ ref: 'DurationInSeconds' })

export type DurationInSeconds = Static<typeof DurationInSecondsSchema>

export const LanguageCodeItemSchema = Type.Object(
  {
    LanguageCode: Type.Optional(
      Type.Intersect([
        LanguageCodeSchema,
        Type.Any({
          description: 'Provides the language code for each language identified in your media.',
        }),
      ]),
    ),
    DurationInSeconds: Type.Optional(
      Type.Intersect([
        DurationInSecondsSchema,
        Type.Any({
          description:
            'Provides the total time, in seconds, each identified language is spoken in your media.',
        }),
      ]),
    ),
  },
  {
    ref: 'LanguageCodeItem',
    description:
      'Provides information on the speech contained in a discreet utterance when multi-language identification is enabled in your request. This utterance represents a block of speech consisting of one language, preceded or followed by a block of speech in a different language.',
  },
)

export type LanguageCodeItem = Static<typeof LanguageCodeItemSchema>

export const LanguageCodeListSchema = Type.Array(LanguageCodeItemSchema, {
  ref: 'LanguageCodeList',
})

export type LanguageCodeList = Static<typeof LanguageCodeListSchema>

export const SubtitleFormatSchema = Type.Union([Type.Literal('vtt'), Type.Literal('srt')], {
  ref: 'SubtitleFormat',
})

export type SubtitleFormat = Static<typeof SubtitleFormatSchema>

export const SubtitleFormatsSchema = Type.Array(SubtitleFormatSchema, { ref: 'SubtitleFormats' })

export type SubtitleFormats = Static<typeof SubtitleFormatsSchema>

export const SubtitleFileUrisSchema = Type.Array(UriSchema, { ref: 'SubtitleFileUris' })

export type SubtitleFileUris = Static<typeof SubtitleFileUrisSchema>

export const SubtitleOutputStartIndexSchema = Type.Integer({
  ref: 'SubtitleOutputStartIndex',
  minimum: 0,
  maximum: 1,
})

export type SubtitleOutputStartIndex = Static<typeof SubtitleOutputStartIndexSchema>

export const SubtitlesOutputSchema = Type.Object(
  {
    Formats: Type.Optional(
      Type.Intersect([
        SubtitleFormatsSchema,
        Type.Any({
          description:
            'Provides the format of your subtitle files. If your request included both WebVTT (<code>vtt</code>) and SubRip (<code>srt</code>) formats, both formats are shown.',
        }),
      ]),
    ),
    SubtitleFileUris: Type.Optional(
      Type.Intersect([
        SubtitleFileUrisSchema,
        Type.Any({
          description:
            "<p>The Amazon S3 location of your transcript. You can use this URI to access or download your subtitle file. Your subtitle file is stored in the same location as your transcript. If you specified both WebVTT and SubRip subtitle formats, two URIs are provided.</p> <p>If you included <code>OutputBucketName</code> in your transcription job request, this is the URI of that bucket. If you also included <code>OutputKey</code> in your request, your output is located in the path you specified in your request.</p> <p>If you didn't include <code>OutputBucketName</code> in your transcription job request, your subtitle file is stored in a service-managed bucket, and <code>TranscriptFileUri</code> provides you with a temporary URI you can use for secure access to your subtitle file.</p> <note> <p>Temporary URIs for service-managed Amazon S3 buckets are only valid for 15 minutes. If you get an <code>AccesDenied</code> error, you can get a new temporary URI by running a <code>GetTranscriptionJob</code> or <code>ListTranscriptionJob</code> request.</p> </note>",
        }),
      ]),
    ),
    OutputStartIndex: Type.Optional(
      Type.Intersect([
        SubtitleOutputStartIndexSchema,
        Type.Any({
          description:
            'Provides the start index value for your subtitle files. If you did not specify a value in your request, the default value of <code>0</code> is used.',
        }),
      ]),
    ),
  },
  {
    ref: 'SubtitlesOutput',
    description:
      'Provides information about your subtitle file, including format, start index, and Amazon S3 location.',
  },
)

export type SubtitlesOutput = Static<typeof SubtitlesOutputSchema>

export const ToxicityCategorySchema = Type.Literal('ALL', { ref: 'ToxicityCategory' })

export type ToxicityCategory = Static<typeof ToxicityCategorySchema>

export const ToxicityCategoriesSchema = Type.Array(ToxicityCategorySchema, {
  ref: 'ToxicityCategories',
  minItems: 1,
  maxItems: 1,
})

export type ToxicityCategories = Static<typeof ToxicityCategoriesSchema>

export const ToxicityDetectionSettingsSchema = Type.Object(
  {
    ToxicityCategories: Type.Intersect([
      ToxicityCategoriesSchema,
      Type.Any({
        description:
          ' If you include <code>ToxicityDetection</code> in your transcription request, you must also include <code>ToxicityCategories</code>. The only accepted value for this parameter is <code>ALL</code>.',
      }),
    ]),
  },
  {
    ref: 'ToxicityDetectionSettings',
    description:
      'Contains <code>ToxicityCategories</code>, which is a required parameter if you want to enable toxicity detection (<code>ToxicityDetection</code>) in your transcription request.',
  },
)

export type ToxicityDetectionSettings = Static<typeof ToxicityDetectionSettingsSchema>

export const ToxicityDetectionSchema = Type.Array(ToxicityDetectionSettingsSchema, {
  ref: 'ToxicityDetection',
  minItems: 1,
  maxItems: 1,
})

export type ToxicityDetection = Static<typeof ToxicityDetectionSchema>

export const TranscriptionJobSchema = Type.Object(
  {
    TranscriptionJobName: Type.Optional(
      Type.Intersect([
        TranscriptionJobNameSchema,
        Type.Any({
          description:
            'The name of the transcription job. Job names are case sensitive and must be unique within an Amazon Web Services account.',
        }),
      ]),
    ),
    TranscriptionJobStatus: Type.Optional(
      Type.Intersect([
        TranscriptionJobStatusSchema,
        Type.Any({
          description:
            '<p>Provides the status of the specified transcription job.</p> <p>If the status is <code>COMPLETED</code>, the job is finished and you can find the results at the location specified in <code>TranscriptFileUri</code> (or <code>RedactedTranscriptFileUri</code>, if you requested transcript redaction). If the status is <code>FAILED</code>, <code>FailureReason</code> provides details on why your transcription job failed.</p>',
        }),
      ]),
    ),
    LanguageCode: Type.Optional(
      Type.Intersect([
        LanguageCodeSchema,
        Type.Any({
          description:
            'The language code used to create your transcription job. This parameter is used with single-language identification. For multi-language identification requests, refer to the plural version of this parameter, <code>LanguageCodes</code>.',
        }),
      ]),
    ),
    MediaSampleRateHertz: Type.Optional(
      Type.Intersect([
        MediaSampleRateHertzSchema,
        Type.Any({
          description: 'The sample rate, in hertz, of the audio track in your input media file.',
        }),
      ]),
    ),
    MediaFormat: Type.Optional(
      Type.Intersect([
        MediaFormatSchema,
        Type.Any({ description: 'The format of the input media file.' }),
      ]),
    ),
    Media: Type.Optional(
      Type.Intersect([
        MediaSchema,
        Type.Any({
          description:
            'Provides the Amazon S3 location of the media file you used in your request.',
        }),
      ]),
    ),
    Transcript: Type.Optional(
      Type.Intersect([
        TranscriptSchema,
        Type.Any({
          description: 'Provides you with the Amazon S3 URI you can use to access your transcript.',
        }),
      ]),
    ),
    StartTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description:
            "<p>The date and time the specified transcription job began processing.</p> <p>Timestamps are in the format <code>YYYY-MM-DD'T'HH:MM:SS.SSSSSS-UTC</code>. For example, <code>2022-05-04T12:32:58.789000-07:00</code> represents a transcription job that started processing at 12:32 PM UTC-7 on May 4, 2022.</p>",
        }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description:
            "<p>The date and time the specified transcription job request was made.</p> <p>Timestamps are in the format <code>YYYY-MM-DD'T'HH:MM:SS.SSSSSS-UTC</code>. For example, <code>2022-05-04T12:32:58.761000-07:00</code> represents a transcription job that started processing at 12:32 PM UTC-7 on May 4, 2022.</p>",
        }),
      ]),
    ),
    CompletionTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description:
            "<p>The date and time the specified transcription job finished processing.</p> <p>Timestamps are in the format <code>YYYY-MM-DD'T'HH:MM:SS.SSSSSS-UTC</code>. For example, <code>2022-05-04T12:33:13.922000-07:00</code> represents a transcription job that started processing at 12:33 PM UTC-7 on May 4, 2022.</p>",
        }),
      ]),
    ),
    FailureReason: Type.Optional(
      Type.Intersect([
        FailureReasonSchema,
        Type.Any({
          description:
            '<p>If <code>TranscriptionJobStatus</code> is <code>FAILED</code>, <code>FailureReason</code> contains information about why the transcription job request failed.</p> <p>The <code>FailureReason</code> field contains one of the following values:</p> <ul> <li> <p> <code>Unsupported media format</code>.</p> <p>The media format specified in <code>MediaFormat</code> isn\'t valid. Refer to <b>MediaFormat</b> for a list of supported formats.</p> </li> <li> <p> <code>The media format provided does not match the detected media format</code>.</p> <p>The media format specified in <code>MediaFormat</code> doesn\'t match the format of the input file. Check the media format of your media file and correct the specified value.</p> </li> <li> <p> <code>Invalid sample rate for audio file</code>.</p> <p>The sample rate specified in <code>MediaSampleRateHertz</code> isn\'t valid. The sample rate must be between 8,000 and 48,000 hertz.</p> </li> <li> <p> <code>The sample rate provided does not match the detected sample rate</code>.</p> <p>The sample rate specified in <code>MediaSampleRateHertz</code> doesn\'t match the sample rate detected in your input media file. Check the sample rate of your media file and correct the specified value.</p> </li> <li> <p> <code>Invalid file size: file size too large</code>.</p> <p>The size of your media file is larger than what Amazon Transcribe can process. For more information, refer to <a href="https://docs.aws.amazon.com/transcribe/latest/dg/limits-guidelines.html#limits">Guidelines and quotas</a>.</p> </li> <li> <p> <code>Invalid number of channels: number of channels too large</code>.</p> <p>Your audio contains more channels than Amazon Transcribe is able to process. For more information, refer to <a href="https://docs.aws.amazon.com/transcribe/latest/dg/limits-guidelines.html#limits">Guidelines and quotas</a>.</p> </li> </ul>',
        }),
      ]),
    ),
    Settings: Type.Optional(
      Type.Intersect([
        SettingsSchema,
        Type.Any({
          description:
            'Provides information on any additional settings that were included in your request. Additional settings include channel identification, alternative transcriptions, speaker partitioning, custom vocabularies, and custom vocabulary filters.',
        }),
      ]),
    ),
    ModelSettings: Type.Optional(
      Type.Intersect([
        ModelSettingsSchema,
        Type.Any({
          description:
            'Provides information on the custom language model you included in your request.',
        }),
      ]),
    ),
    JobExecutionSettings: Type.Optional(
      Type.Intersect([
        JobExecutionSettingsSchema,
        Type.Any({
          description:
            'Provides information about how your transcription job was processed. This parameter shows if your request was queued and what data access role was used.',
        }),
      ]),
    ),
    ContentRedaction: Type.Optional(
      Type.Intersect([
        ContentRedactionSchema,
        Type.Any({ description: 'Indicates whether redaction was enabled in your transcript.' }),
      ]),
    ),
    IdentifyLanguage: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Indicates whether automatic language identification was enabled (<code>TRUE</code>) for the specified transcription job.',
        }),
      ]),
    ),
    IdentifyMultipleLanguages: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Indicates whether automatic multi-language identification was enabled (<code>TRUE</code>) for the specified transcription job.',
        }),
      ]),
    ),
    LanguageOptions: Type.Optional(
      Type.Intersect([
        LanguageOptionsSchema,
        Type.Any({ description: 'Provides the language codes you specified in your request.' }),
      ]),
    ),
    IdentifiedLanguageScore: Type.Optional(
      Type.Intersect([
        IdentifiedLanguageScoreSchema,
        Type.Any({
          description:
            '<p>The confidence score associated with the language identified in your media file.</p> <p>Confidence scores are values between 0 and 1; a larger value indicates a higher probability that the identified language correctly matches the language spoken in your media.</p>',
        }),
      ]),
    ),
    LanguageCodes: Type.Optional(
      Type.Intersect([
        LanguageCodeListSchema,
        Type.Any({
          description:
            'The language codes used to create your transcription job. This parameter is used with multi-language identification. For single-language identification requests, refer to the singular version of this parameter, <code>LanguageCode</code>.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'The tags, each in the form of a key:value pair, assigned to the specified transcription job.',
        }),
      ]),
    ),
    Subtitles: Type.Optional(
      Type.Intersect([
        SubtitlesOutputSchema,
        Type.Any({
          description: 'Indicates whether subtitles were generated with your transcription.',
        }),
      ]),
    ),
    LanguageIdSettings: Type.Optional(
      Type.Intersect([
        LanguageIdSettingsMapSchema,
        Type.Any({
          description:
            'Provides the name and language of all custom language models, custom vocabularies, and custom vocabulary filters that you included in your request.',
        }),
      ]),
    ),
    ToxicityDetection: Type.Optional(
      Type.Intersect([
        ToxicityDetectionSchema,
        Type.Any({
          description:
            'Provides information about the toxicity detection settings applied to your transcription.',
        }),
      ]),
    ),
  },
  {
    ref: 'TranscriptionJob',
    description:
      '<p>Provides detailed information about a transcription job.</p> <p>To view the status of the specified transcription job, check the <code>TranscriptionJobStatus</code> field. If the status is <code>COMPLETED</code>, the job is finished and you can find the results at the location specified in <code>TranscriptFileUri</code>. If the status is <code>FAILED</code>, <code>FailureReason</code> provides details on why your transcription job failed.</p> <p>If you enabled content redaction, the redacted transcript can be found at the location specified in <code>RedactedTranscriptFileUri</code>.</p>',
  },
)

export type TranscriptionJob = Static<typeof TranscriptionJobSchema>

export const GetTranscriptionJobResponseSchema = Type.Object(
  {
    TranscriptionJob: Type.Optional(
      Type.Intersect([
        TranscriptionJobSchema,
        Type.Any({
          description:
            'Provides detailed information about the specified transcription job, including job status and, if applicable, failure reason.',
        }),
      ]),
    ),
  },
  { ref: 'GetTranscriptionJobResponse' },
)

export type GetTranscriptionJobResponse = Static<typeof GetTranscriptionJobResponseSchema>

export const GetTranscriptionJobRequestSchema = Type.Object(
  {
    TranscriptionJobName: Type.Intersect([
      TranscriptionJobNameSchema,
      Type.Any({
        description:
          'The name of the transcription job you want information about. Job names are case sensitive.',
      }),
    ]),
  },
  { ref: 'GetTranscriptionJobRequest' },
)

export type GetTranscriptionJobRequest = Static<typeof GetTranscriptionJobRequestSchema>

export const GetVocabularyResponseSchema = Type.Object(
  {
    VocabularyName: Type.Optional(
      Type.Intersect([
        VocabularyNameSchema,
        Type.Any({
          description: 'The name of the custom vocabulary you requested information about.',
        }),
      ]),
    ),
    LanguageCode: Type.Optional(
      Type.Intersect([
        LanguageCodeSchema,
        Type.Any({ description: 'The language code you selected for your custom vocabulary.' }),
      ]),
    ),
    VocabularyState: Type.Optional(
      Type.Intersect([
        VocabularyStateSchema,
        Type.Any({
          description:
            'The processing state of your custom vocabulary. If the state is <code>READY</code>, you can use the custom vocabulary in a <code>StartTranscriptionJob</code> request.',
        }),
      ]),
    ),
    LastModifiedTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description:
            "<p>The date and time the specified custom vocabulary was last modified.</p> <p>Timestamps are in the format <code>YYYY-MM-DD'T'HH:MM:SS.SSSSSS-UTC</code>. For example, <code>2022-05-04T12:32:58.761000-07:00</code> represents 12:32 PM UTC-7 on May 4, 2022.</p>",
        }),
      ]),
    ),
    FailureReason: Type.Optional(
      Type.Intersect([
        FailureReasonSchema,
        Type.Any({
          description:
            'If <code>VocabularyState</code> is <code>FAILED</code>, <code>FailureReason</code> contains information about why the custom vocabulary request failed. See also: <a href="https://docs.aws.amazon.com/transcribe/latest/APIReference/CommonErrors.html">Common Errors</a>.',
        }),
      ]),
    ),
    DownloadUri: Type.Optional(
      Type.Intersect([
        UriSchema,
        Type.Any({
          description:
            'The S3 location where the custom vocabulary is stored; use this URI to view or download the custom vocabulary.',
        }),
      ]),
    ),
  },
  { ref: 'GetVocabularyResponse' },
)

export type GetVocabularyResponse = Static<typeof GetVocabularyResponseSchema>

export const GetVocabularyRequestSchema = Type.Object(
  {
    VocabularyName: Type.Intersect([
      VocabularyNameSchema,
      Type.Any({
        description:
          'The name of the custom vocabulary you want information about. Custom vocabulary names are case sensitive.',
      }),
    ]),
  },
  { ref: 'GetVocabularyRequest' },
)

export type GetVocabularyRequest = Static<typeof GetVocabularyRequestSchema>

export const GetVocabularyFilterResponseSchema = Type.Object(
  {
    VocabularyFilterName: Type.Optional(
      Type.Intersect([
        VocabularyFilterNameSchema,
        Type.Any({
          description: 'The name of the custom vocabulary filter you requested information about.',
        }),
      ]),
    ),
    LanguageCode: Type.Optional(
      Type.Intersect([
        LanguageCodeSchema,
        Type.Any({
          description: 'The language code you selected for your custom vocabulary filter.',
        }),
      ]),
    ),
    LastModifiedTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description:
            "<p>The date and time the specified custom vocabulary filter was last modified.</p> <p>Timestamps are in the format <code>YYYY-MM-DD'T'HH:MM:SS.SSSSSS-UTC</code>. For example, <code>2022-05-04T12:32:58.761000-07:00</code> represents 12:32 PM UTC-7 on May 4, 2022.</p>",
        }),
      ]),
    ),
    DownloadUri: Type.Optional(
      Type.Intersect([
        UriSchema,
        Type.Any({
          description:
            'The Amazon S3 location where the custom vocabulary filter is stored; use this URI to view or download the custom vocabulary filter.',
        }),
      ]),
    ),
  },
  { ref: 'GetVocabularyFilterResponse' },
)

export type GetVocabularyFilterResponse = Static<typeof GetVocabularyFilterResponseSchema>

export const GetVocabularyFilterRequestSchema = Type.Object(
  {
    VocabularyFilterName: Type.Intersect([
      VocabularyFilterNameSchema,
      Type.Any({
        description:
          'The name of the custom vocabulary filter you want information about. Custom vocabulary filter names are case sensitive.',
      }),
    ]),
  },
  { ref: 'GetVocabularyFilterRequest' },
)

export type GetVocabularyFilterRequest = Static<typeof GetVocabularyFilterRequestSchema>

export const NextTokenSchema = Type.String({ ref: 'NextToken', pattern: '.+', maxLength: 8192 })

export type NextToken = Static<typeof NextTokenSchema>

export const CategoryPropertiesListSchema = Type.Array(CategoryPropertiesSchema, {
  ref: 'CategoryPropertiesList',
})

export type CategoryPropertiesList = Static<typeof CategoryPropertiesListSchema>

export const ListCallAnalyticsCategoriesResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If <code>NextToken</code> is present in your response, it indicates that not all results are displayed. To view the next set of results, copy the string associated with the <code>NextToken</code> parameter in your results output, then run your request again including <code>NextToken</code> with the value of the copied string. Repeat as needed to view all your results.',
        }),
      ]),
    ),
    Categories: Type.Optional(
      Type.Intersect([
        CategoryPropertiesListSchema,
        Type.Any({
          description:
            'Provides detailed information about your Call Analytics categories, including all the rules associated with each category.',
        }),
      ]),
    ),
  },
  { ref: 'ListCallAnalyticsCategoriesResponse' },
)

export type ListCallAnalyticsCategoriesResponse = Static<
  typeof ListCallAnalyticsCategoriesResponseSchema
>

export const MaxResultsSchema = Type.Integer({ ref: 'MaxResults', minimum: 1, maximum: 100 })

export type MaxResults = Static<typeof MaxResultsSchema>

export const ListCallAnalyticsCategoriesRequestSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If your <code>ListCallAnalyticsCategories</code> request returns more results than can be displayed, <code>NextToken</code> is displayed in the response with an associated string. To get the next page of results, copy this string and repeat your request, including <code>NextToken</code> with the value of the copied string. Repeat as needed to view all your results.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            "The maximum number of Call Analytics categories to return in each page of results. If there are fewer results than the value that you specify, only the actual results are returned. If you don't specify a value, a default of 5 is used.",
        }),
      ]),
    ),
  },
  { ref: 'ListCallAnalyticsCategoriesRequest' },
)

export type ListCallAnalyticsCategoriesRequest = Static<
  typeof ListCallAnalyticsCategoriesRequestSchema
>

export const CallAnalyticsJobSummarySchema = Type.Object(
  {
    CallAnalyticsJobName: Type.Optional(
      Type.Intersect([
        CallAnalyticsJobNameSchema,
        Type.Any({
          description:
            'The name of the Call Analytics job. Job names are case sensitive and must be unique within an Amazon Web Services account.',
        }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description:
            "<p>The date and time the specified Call Analytics job request was made.</p> <p>Timestamps are in the format <code>YYYY-MM-DD'T'HH:MM:SS.SSSSSS-UTC</code>. For example, <code>2022-05-04T12:32:58.761000-07:00</code> represents a transcription job that started processing at 12:32 PM UTC-7 on May 4, 2022.</p>",
        }),
      ]),
    ),
    StartTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description:
            "<p>The date and time your Call Analytics job began processing.</p> <p>Timestamps are in the format <code>YYYY-MM-DD'T'HH:MM:SS.SSSSSS-UTC</code>. For example, <code>2022-05-04T12:32:58.789000-07:00</code> represents a transcription job that started processing at 12:32 PM UTC-7 on May 4, 2022.</p>",
        }),
      ]),
    ),
    CompletionTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description:
            "<p>The date and time the specified Call Analytics job finished processing.</p> <p>Timestamps are in the format <code>YYYY-MM-DD'T'HH:MM:SS.SSSSSS-UTC</code>. For example, <code>2022-05-04T12:33:13.922000-07:00</code> represents a transcription job that started processing at 12:33 PM UTC-7 on May 4, 2022.</p>",
        }),
      ]),
    ),
    LanguageCode: Type.Optional(
      Type.Intersect([
        LanguageCodeSchema,
        Type.Any({
          description: 'The language code used to create your Call Analytics transcription.',
        }),
      ]),
    ),
    CallAnalyticsJobStatus: Type.Optional(
      Type.Intersect([
        CallAnalyticsJobStatusSchema,
        Type.Any({
          description:
            '<p>Provides the status of your Call Analytics job.</p> <p>If the status is <code>COMPLETED</code>, the job is finished and you can find the results at the location specified in <code>TranscriptFileUri</code> (or <code>RedactedTranscriptFileUri</code>, if you requested transcript redaction). If the status is <code>FAILED</code>, <code>FailureReason</code> provides details on why your transcription job failed.</p>',
        }),
      ]),
    ),
    FailureReason: Type.Optional(
      Type.Intersect([
        FailureReasonSchema,
        Type.Any({
          description:
            'If <code>CallAnalyticsJobStatus</code> is <code>FAILED</code>, <code>FailureReason</code> contains information about why the Call Analytics job failed. See also: <a href="https://docs.aws.amazon.com/transcribe/latest/APIReference/CommonErrors.html">Common Errors</a>.',
        }),
      ]),
    ),
  },
  {
    ref: 'CallAnalyticsJobSummary',
    description: 'Provides detailed information about a specific Call Analytics job.',
  },
)

export type CallAnalyticsJobSummary = Static<typeof CallAnalyticsJobSummarySchema>

export const CallAnalyticsJobSummariesSchema = Type.Array(CallAnalyticsJobSummarySchema, {
  ref: 'CallAnalyticsJobSummaries',
})

export type CallAnalyticsJobSummaries = Static<typeof CallAnalyticsJobSummariesSchema>

export const ListCallAnalyticsJobsResponseSchema = Type.Object(
  {
    Status: Type.Optional(
      Type.Intersect([
        CallAnalyticsJobStatusSchema,
        Type.Any({
          description:
            'Lists all Call Analytics jobs that have the status specified in your request. Jobs are ordered by creation date, with the newest job first.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If <code>NextToken</code> is present in your response, it indicates that not all results are displayed. To view the next set of results, copy the string associated with the <code>NextToken</code> parameter in your results output, then run your request again including <code>NextToken</code> with the value of the copied string. Repeat as needed to view all your results.',
        }),
      ]),
    ),
    CallAnalyticsJobSummaries: Type.Optional(
      Type.Intersect([
        CallAnalyticsJobSummariesSchema,
        Type.Any({ description: 'Provides a summary of information about each result.' }),
      ]),
    ),
  },
  { ref: 'ListCallAnalyticsJobsResponse' },
)

export type ListCallAnalyticsJobsResponse = Static<typeof ListCallAnalyticsJobsResponseSchema>

export const ListCallAnalyticsJobsRequestSchema = Type.Object(
  {
    Status: Type.Optional(
      Type.Intersect([
        CallAnalyticsJobStatusSchema,
        Type.Any({
          description:
            "Returns only Call Analytics jobs with the specified status. Jobs are ordered by creation date, with the newest job first. If you don't include <code>Status</code>, all Call Analytics jobs are returned.",
        }),
      ]),
    ),
    JobNameContains: Type.Optional(
      Type.Intersect([
        CallAnalyticsJobNameSchema,
        Type.Any({
          description:
            'Returns only the Call Analytics jobs that contain the specified string. The search is not case sensitive.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If your <code>ListCallAnalyticsJobs</code> request returns more results than can be displayed, <code>NextToken</code> is displayed in the response with an associated string. To get the next page of results, copy this string and repeat your request, including <code>NextToken</code> with the value of the copied string. Repeat as needed to view all your results.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            "The maximum number of Call Analytics jobs to return in each page of results. If there are fewer results than the value that you specify, only the actual results are returned. If you don't specify a value, a default of 5 is used.",
        }),
      ]),
    ),
  },
  { ref: 'ListCallAnalyticsJobsRequest' },
)

export type ListCallAnalyticsJobsRequest = Static<typeof ListCallAnalyticsJobsRequestSchema>

export const ModelsSchema = Type.Array(LanguageModelSchema, { ref: 'Models' })

export type Models = Static<typeof ModelsSchema>

export const ListLanguageModelsResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If <code>NextToken</code> is present in your response, it indicates that not all results are displayed. To view the next set of results, copy the string associated with the <code>NextToken</code> parameter in your results output, then run your request again including <code>NextToken</code> with the value of the copied string. Repeat as needed to view all your results.',
        }),
      ]),
    ),
    Models: Type.Optional(
      Type.Intersect([
        ModelsSchema,
        Type.Any({
          description:
            'Provides information about the custom language models that match the criteria specified in your request.',
        }),
      ]),
    ),
  },
  { ref: 'ListLanguageModelsResponse' },
)

export type ListLanguageModelsResponse = Static<typeof ListLanguageModelsResponseSchema>

export const ListLanguageModelsRequestSchema = Type.Object(
  {
    StatusEquals: Type.Optional(
      Type.Intersect([
        ModelStatusSchema,
        Type.Any({
          description:
            "Returns only custom language models with the specified status. Language models are ordered by creation date, with the newest model first. If you don't include <code>StatusEquals</code>, all custom language models are returned.",
        }),
      ]),
    ),
    NameContains: Type.Optional(
      Type.Intersect([
        ModelNameSchema,
        Type.Any({
          description:
            'Returns only the custom language models that contain the specified string. The search is not case sensitive.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If your <code>ListLanguageModels</code> request returns more results than can be displayed, <code>NextToken</code> is displayed in the response with an associated string. To get the next page of results, copy this string and repeat your request, including <code>NextToken</code> with the value of the copied string. Repeat as needed to view all your results.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            "The maximum number of custom language models to return in each page of results. If there are fewer results than the value that you specify, only the actual results are returned. If you don't specify a value, a default of 5 is used.",
        }),
      ]),
    ),
  },
  { ref: 'ListLanguageModelsRequest' },
)

export type ListLanguageModelsRequest = Static<typeof ListLanguageModelsRequestSchema>

export const OutputLocationTypeSchema = Type.Union(
  [Type.Literal('CUSTOMER_BUCKET'), Type.Literal('SERVICE_BUCKET')],
  { ref: 'OutputLocationType' },
)

export type OutputLocationType = Static<typeof OutputLocationTypeSchema>

export const MedicalTranscriptionJobSummarySchema = Type.Object(
  {
    MedicalTranscriptionJobName: Type.Optional(
      Type.Intersect([
        TranscriptionJobNameSchema,
        Type.Any({
          description:
            'The name of the medical transcription job. Job names are case sensitive and must be unique within an Amazon Web Services account.',
        }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description:
            "<p>The date and time the specified medical transcription job request was made.</p> <p>Timestamps are in the format <code>YYYY-MM-DD'T'HH:MM:SS.SSSSSS-UTC</code>. For example, <code>2022-05-04T12:32:58.761000-07:00</code> represents a transcription job that started processing at 12:32 PM UTC-7 on May 4, 2022.</p>",
        }),
      ]),
    ),
    StartTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description:
            "<p>The date and time your medical transcription job began processing.</p> <p>Timestamps are in the format <code>YYYY-MM-DD'T'HH:MM:SS.SSSSSS-UTC</code>. For example, <code>2022-05-04T12:32:58.789000-07:00</code> represents a transcription job that started processing at 12:32 PM UTC-7 on May 4, 2022.</p>",
        }),
      ]),
    ),
    CompletionTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description:
            "<p>The date and time the specified medical transcription job finished processing.</p> <p>Timestamps are in the format <code>YYYY-MM-DD'T'HH:MM:SS.SSSSSS-UTC</code>. For example, <code>2022-05-04T12:33:13.922000-07:00</code> represents a transcription job that started processing at 12:33 PM UTC-7 on May 4, 2022.</p>",
        }),
      ]),
    ),
    LanguageCode: Type.Optional(
      Type.Intersect([
        LanguageCodeSchema,
        Type.Any({
          description:
            'The language code used to create your medical transcription. US English (<code>en-US</code>) is the only supported language for medical transcriptions.',
        }),
      ]),
    ),
    TranscriptionJobStatus: Type.Optional(
      Type.Intersect([
        TranscriptionJobStatusSchema,
        Type.Any({
          description:
            '<p>Provides the status of your medical transcription job.</p> <p>If the status is <code>COMPLETED</code>, the job is finished and you can find the results at the location specified in <code>TranscriptFileUri</code>. If the status is <code>FAILED</code>, <code>FailureReason</code> provides details on why your transcription job failed.</p>',
        }),
      ]),
    ),
    FailureReason: Type.Optional(
      Type.Intersect([
        FailureReasonSchema,
        Type.Any({
          description:
            'If <code>TranscriptionJobStatus</code> is <code>FAILED</code>, <code>FailureReason</code> contains information about why the transcription job failed. See also: <a href="https://docs.aws.amazon.com/transcribe/latest/APIReference/CommonErrors.html">Common Errors</a>.',
        }),
      ]),
    ),
    OutputLocationType: Type.Optional(
      Type.Intersect([
        OutputLocationTypeSchema,
        Type.Any({
          description:
            '<p>Indicates where the specified medical transcription output is stored.</p> <p>If the value is <code>CUSTOMER_BUCKET</code>, the location is the Amazon S3 bucket you specified using the <code>OutputBucketName</code> parameter in your request. If you also included <code>OutputKey</code> in your request, your output is located in the path you specified in your request.</p> <p>If the value is <code>SERVICE_BUCKET</code>, the location is a service-managed Amazon S3 bucket. To access a transcript stored in a service-managed bucket, use the URI shown in the <code>TranscriptFileUri</code> field.</p>',
        }),
      ]),
    ),
    Specialty: Type.Optional(
      Type.Intersect([
        SpecialtySchema,
        Type.Any({ description: 'Provides the medical specialty represented in your media.' }),
      ]),
    ),
    ContentIdentificationType: Type.Optional(
      Type.Intersect([
        MedicalContentIdentificationTypeSchema,
        Type.Any({
          description:
            'Labels all personal health information (PHI) identified in your transcript. For more information, see <a href="https://docs.aws.amazon.com/transcribe/latest/dg/phi-id.html">Identifying personal health information (PHI) in a transcription</a>.',
        }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        TypeSchema,
        Type.Any({
          description:
            'Indicates whether the input media is a dictation or a conversation, as specified in the <code>StartMedicalTranscriptionJob</code> request.',
        }),
      ]),
    ),
  },
  {
    ref: 'MedicalTranscriptionJobSummary',
    description: 'Provides detailed information about a specific medical transcription job.',
  },
)

export type MedicalTranscriptionJobSummary = Static<typeof MedicalTranscriptionJobSummarySchema>

export const MedicalTranscriptionJobSummariesSchema = Type.Array(
  MedicalTranscriptionJobSummarySchema,
  { ref: 'MedicalTranscriptionJobSummaries' },
)

export type MedicalTranscriptionJobSummaries = Static<typeof MedicalTranscriptionJobSummariesSchema>

export const ListMedicalTranscriptionJobsResponseSchema = Type.Object(
  {
    Status: Type.Optional(
      Type.Intersect([
        TranscriptionJobStatusSchema,
        Type.Any({
          description:
            'Lists all medical transcription jobs that have the status specified in your request. Jobs are ordered by creation date, with the newest job first.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If <code>NextToken</code> is present in your response, it indicates that not all results are displayed. To view the next set of results, copy the string associated with the <code>NextToken</code> parameter in your results output, then run your request again including <code>NextToken</code> with the value of the copied string. Repeat as needed to view all your results.',
        }),
      ]),
    ),
    MedicalTranscriptionJobSummaries: Type.Optional(
      Type.Intersect([
        MedicalTranscriptionJobSummariesSchema,
        Type.Any({ description: 'Provides a summary of information about each result.' }),
      ]),
    ),
  },
  { ref: 'ListMedicalTranscriptionJobsResponse' },
)

export type ListMedicalTranscriptionJobsResponse = Static<
  typeof ListMedicalTranscriptionJobsResponseSchema
>

export const ListMedicalTranscriptionJobsRequestSchema = Type.Object(
  {
    Status: Type.Optional(
      Type.Intersect([
        TranscriptionJobStatusSchema,
        Type.Any({
          description:
            "Returns only medical transcription jobs with the specified status. Jobs are ordered by creation date, with the newest job first. If you don't include <code>Status</code>, all medical transcription jobs are returned.",
        }),
      ]),
    ),
    JobNameContains: Type.Optional(
      Type.Intersect([
        TranscriptionJobNameSchema,
        Type.Any({
          description:
            'Returns only the medical transcription jobs that contain the specified string. The search is not case sensitive.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If your <code>ListMedicalTranscriptionJobs</code> request returns more results than can be displayed, <code>NextToken</code> is displayed in the response with an associated string. To get the next page of results, copy this string and repeat your request, including <code>NextToken</code> with the value of the copied string. Repeat as needed to view all your results.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            "The maximum number of medical transcription jobs to return in each page of results. If there are fewer results than the value that you specify, only the actual results are returned. If you don't specify a value, a default of 5 is used.",
        }),
      ]),
    ),
  },
  { ref: 'ListMedicalTranscriptionJobsRequest' },
)

export type ListMedicalTranscriptionJobsRequest = Static<
  typeof ListMedicalTranscriptionJobsRequestSchema
>

export const VocabularyInfoSchema = Type.Object(
  {
    VocabularyName: Type.Optional(
      Type.Intersect([
        VocabularyNameSchema,
        Type.Any({
          description:
            'A unique name, chosen by you, for your custom vocabulary. This name is case sensitive, cannot contain spaces, and must be unique within an Amazon Web Services account.',
        }),
      ]),
    ),
    LanguageCode: Type.Optional(
      Type.Intersect([
        LanguageCodeSchema,
        Type.Any({
          description:
            '<p>The language code used to create your custom vocabulary. Each custom vocabulary must contain terms in only one language.</p> <p>A custom vocabulary can only be used to transcribe files in the same language as the custom vocabulary. For example, if you create a custom vocabulary using US English (<code>en-US</code>), you can only apply this custom vocabulary to files that contain English audio.</p>',
        }),
      ]),
    ),
    LastModifiedTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description:
            "<p>The date and time the specified custom vocabulary was last modified.</p> <p>Timestamps are in the format <code>YYYY-MM-DD'T'HH:MM:SS.SSSSSS-UTC</code>. For example, <code>2022-05-04T12:32:58.761000-07:00</code> represents 12:32 PM UTC-7 on May 4, 2022.</p>",
        }),
      ]),
    ),
    VocabularyState: Type.Optional(
      Type.Intersect([
        VocabularyStateSchema,
        Type.Any({
          description:
            'The processing state of your custom vocabulary. If the state is <code>READY</code>, you can use the custom vocabulary in a <code>StartTranscriptionJob</code> request.',
        }),
      ]),
    ),
  },
  {
    ref: 'VocabularyInfo',
    description:
      'Provides information about a custom vocabulary, including the language of the custom vocabulary, when it was last modified, its name, and the processing state.',
  },
)

export type VocabularyInfo = Static<typeof VocabularyInfoSchema>

export const VocabulariesSchema = Type.Array(VocabularyInfoSchema, { ref: 'Vocabularies' })

export type Vocabularies = Static<typeof VocabulariesSchema>

export const ListMedicalVocabulariesResponseSchema = Type.Object(
  {
    Status: Type.Optional(
      Type.Intersect([
        VocabularyStateSchema,
        Type.Any({
          description:
            'Lists all custom medical vocabularies that have the status specified in your request. Custom vocabularies are ordered by creation date, with the newest vocabulary first.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If <code>NextToken</code> is present in your response, it indicates that not all results are displayed. To view the next set of results, copy the string associated with the <code>NextToken</code> parameter in your results output, then run your request again including <code>NextToken</code> with the value of the copied string. Repeat as needed to view all your results.',
        }),
      ]),
    ),
    Vocabularies: Type.Optional(
      Type.Intersect([
        VocabulariesSchema,
        Type.Any({
          description:
            'Provides information about the custom medical vocabularies that match the criteria specified in your request.',
        }),
      ]),
    ),
  },
  { ref: 'ListMedicalVocabulariesResponse' },
)

export type ListMedicalVocabulariesResponse = Static<typeof ListMedicalVocabulariesResponseSchema>

export const ListMedicalVocabulariesRequestSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If your <code>ListMedicalVocabularies</code> request returns more results than can be displayed, <code>NextToken</code> is displayed in the response with an associated string. To get the next page of results, copy this string and repeat your request, including <code>NextToken</code> with the value of the copied string. Repeat as needed to view all your results.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            "The maximum number of custom medical vocabularies to return in each page of results. If there are fewer results than the value that you specify, only the actual results are returned. If you don't specify a value, a default of 5 is used.",
        }),
      ]),
    ),
    StateEquals: Type.Optional(
      Type.Intersect([
        VocabularyStateSchema,
        Type.Any({
          description:
            "Returns only custom medical vocabularies with the specified state. Custom vocabularies are ordered by creation date, with the newest vocabulary first. If you don't include <code>StateEquals</code>, all custom medical vocabularies are returned.",
        }),
      ]),
    ),
    NameContains: Type.Optional(
      Type.Intersect([
        VocabularyNameSchema,
        Type.Any({
          description:
            'Returns only the custom medical vocabularies that contain the specified string. The search is not case sensitive.',
        }),
      ]),
    ),
  },
  { ref: 'ListMedicalVocabulariesRequest' },
)

export type ListMedicalVocabulariesRequest = Static<typeof ListMedicalVocabulariesRequestSchema>

export const TranscribeArnSchema = Type.String({
  ref: 'TranscribeArn',
  pattern: 'arn:aws(-[^:]+)?:transcribe:[a-zA-Z0-9-]*:[0-9]{12}:[a-zA-Z-]*/[0-9a-zA-Z._-]+',
  minLength: 1,
  maxLength: 1011,
})

export type TranscribeArn = Static<typeof TranscribeArnSchema>

export const ListTagsForResourceResponseSchema = Type.Object(
  {
    ResourceArn: Type.Optional(
      Type.Intersect([
        TranscribeArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) specified in your request.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'Lists all tags associated with the given transcription job, vocabulary, model, or resource.',
        }),
      ]),
    ),
  },
  { ref: 'ListTagsForResourceResponse' },
)

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const ListTagsForResourceRequestSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      TranscribeArnSchema,
      Type.Any({
        description:
          '<p>Returns a list of all tags associated with the specified Amazon Resource Name (ARN). ARNs have the format <code>arn:partition:service:region:account-id:resource-type/resource-id</code>.</p> <p>For example, <code>arn:aws:transcribe:us-west-2:111122223333:transcription-job/transcription-job-name</code>.</p> <p>Valid values for <code>resource-type</code> are: <code>transcription-job</code>, <code>medical-transcription-job</code>, <code>vocabulary</code>, <code>medical-vocabulary</code>, <code>vocabulary-filter</code>, and <code>language-model</code>.</p>',
      }),
    ]),
  },
  { ref: 'ListTagsForResourceRequest' },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const TranscriptionJobSummarySchema = Type.Object(
  {
    TranscriptionJobName: Type.Optional(
      Type.Intersect([
        TranscriptionJobNameSchema,
        Type.Any({
          description:
            'The name of the transcription job. Job names are case sensitive and must be unique within an Amazon Web Services account.',
        }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description:
            "<p>The date and time the specified transcription job request was made.</p> <p>Timestamps are in the format <code>YYYY-MM-DD'T'HH:MM:SS.SSSSSS-UTC</code>. For example, <code>2022-05-04T12:32:58.761000-07:00</code> represents a transcription job that started processing at 12:32 PM UTC-7 on May 4, 2022.</p>",
        }),
      ]),
    ),
    StartTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description:
            "<p>The date and time your transcription job began processing.</p> <p>Timestamps are in the format <code>YYYY-MM-DD'T'HH:MM:SS.SSSSSS-UTC</code>. For example, <code>2022-05-04T12:32:58.789000-07:00</code> represents a transcription job that started processing at 12:32 PM UTC-7 on May 4, 2022.</p>",
        }),
      ]),
    ),
    CompletionTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description:
            "<p>The date and time the specified transcription job finished processing.</p> <p>Timestamps are in the format <code>YYYY-MM-DD'T'HH:MM:SS.SSSSSS-UTC</code>. For example, <code>2022-05-04T12:33:13.922000-07:00</code> represents a transcription job that started processing at 12:33 PM UTC-7 on May 4, 2022.</p>",
        }),
      ]),
    ),
    LanguageCode: Type.Optional(
      Type.Intersect([
        LanguageCodeSchema,
        Type.Any({ description: 'The language code used to create your transcription.' }),
      ]),
    ),
    TranscriptionJobStatus: Type.Optional(
      Type.Intersect([
        TranscriptionJobStatusSchema,
        Type.Any({
          description:
            '<p>Provides the status of your transcription job.</p> <p>If the status is <code>COMPLETED</code>, the job is finished and you can find the results at the location specified in <code>TranscriptFileUri</code> (or <code>RedactedTranscriptFileUri</code>, if you requested transcript redaction). If the status is <code>FAILED</code>, <code>FailureReason</code> provides details on why your transcription job failed.</p>',
        }),
      ]),
    ),
    FailureReason: Type.Optional(
      Type.Intersect([
        FailureReasonSchema,
        Type.Any({
          description:
            'If <code>TranscriptionJobStatus</code> is <code>FAILED</code>, <code>FailureReason</code> contains information about why the transcription job failed. See also: <a href="https://docs.aws.amazon.com/transcribe/latest/APIReference/CommonErrors.html">Common Errors</a>.',
        }),
      ]),
    ),
    OutputLocationType: Type.Optional(
      Type.Intersect([
        OutputLocationTypeSchema,
        Type.Any({
          description:
            '<p>Indicates where the specified transcription output is stored.</p> <p>If the value is <code>CUSTOMER_BUCKET</code>, the location is the Amazon S3 bucket you specified using the <code>OutputBucketName</code> parameter in your request. If you also included <code>OutputKey</code> in your request, your output is located in the path you specified in your request.</p> <p>If the value is <code>SERVICE_BUCKET</code>, the location is a service-managed Amazon S3 bucket. To access a transcript stored in a service-managed bucket, use the URI shown in the <code>TranscriptFileUri</code> or <code>RedactedTranscriptFileUri</code> field.</p>',
        }),
      ]),
    ),
    ContentRedaction: Type.Optional(
      Type.Intersect([
        ContentRedactionSchema,
        Type.Any({ description: 'The content redaction settings of the transcription job.' }),
      ]),
    ),
    ModelSettings: Type.Optional(ModelSettingsSchema),
    IdentifyLanguage: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Indicates whether automatic language identification was enabled (<code>TRUE</code>) for the specified transcription job.',
        }),
      ]),
    ),
    IdentifyMultipleLanguages: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Indicates whether automatic multi-language identification was enabled (<code>TRUE</code>) for the specified transcription job.',
        }),
      ]),
    ),
    IdentifiedLanguageScore: Type.Optional(
      Type.Intersect([
        IdentifiedLanguageScoreSchema,
        Type.Any({
          description:
            '<p>The confidence score associated with the language identified in your media file.</p> <p>Confidence scores are values between 0 and 1; a larger value indicates a higher probability that the identified language correctly matches the language spoken in your media.</p>',
        }),
      ]),
    ),
    LanguageCodes: Type.Optional(
      Type.Intersect([
        LanguageCodeListSchema,
        Type.Any({
          description:
            'The language codes used to create your transcription job. This parameter is used with multi-language identification. For single-language identification, the singular version of this parameter, <code>LanguageCode</code>, is present.',
        }),
      ]),
    ),
    ToxicityDetection: Type.Optional(
      Type.Intersect([
        ToxicityDetectionSchema,
        Type.Any({
          description:
            'Indicates whether toxicity detection was enabled for the specified transcription job.',
        }),
      ]),
    ),
  },
  {
    ref: 'TranscriptionJobSummary',
    description: 'Provides detailed information about a specific transcription job.',
  },
)

export type TranscriptionJobSummary = Static<typeof TranscriptionJobSummarySchema>

export const TranscriptionJobSummariesSchema = Type.Array(TranscriptionJobSummarySchema, {
  ref: 'TranscriptionJobSummaries',
})

export type TranscriptionJobSummaries = Static<typeof TranscriptionJobSummariesSchema>

export const ListTranscriptionJobsResponseSchema = Type.Object(
  {
    Status: Type.Optional(
      Type.Intersect([
        TranscriptionJobStatusSchema,
        Type.Any({
          description:
            'Lists all transcription jobs that have the status specified in your request. Jobs are ordered by creation date, with the newest job first.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If <code>NextToken</code> is present in your response, it indicates that not all results are displayed. To view the next set of results, copy the string associated with the <code>NextToken</code> parameter in your results output, then run your request again including <code>NextToken</code> with the value of the copied string. Repeat as needed to view all your results.',
        }),
      ]),
    ),
    TranscriptionJobSummaries: Type.Optional(
      Type.Intersect([
        TranscriptionJobSummariesSchema,
        Type.Any({ description: 'Provides a summary of information about each result.' }),
      ]),
    ),
  },
  { ref: 'ListTranscriptionJobsResponse' },
)

export type ListTranscriptionJobsResponse = Static<typeof ListTranscriptionJobsResponseSchema>

export const ListTranscriptionJobsRequestSchema = Type.Object(
  {
    Status: Type.Optional(
      Type.Intersect([
        TranscriptionJobStatusSchema,
        Type.Any({
          description:
            "Returns only transcription jobs with the specified status. Jobs are ordered by creation date, with the newest job first. If you don't include <code>Status</code>, all transcription jobs are returned.",
        }),
      ]),
    ),
    JobNameContains: Type.Optional(
      Type.Intersect([
        TranscriptionJobNameSchema,
        Type.Any({
          description:
            'Returns only the transcription jobs that contain the specified string. The search is not case sensitive.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If your <code>ListTranscriptionJobs</code> request returns more results than can be displayed, <code>NextToken</code> is displayed in the response with an associated string. To get the next page of results, copy this string and repeat your request, including <code>NextToken</code> with the value of the copied string. Repeat as needed to view all your results.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            "The maximum number of transcription jobs to return in each page of results. If there are fewer results than the value that you specify, only the actual results are returned. If you don't specify a value, a default of 5 is used.",
        }),
      ]),
    ),
  },
  { ref: 'ListTranscriptionJobsRequest' },
)

export type ListTranscriptionJobsRequest = Static<typeof ListTranscriptionJobsRequestSchema>

export const ListVocabulariesResponseSchema = Type.Object(
  {
    Status: Type.Optional(
      Type.Intersect([
        VocabularyStateSchema,
        Type.Any({
          description:
            'Lists all custom vocabularies that have the status specified in your request. Vocabularies are ordered by creation date, with the newest vocabulary first.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If <code>NextToken</code> is present in your response, it indicates that not all results are displayed. To view the next set of results, copy the string associated with the <code>NextToken</code> parameter in your results output, then run your request again including <code>NextToken</code> with the value of the copied string. Repeat as needed to view all your results.',
        }),
      ]),
    ),
    Vocabularies: Type.Optional(
      Type.Intersect([
        VocabulariesSchema,
        Type.Any({
          description:
            'Provides information about the custom vocabularies that match the criteria specified in your request.',
        }),
      ]),
    ),
  },
  { ref: 'ListVocabulariesResponse' },
)

export type ListVocabulariesResponse = Static<typeof ListVocabulariesResponseSchema>

export const ListVocabulariesRequestSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If your <code>ListVocabularies</code> request returns more results than can be displayed, <code>NextToken</code> is displayed in the response with an associated string. To get the next page of results, copy this string and repeat your request, including <code>NextToken</code> with the value of the copied string. Repeat as needed to view all your results.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            "The maximum number of custom vocabularies to return in each page of results. If there are fewer results than the value that you specify, only the actual results are returned. If you don't specify a value, a default of 5 is used.",
        }),
      ]),
    ),
    StateEquals: Type.Optional(
      Type.Intersect([
        VocabularyStateSchema,
        Type.Any({
          description:
            "Returns only custom vocabularies with the specified state. Vocabularies are ordered by creation date, with the newest vocabulary first. If you don't include <code>StateEquals</code>, all custom medical vocabularies are returned.",
        }),
      ]),
    ),
    NameContains: Type.Optional(
      Type.Intersect([
        VocabularyNameSchema,
        Type.Any({
          description:
            'Returns only the custom vocabularies that contain the specified string. The search is not case sensitive.',
        }),
      ]),
    ),
  },
  { ref: 'ListVocabulariesRequest' },
)

export type ListVocabulariesRequest = Static<typeof ListVocabulariesRequestSchema>

export const VocabularyFilterInfoSchema = Type.Object(
  {
    VocabularyFilterName: Type.Optional(
      Type.Intersect([
        VocabularyFilterNameSchema,
        Type.Any({
          description:
            'A unique name, chosen by you, for your custom vocabulary filter. This name is case sensitive, cannot contain spaces, and must be unique within an Amazon Web Services account.',
        }),
      ]),
    ),
    LanguageCode: Type.Optional(
      Type.Intersect([
        LanguageCodeSchema,
        Type.Any({
          description:
            '<p>The language code that represents the language of the entries in your vocabulary filter. Each custom vocabulary filter must contain terms in only one language.</p> <p>A custom vocabulary filter can only be used to transcribe files in the same language as the filter. For example, if you create a custom vocabulary filter using US English (<code>en-US</code>), you can only apply this filter to files that contain English audio.</p> <p>For a list of supported languages and their associated language codes, refer to the <a href="https://docs.aws.amazon.com/transcribe/latest/dg/supported-languages.html">Supported languages</a> table.</p>',
        }),
      ]),
    ),
    LastModifiedTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description:
            "<p>The date and time the specified custom vocabulary filter was last modified.</p> <p>Timestamps are in the format <code>YYYY-MM-DD'T'HH:MM:SS.SSSSSS-UTC</code>. For example, <code>2022-05-04T12:32:58.761000-07:00</code> represents 12:32 PM UTC-7 on May 4, 2022.</p>",
        }),
      ]),
    ),
  },
  {
    ref: 'VocabularyFilterInfo',
    description:
      'Provides information about a custom vocabulary filter, including the language of the filter, when it was last modified, and its name.',
  },
)

export type VocabularyFilterInfo = Static<typeof VocabularyFilterInfoSchema>

export const VocabularyFiltersSchema = Type.Array(VocabularyFilterInfoSchema, {
  ref: 'VocabularyFilters',
})

export type VocabularyFilters = Static<typeof VocabularyFiltersSchema>

export const ListVocabularyFiltersResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If <code>NextToken</code> is present in your response, it indicates that not all results are displayed. To view the next set of results, copy the string associated with the <code>NextToken</code> parameter in your results output, then run your request again including <code>NextToken</code> with the value of the copied string. Repeat as needed to view all your results.',
        }),
      ]),
    ),
    VocabularyFilters: Type.Optional(
      Type.Intersect([
        VocabularyFiltersSchema,
        Type.Any({
          description:
            'Provides information about the custom vocabulary filters that match the criteria specified in your request.',
        }),
      ]),
    ),
  },
  { ref: 'ListVocabularyFiltersResponse' },
)

export type ListVocabularyFiltersResponse = Static<typeof ListVocabularyFiltersResponseSchema>

export const ListVocabularyFiltersRequestSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If your <code>ListVocabularyFilters</code> request returns more results than can be displayed, <code>NextToken</code> is displayed in the response with an associated string. To get the next page of results, copy this string and repeat your request, including <code>NextToken</code> with the value of the copied string. Repeat as needed to view all your results.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            "The maximum number of custom vocabulary filters to return in each page of results. If there are fewer results than the value that you specify, only the actual results are returned. If you don't specify a value, a default of 5 is used.",
        }),
      ]),
    ),
    NameContains: Type.Optional(
      Type.Intersect([
        VocabularyFilterNameSchema,
        Type.Any({
          description:
            'Returns only the custom vocabulary filters that contain the specified string. The search is not case sensitive.',
        }),
      ]),
    ),
  },
  { ref: 'ListVocabularyFiltersRequest' },
)

export type ListVocabularyFiltersRequest = Static<typeof ListVocabularyFiltersRequestSchema>

export const StartCallAnalyticsJobResponseSchema = Type.Object(
  {
    CallAnalyticsJob: Type.Optional(
      Type.Intersect([
        CallAnalyticsJobSchema,
        Type.Any({
          description:
            'Provides detailed information about the current Call Analytics job, including job status and, if applicable, failure reason.',
        }),
      ]),
    ),
  },
  { ref: 'StartCallAnalyticsJobResponse' },
)

export type StartCallAnalyticsJobResponse = Static<typeof StartCallAnalyticsJobResponseSchema>

export const KMSKeyIdSchema = Type.String({
  ref: 'KMSKeyId',
  pattern: '^[A-Za-z0-9][A-Za-z0-9:_/+=,@.-]{0,2048}$',
  minLength: 1,
  maxLength: 2048,
})

export type KMSKeyId = Static<typeof KMSKeyIdSchema>

export const StartCallAnalyticsJobRequestSchema = Type.Object(
  {
    CallAnalyticsJobName: Type.Intersect([
      CallAnalyticsJobNameSchema,
      Type.Any({
        description:
          '<p>A unique name, chosen by you, for your Call Analytics job.</p> <p>This name is case sensitive, cannot contain spaces, and must be unique within an Amazon Web Services account. If you try to create a new job with the same name as an existing job, you get a <code>ConflictException</code> error.</p>',
      }),
    ]),
    Media: Type.Intersect([
      MediaSchema,
      Type.Any({
        description:
          'Describes the Amazon S3 location of the media file you want to use in your Call Analytics request.',
      }),
    ]),
    OutputLocation: Type.Optional(
      Type.Intersect([
        UriSchema,
        Type.Any({
          description:
            "<p>The Amazon S3 location where you want your Call Analytics transcription output stored. You can use any of the following formats to specify the output location:</p> <ol> <li> <p>s3://DOC-EXAMPLE-BUCKET</p> </li> <li> <p>s3://DOC-EXAMPLE-BUCKET/my-output-folder/</p> </li> <li> <p>s3://DOC-EXAMPLE-BUCKET/my-output-folder/my-call-analytics-job.json</p> </li> </ol> <p>Unless you specify a file name (option 3), the name of your output file has a default value that matches the name you specified for your transcription job using the <code>CallAnalyticsJobName</code> parameter.</p> <p>You can specify a KMS key to encrypt your output using the <code>OutputEncryptionKMSKeyId</code> parameter. If you don't specify a KMS key, Amazon Transcribe uses the default Amazon S3 key for server-side encryption.</p> <p>If you don't specify <code>OutputLocation</code>, your transcript is placed in a service-managed Amazon S3 bucket and you are provided with a URI to access your transcript.</p>",
        }),
      ]),
    ),
    OutputEncryptionKMSKeyId: Type.Optional(
      Type.Intersect([
        KMSKeyIdSchema,
        Type.Any({
          description:
            "<p>The KMS key you want to use to encrypt your Call Analytics output.</p> <p>If using a key located in the <b>current</b> Amazon Web Services account, you can specify your KMS key in one of four ways:</p> <ol> <li> <p>Use the KMS key ID itself. For example, <code>1234abcd-12ab-34cd-56ef-1234567890ab</code>.</p> </li> <li> <p>Use an alias for the KMS key ID. For example, <code>alias/ExampleAlias</code>.</p> </li> <li> <p>Use the Amazon Resource Name (ARN) for the KMS key ID. For example, <code>arn:aws:kms:region:account-ID:key/1234abcd-12ab-34cd-56ef-1234567890ab</code>.</p> </li> <li> <p>Use the ARN for the KMS key alias. For example, <code>arn:aws:kms:region:account-ID:alias/ExampleAlias</code>.</p> </li> </ol> <p>If using a key located in a <b>different</b> Amazon Web Services account than the current Amazon Web Services account, you can specify your KMS key in one of two ways:</p> <ol> <li> <p>Use the ARN for the KMS key ID. For example, <code>arn:aws:kms:region:account-ID:key/1234abcd-12ab-34cd-56ef-1234567890ab</code>.</p> </li> <li> <p>Use the ARN for the KMS key alias. For example, <code>arn:aws:kms:region:account-ID:alias/ExampleAlias</code>.</p> </li> </ol> <p>If you don't specify an encryption key, your output is encrypted with the default Amazon S3 key (SSE-S3).</p> <p>If you specify a KMS key to encrypt your output, you must also specify an output location using the <code>OutputLocation</code> parameter.</p> <p>Note that the role making the request must have permission to use the specified KMS key.</p>",
        }),
      ]),
    ),
    DataAccessRoleArn: Type.Optional(
      Type.Intersect([
        DataAccessRoleArnSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of an IAM role that has permissions to access the Amazon S3 bucket that contains your input files. If the role that you specify doesn’t have the appropriate permissions to access the specified Amazon S3 location, your request fails.</p> <p>IAM role ARNs have the format <code>arn:partition:iam::account:role/role-name-with-path</code>. For example: <code>arn:aws:iam::111122223333:role/Admin</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_identifiers.html#identifiers-arns">IAM ARNs</a>.</p>',
        }),
      ]),
    ),
    Settings: Type.Optional(
      Type.Intersect([
        CallAnalyticsJobSettingsSchema,
        Type.Any({
          description:
            'Specify additional optional settings in your request, including content redaction; allows you to apply custom language models, vocabulary filters, and custom vocabularies to your Call Analytics job.',
        }),
      ]),
    ),
    ChannelDefinitions: Type.Optional(
      Type.Intersect([
        ChannelDefinitionsSchema,
        Type.Any({
          description:
            "Makes it possible to specify which speaker is on which channel. For example, if your agent is the first participant to speak, you would set <code>ChannelId</code> to <code>0</code> (to indicate the first channel) and <code>ParticipantRole</code> to <code>AGENT</code> (to indicate that it's the agent speaking).",
        }),
      ]),
    ),
  },
  { ref: 'StartCallAnalyticsJobRequest' },
)

export type StartCallAnalyticsJobRequest = Static<typeof StartCallAnalyticsJobRequestSchema>

export const StartMedicalTranscriptionJobResponseSchema = Type.Object(
  {
    MedicalTranscriptionJob: Type.Optional(
      Type.Intersect([
        MedicalTranscriptionJobSchema,
        Type.Any({
          description:
            'Provides detailed information about the current medical transcription job, including job status and, if applicable, failure reason.',
        }),
      ]),
    ),
  },
  { ref: 'StartMedicalTranscriptionJobResponse' },
)

export type StartMedicalTranscriptionJobResponse = Static<
  typeof StartMedicalTranscriptionJobResponseSchema
>

export const OutputBucketNameSchema = Type.String({
  ref: 'OutputBucketName',
  pattern: '[a-z0-9][\\.\\-a-z0-9]{1,61}[a-z0-9]',
  maxLength: 64,
})

export type OutputBucketName = Static<typeof OutputBucketNameSchema>

export const OutputKeySchema = Type.String({
  ref: 'OutputKey',
  pattern: "[a-zA-Z0-9-_.!*'()/]{1,1024}$",
  minLength: 1,
  maxLength: 1024,
})

export type OutputKey = Static<typeof OutputKeySchema>

export const KMSEncryptionContextMapSchema = Type.Record(Type.String(), NonEmptyStringSchema, {
  ref: 'KMSEncryptionContextMap',
  minProperties: 1,
  maxProperties: 10,
})

export type KMSEncryptionContextMap = Static<typeof KMSEncryptionContextMapSchema>

export const StartMedicalTranscriptionJobRequestSchema = Type.Object(
  {
    MedicalTranscriptionJobName: Type.Intersect([
      TranscriptionJobNameSchema,
      Type.Any({
        description:
          '<p>A unique name, chosen by you, for your medical transcription job. The name that you specify is also used as the default name of your transcription output file. If you want to specify a different name for your transcription output, use the <code>OutputKey</code> parameter.</p> <p>This name is case sensitive, cannot contain spaces, and must be unique within an Amazon Web Services account. If you try to create a new job with the same name as an existing job, you get a <code>ConflictException</code> error.</p>',
      }),
    ]),
    LanguageCode: Type.Intersect([
      LanguageCodeSchema,
      Type.Any({
        description:
          'The language code that represents the language spoken in the input media file. US English (<code>en-US</code>) is the only valid value for medical transcription jobs. Any other value you enter for language code results in a <code>BadRequestException</code> error.',
      }),
    ]),
    MediaSampleRateHertz: Type.Optional(
      Type.Intersect([
        MedicalMediaSampleRateHertzSchema,
        Type.Any({
          description:
            "<p>The sample rate, in hertz, of the audio track in your input media file.</p> <p>If you don't specify the media sample rate, Amazon Transcribe Medical determines it for you. If you specify the sample rate, it must match the rate detected by Amazon Transcribe Medical; if there's a mismatch between the value that you specify and the value detected, your job fails. Therefore, in most cases, it's advised to omit <code>MediaSampleRateHertz</code> and let Amazon Transcribe Medical determine the sample rate.</p>",
        }),
      ]),
    ),
    MediaFormat: Type.Optional(
      Type.Intersect([
        MediaFormatSchema,
        Type.Any({ description: 'Specify the format of your input media file.' }),
      ]),
    ),
    Media: MediaSchema,
    OutputBucketName: Type.Intersect([
      OutputBucketNameSchema,
      Type.Any({
        description:
          '<p>The name of the Amazon S3 bucket where you want your medical transcription output stored. Do not include the <code>S3://</code> prefix of the specified bucket.</p> <p>If you want your output to go to a sub-folder of this bucket, specify it using the <code>OutputKey</code> parameter; <code>OutputBucketName</code> only accepts the name of a bucket.</p> <p>For example, if you want your output stored in <code>S3://DOC-EXAMPLE-BUCKET</code>, set <code>OutputBucketName</code> to <code>DOC-EXAMPLE-BUCKET</code>. However, if you want your output stored in <code>S3://DOC-EXAMPLE-BUCKET/test-files/</code>, set <code>OutputBucketName</code> to <code>DOC-EXAMPLE-BUCKET</code> and <code>OutputKey</code> to <code>test-files/</code>.</p> <p>Note that Amazon Transcribe must have permission to use the specified location. You can change Amazon S3 permissions using the <a href="https://console.aws.amazon.com/s3">Amazon Web Services Management Console</a>. See also <a href="https://docs.aws.amazon.com/transcribe/latest/dg/security_iam_id-based-policy-examples.html#auth-role-iam-user">Permissions Required for IAM User Roles</a>.</p>',
      }),
    ]),
    OutputKey: Type.Optional(
      Type.Intersect([
        OutputKeySchema,
        Type.Any({
          description:
            "<p>Use in combination with <code>OutputBucketName</code> to specify the output location of your transcript and, optionally, a unique name for your output file. The default name for your transcription output is the same as the name you specified for your medical transcription job (<code>MedicalTranscriptionJobName</code>).</p> <p>Here are some examples of how you can use <code>OutputKey</code>:</p> <ul> <li> <p>If you specify 'DOC-EXAMPLE-BUCKET' as the <code>OutputBucketName</code> and 'my-transcript.json' as the <code>OutputKey</code>, your transcription output path is <code>s3://DOC-EXAMPLE-BUCKET/my-transcript.json</code>.</p> </li> <li> <p>If you specify 'my-first-transcription' as the <code>MedicalTranscriptionJobName</code>, 'DOC-EXAMPLE-BUCKET' as the <code>OutputBucketName</code>, and 'my-transcript' as the <code>OutputKey</code>, your transcription output path is <code>s3://DOC-EXAMPLE-BUCKET/my-transcript/my-first-transcription.json</code>.</p> </li> <li> <p>If you specify 'DOC-EXAMPLE-BUCKET' as the <code>OutputBucketName</code> and 'test-files/my-transcript.json' as the <code>OutputKey</code>, your transcription output path is <code>s3://DOC-EXAMPLE-BUCKET/test-files/my-transcript.json</code>.</p> </li> <li> <p>If you specify 'my-first-transcription' as the <code>MedicalTranscriptionJobName</code>, 'DOC-EXAMPLE-BUCKET' as the <code>OutputBucketName</code>, and 'test-files/my-transcript' as the <code>OutputKey</code>, your transcription output path is <code>s3://DOC-EXAMPLE-BUCKET/test-files/my-transcript/my-first-transcription.json</code>.</p> </li> </ul> <p>If you specify the name of an Amazon S3 bucket sub-folder that doesn't exist, one is created for you.</p>",
        }),
      ]),
    ),
    OutputEncryptionKMSKeyId: Type.Optional(
      Type.Intersect([
        KMSKeyIdSchema,
        Type.Any({
          description:
            "<p>The KMS key you want to use to encrypt your medical transcription output.</p> <p>If using a key located in the <b>current</b> Amazon Web Services account, you can specify your KMS key in one of four ways:</p> <ol> <li> <p>Use the KMS key ID itself. For example, <code>1234abcd-12ab-34cd-56ef-1234567890ab</code>.</p> </li> <li> <p>Use an alias for the KMS key ID. For example, <code>alias/ExampleAlias</code>.</p> </li> <li> <p>Use the Amazon Resource Name (ARN) for the KMS key ID. For example, <code>arn:aws:kms:region:account-ID:key/1234abcd-12ab-34cd-56ef-1234567890ab</code>.</p> </li> <li> <p>Use the ARN for the KMS key alias. For example, <code>arn:aws:kms:region:account-ID:alias/ExampleAlias</code>.</p> </li> </ol> <p>If using a key located in a <b>different</b> Amazon Web Services account than the current Amazon Web Services account, you can specify your KMS key in one of two ways:</p> <ol> <li> <p>Use the ARN for the KMS key ID. For example, <code>arn:aws:kms:region:account-ID:key/1234abcd-12ab-34cd-56ef-1234567890ab</code>.</p> </li> <li> <p>Use the ARN for the KMS key alias. For example, <code>arn:aws:kms:region:account-ID:alias/ExampleAlias</code>.</p> </li> </ol> <p>If you don't specify an encryption key, your output is encrypted with the default Amazon S3 key (SSE-S3).</p> <p>If you specify a KMS key to encrypt your output, you must also specify an output location using the <code>OutputLocation</code> parameter.</p> <p>Note that the role making the request must have permission to use the specified KMS key.</p>",
        }),
      ]),
    ),
    KMSEncryptionContext: Type.Optional(
      Type.Intersect([
        KMSEncryptionContextMapSchema,
        Type.Any({
          description:
            'A map of plain text, non-secret key:value pairs, known as encryption context pairs, that provide an added layer of security for your data. For more information, see <a href="https://docs.aws.amazon.com/transcribe/latest/dg/key-management.html#kms-context">KMS encryption context</a> and <a href="https://docs.aws.amazon.com/transcribe/latest/dg/symmetric-asymmetric.html">Asymmetric keys in KMS</a>.',
        }),
      ]),
    ),
    Settings: Type.Optional(
      Type.Intersect([
        MedicalTranscriptionSettingSchema,
        Type.Any({
          description:
            'Specify additional optional settings in your request, including channel identification, alternative transcriptions, and speaker partitioning. You can use that to apply custom vocabularies to your transcription job.',
        }),
      ]),
    ),
    ContentIdentificationType: Type.Optional(
      Type.Intersect([
        MedicalContentIdentificationTypeSchema,
        Type.Any({
          description:
            'Labels all personal health information (PHI) identified in your transcript. For more information, see <a href="https://docs.aws.amazon.com/transcribe/latest/dg/phi-id.html">Identifying personal health information (PHI) in a transcription</a>.',
        }),
      ]),
    ),
    Specialty: Type.Intersect([
      SpecialtySchema,
      Type.Any({
        description:
          'Specify the predominant medical specialty represented in your media. For batch transcriptions, <code>PRIMARYCARE</code> is the only valid value. If you require additional specialties, refer to .',
      }),
    ]),
    Type: Type.Intersect([
      TypeSchema,
      Type.Any({
        description:
          "<p>Specify whether your input media contains only one person (<code>DICTATION</code>) or contains a conversation between two people (<code>CONVERSATION</code>).</p> <p>For example, <code>DICTATION</code> could be used for a medical professional wanting to transcribe voice memos; <code>CONVERSATION</code> could be used for transcribing the doctor-patient dialogue during the patient's office visit.</p>",
      }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            '<p>Adds one or more custom tags, each in the form of a key:value pair, to a new medical transcription job at the time you start this new job.</p> <p>To learn more about using tags with Amazon Transcribe, refer to <a href="https://docs.aws.amazon.com/transcribe/latest/dg/tagging.html">Tagging resources</a>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'StartMedicalTranscriptionJobRequest' },
)

export type StartMedicalTranscriptionJobRequest = Static<
  typeof StartMedicalTranscriptionJobRequestSchema
>

export const StartTranscriptionJobResponseSchema = Type.Object(
  {
    TranscriptionJob: Type.Optional(
      Type.Intersect([
        TranscriptionJobSchema,
        Type.Any({
          description:
            'Provides detailed information about the current transcription job, including job status and, if applicable, failure reason.',
        }),
      ]),
    ),
  },
  { ref: 'StartTranscriptionJobResponse' },
)

export type StartTranscriptionJobResponse = Static<typeof StartTranscriptionJobResponseSchema>

export const SubtitlesSchema = Type.Object(
  {
    Formats: Type.Optional(
      Type.Intersect([
        SubtitleFormatsSchema,
        Type.Any({
          description:
            'Specify the output format for your subtitle file; if you select both WebVTT (<code>vtt</code>) and SubRip (<code>srt</code>) formats, two output files are generated.',
        }),
      ]),
    ),
    OutputStartIndex: Type.Optional(
      Type.Intersect([
        SubtitleOutputStartIndexSchema,
        Type.Any({
          description:
            "<p>Specify the starting value that is assigned to the first subtitle segment.</p> <p>The default start index for Amazon Transcribe is <code>0</code>, which differs from the more widely used standard of <code>1</code>. If you're uncertain which value to use, we recommend choosing <code>1</code>, as this may improve compatibility with other services.</p>",
        }),
      ]),
    ),
  },
  {
    ref: 'Subtitles',
    description:
      '<p>Generate subtitles for your media file with your transcription request.</p> <p>You can choose a start index of 0 or 1, and you can specify either WebVTT or SubRip (or both) as your output format.</p> <p>Note that your subtitle files are placed in the same location as your transcription output.</p>',
  },
)

export type Subtitles = Static<typeof SubtitlesSchema>

export const StartTranscriptionJobRequestSchema = Type.Object(
  {
    TranscriptionJobName: Type.Intersect([
      TranscriptionJobNameSchema,
      Type.Any({
        description:
          '<p>A unique name, chosen by you, for your transcription job. The name that you specify is also used as the default name of your transcription output file. If you want to specify a different name for your transcription output, use the <code>OutputKey</code> parameter.</p> <p>This name is case sensitive, cannot contain spaces, and must be unique within an Amazon Web Services account. If you try to create a new job with the same name as an existing job, you get a <code>ConflictException</code> error.</p>',
      }),
    ]),
    LanguageCode: Type.Optional(
      Type.Intersect([
        LanguageCodeSchema,
        Type.Any({
          description:
            '<p>The language code that represents the language spoken in the input media file.</p> <p>If you\'re unsure of the language spoken in your media file, consider using <code>IdentifyLanguage</code> or <code>IdentifyMultipleLanguages</code> to enable automatic language identification.</p> <p>Note that you must include one of <code>LanguageCode</code>, <code>IdentifyLanguage</code>, or <code>IdentifyMultipleLanguages</code> in your request. If you include more than one of these parameters, your transcription job fails.</p> <p>For a list of supported languages and their associated language codes, refer to the <a href="https://docs.aws.amazon.com/transcribe/latest/dg/supported-languages.html">Supported languages</a> table.</p> <note> <p>To transcribe speech in Modern Standard Arabic (<code>ar-SA</code>), your media file must be encoded at a sample rate of 16,000 Hz or higher.</p> </note>',
        }),
      ]),
    ),
    MediaSampleRateHertz: Type.Optional(
      Type.Intersect([
        MediaSampleRateHertzSchema,
        Type.Any({
          description:
            "<p>The sample rate, in hertz, of the audio track in your input media file.</p> <p>If you don't specify the media sample rate, Amazon Transcribe determines it for you. If you specify the sample rate, it must match the rate detected by Amazon Transcribe. If there's a mismatch between the value that you specify and the value detected, your job fails. In most cases, you can omit <code>MediaSampleRateHertz</code> and let Amazon Transcribe determine the sample rate.</p>",
        }),
      ]),
    ),
    MediaFormat: Type.Optional(
      Type.Intersect([
        MediaFormatSchema,
        Type.Any({ description: 'Specify the format of your input media file.' }),
      ]),
    ),
    Media: Type.Intersect([
      MediaSchema,
      Type.Any({
        description:
          'Describes the Amazon S3 location of the media file you want to use in your request.',
      }),
    ]),
    OutputBucketName: Type.Optional(
      Type.Intersect([
        OutputBucketNameSchema,
        Type.Any({
          description:
            '<p>The name of the Amazon S3 bucket where you want your transcription output stored. Do not include the <code>S3://</code> prefix of the specified bucket.</p> <p>If you want your output to go to a sub-folder of this bucket, specify it using the <code>OutputKey</code> parameter; <code>OutputBucketName</code> only accepts the name of a bucket.</p> <p>For example, if you want your output stored in <code>S3://DOC-EXAMPLE-BUCKET</code>, set <code>OutputBucketName</code> to <code>DOC-EXAMPLE-BUCKET</code>. However, if you want your output stored in <code>S3://DOC-EXAMPLE-BUCKET/test-files/</code>, set <code>OutputBucketName</code> to <code>DOC-EXAMPLE-BUCKET</code> and <code>OutputKey</code> to <code>test-files/</code>.</p> <p>Note that Amazon Transcribe must have permission to use the specified location. You can change Amazon S3 permissions using the <a href="https://console.aws.amazon.com/s3">Amazon Web Services Management Console</a>. See also <a href="https://docs.aws.amazon.com/transcribe/latest/dg/security_iam_id-based-policy-examples.html#auth-role-iam-user">Permissions Required for IAM User Roles</a>.</p> <p>If you don\'t specify <code>OutputBucketName</code>, your transcript is placed in a service-managed Amazon S3 bucket and you are provided with a URI to access your transcript.</p>',
        }),
      ]),
    ),
    OutputKey: Type.Optional(
      Type.Intersect([
        OutputKeySchema,
        Type.Any({
          description:
            "<p>Use in combination with <code>OutputBucketName</code> to specify the output location of your transcript and, optionally, a unique name for your output file. The default name for your transcription output is the same as the name you specified for your transcription job (<code>TranscriptionJobName</code>).</p> <p>Here are some examples of how you can use <code>OutputKey</code>:</p> <ul> <li> <p>If you specify 'DOC-EXAMPLE-BUCKET' as the <code>OutputBucketName</code> and 'my-transcript.json' as the <code>OutputKey</code>, your transcription output path is <code>s3://DOC-EXAMPLE-BUCKET/my-transcript.json</code>.</p> </li> <li> <p>If you specify 'my-first-transcription' as the <code>TranscriptionJobName</code>, 'DOC-EXAMPLE-BUCKET' as the <code>OutputBucketName</code>, and 'my-transcript' as the <code>OutputKey</code>, your transcription output path is <code>s3://DOC-EXAMPLE-BUCKET/my-transcript/my-first-transcription.json</code>.</p> </li> <li> <p>If you specify 'DOC-EXAMPLE-BUCKET' as the <code>OutputBucketName</code> and 'test-files/my-transcript.json' as the <code>OutputKey</code>, your transcription output path is <code>s3://DOC-EXAMPLE-BUCKET/test-files/my-transcript.json</code>.</p> </li> <li> <p>If you specify 'my-first-transcription' as the <code>TranscriptionJobName</code>, 'DOC-EXAMPLE-BUCKET' as the <code>OutputBucketName</code>, and 'test-files/my-transcript' as the <code>OutputKey</code>, your transcription output path is <code>s3://DOC-EXAMPLE-BUCKET/test-files/my-transcript/my-first-transcription.json</code>.</p> </li> </ul> <p>If you specify the name of an Amazon S3 bucket sub-folder that doesn't exist, one is created for you.</p>",
        }),
      ]),
    ),
    OutputEncryptionKMSKeyId: Type.Optional(
      Type.Intersect([
        KMSKeyIdSchema,
        Type.Any({
          description:
            "<p>The KMS key you want to use to encrypt your transcription output.</p> <p>If using a key located in the <b>current</b> Amazon Web Services account, you can specify your KMS key in one of four ways:</p> <ol> <li> <p>Use the KMS key ID itself. For example, <code>1234abcd-12ab-34cd-56ef-1234567890ab</code>.</p> </li> <li> <p>Use an alias for the KMS key ID. For example, <code>alias/ExampleAlias</code>.</p> </li> <li> <p>Use the Amazon Resource Name (ARN) for the KMS key ID. For example, <code>arn:aws:kms:region:account-ID:key/1234abcd-12ab-34cd-56ef-1234567890ab</code>.</p> </li> <li> <p>Use the ARN for the KMS key alias. For example, <code>arn:aws:kms:region:account-ID:alias/ExampleAlias</code>.</p> </li> </ol> <p>If using a key located in a <b>different</b> Amazon Web Services account than the current Amazon Web Services account, you can specify your KMS key in one of two ways:</p> <ol> <li> <p>Use the ARN for the KMS key ID. For example, <code>arn:aws:kms:region:account-ID:key/1234abcd-12ab-34cd-56ef-1234567890ab</code>.</p> </li> <li> <p>Use the ARN for the KMS key alias. For example, <code>arn:aws:kms:region:account-ID:alias/ExampleAlias</code>.</p> </li> </ol> <p>If you don't specify an encryption key, your output is encrypted with the default Amazon S3 key (SSE-S3).</p> <p>If you specify a KMS key to encrypt your output, you must also specify an output location using the <code>OutputLocation</code> parameter.</p> <p>Note that the role making the request must have permission to use the specified KMS key.</p>",
        }),
      ]),
    ),
    KMSEncryptionContext: Type.Optional(
      Type.Intersect([
        KMSEncryptionContextMapSchema,
        Type.Any({
          description:
            'A map of plain text, non-secret key:value pairs, known as encryption context pairs, that provide an added layer of security for your data. For more information, see <a href="https://docs.aws.amazon.com/transcribe/latest/dg/key-management.html#kms-context">KMS encryption context</a> and <a href="https://docs.aws.amazon.com/transcribe/latest/dg/symmetric-asymmetric.html">Asymmetric keys in KMS</a>.',
        }),
      ]),
    ),
    Settings: Type.Optional(
      Type.Intersect([
        SettingsSchema,
        Type.Any({
          description:
            "<p>Specify additional optional settings in your request, including channel identification, alternative transcriptions, speaker partitioning. You can use that to apply custom vocabularies and vocabulary filters.</p> <p>If you want to include a custom vocabulary or a custom vocabulary filter (or both) with your request but <b>do not</b> want to use automatic language identification, use <code>Settings</code> with the <code>VocabularyName</code> or <code>VocabularyFilterName</code> (or both) sub-parameter.</p> <p>If you're using automatic language identification with your request and want to include a custom language model, a custom vocabulary, or a custom vocabulary filter, use instead the <code/> parameter with the <code>LanguageModelName</code>, <code>VocabularyName</code> or <code>VocabularyFilterName</code> sub-parameters.</p>",
        }),
      ]),
    ),
    ModelSettings: Type.Optional(
      Type.Intersect([
        ModelSettingsSchema,
        Type.Any({
          description:
            '<p>Specify the custom language model you want to include with your transcription job. If you include <code>ModelSettings</code> in your request, you must include the <code>LanguageModelName</code> sub-parameter.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/transcribe/latest/dg/custom-language-models.html">Custom language models</a>.</p>',
        }),
      ]),
    ),
    JobExecutionSettings: Type.Optional(
      Type.Intersect([
        JobExecutionSettingsSchema,
        Type.Any({
          description:
            '<p>Makes it possible to control how your transcription job is processed. Currently, the only <code>JobExecutionSettings</code> modification you can choose is enabling job queueing using the <code>AllowDeferredExecution</code> sub-parameter.</p> <p>If you include <code>JobExecutionSettings</code> in your request, you must also include the sub-parameters: <code>AllowDeferredExecution</code> and <code>DataAccessRoleArn</code>.</p>',
        }),
      ]),
    ),
    ContentRedaction: Type.Optional(
      Type.Intersect([
        ContentRedactionSchema,
        Type.Any({
          description:
            'Makes it possible to redact or flag specified personally identifiable information (PII) in your transcript. If you use <code>ContentRedaction</code>, you must also include the sub-parameters: <code>PiiEntityTypes</code>, <code>RedactionOutput</code>, and <code>RedactionType</code>.',
        }),
      ]),
    ),
    IdentifyLanguage: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>Enables automatic language identification in your transcription job request. Use this parameter if your media file contains only one language. If your media contains multiple languages, use <code>IdentifyMultipleLanguages</code> instead.</p> <p>If you include <code>IdentifyLanguage</code>, you can optionally include a list of language codes, using <code>LanguageOptions</code>, that you think may be present in your media file. Including <code>LanguageOptions</code> restricts <code>IdentifyLanguage</code> to only the language options that you specify, which can improve transcription accuracy.</p> <p>If you want to apply a custom language model, a custom vocabulary, or a custom vocabulary filter to your automatic language identification request, include <code>LanguageIdSettings</code> with the relevant sub-parameters (<code>VocabularyName</code>, <code>LanguageModelName</code>, and <code>VocabularyFilterName</code>). If you include <code>LanguageIdSettings</code>, also include <code>LanguageOptions</code>.</p> <p>Note that you must include one of <code>LanguageCode</code>, <code>IdentifyLanguage</code>, or <code>IdentifyMultipleLanguages</code> in your request. If you include more than one of these parameters, your transcription job fails.</p>',
        }),
      ]),
    ),
    IdentifyMultipleLanguages: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>Enables automatic multi-language identification in your transcription job request. Use this parameter if your media file contains more than one language. If your media contains only one language, use <code>IdentifyLanguage</code> instead.</p> <p>If you include <code>IdentifyMultipleLanguages</code>, you can optionally include a list of language codes, using <code>LanguageOptions</code>, that you think may be present in your media file. Including <code>LanguageOptions</code> restricts <code>IdentifyLanguage</code> to only the language options that you specify, which can improve transcription accuracy.</p> <p>If you want to apply a custom vocabulary or a custom vocabulary filter to your automatic language identification request, include <code>LanguageIdSettings</code> with the relevant sub-parameters (<code>VocabularyName</code> and <code>VocabularyFilterName</code>). If you include <code>LanguageIdSettings</code>, also include <code>LanguageOptions</code>.</p> <p>Note that you must include one of <code>LanguageCode</code>, <code>IdentifyLanguage</code>, or <code>IdentifyMultipleLanguages</code> in your request. If you include more than one of these parameters, your transcription job fails.</p>',
        }),
      ]),
    ),
    LanguageOptions: Type.Optional(
      Type.Intersect([
        LanguageOptionsSchema,
        Type.Any({
          description:
            '<p>You can specify two or more language codes that represent the languages you think may be present in your media. Including more than five is not recommended. If you\'re unsure what languages are present, do not include this parameter.</p> <p>If you include <code>LanguageOptions</code> in your request, you must also include <code>IdentifyLanguage</code>.</p> <p>For more information, refer to <a href="https://docs.aws.amazon.com/transcribe/latest/dg/supported-languages.html">Supported languages</a>.</p> <p>To transcribe speech in Modern Standard Arabic (<code>ar-SA</code>), your media file must be encoded at a sample rate of 16,000 Hz or higher.</p>',
        }),
      ]),
    ),
    Subtitles: Type.Optional(
      Type.Intersect([
        SubtitlesSchema,
        Type.Any({
          description:
            'Produces subtitle files for your input media. You can specify WebVTT (*.vtt) and SubRip (*.srt) formats.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            '<p>Adds one or more custom tags, each in the form of a key:value pair, to a new transcription job at the time you start this new job.</p> <p>To learn more about using tags with Amazon Transcribe, refer to <a href="https://docs.aws.amazon.com/transcribe/latest/dg/tagging.html">Tagging resources</a>.</p>',
        }),
      ]),
    ),
    LanguageIdSettings: Type.Optional(
      Type.Intersect([
        LanguageIdSettingsMapSchema,
        Type.Any({
          description:
            "<p>If using automatic language identification in your request and you want to apply a custom language model, a custom vocabulary, or a custom vocabulary filter, include <code>LanguageIdSettings</code> with the relevant sub-parameters (<code>VocabularyName</code>, <code>LanguageModelName</code>, and <code>VocabularyFilterName</code>). Note that multi-language identification (<code>IdentifyMultipleLanguages</code>) doesn't support custom language models.</p> <p> <code>LanguageIdSettings</code> supports two to five language codes. Each language code you include can have an associated custom language model, custom vocabulary, and custom vocabulary filter. The language codes that you specify must match the languages of the associated custom language models, custom vocabularies, and custom vocabulary filters.</p> <p>It's recommended that you include <code>LanguageOptions</code> when using <code>LanguageIdSettings</code> to ensure that the correct language dialect is identified. For example, if you specify a custom vocabulary that is in <code>en-US</code> but Amazon Transcribe determines that the language spoken in your media is <code>en-AU</code>, your custom vocabulary <i>is not</i> applied to your transcription. If you include <code>LanguageOptions</code> and include <code>en-US</code> as the only English language dialect, your custom vocabulary <i>is</i> applied to your transcription.</p> <p>If you want to include a custom language model with your request but <b>do not</b> want to use automatic language identification, use instead the <code/> parameter with the <code>LanguageModelName</code> sub-parameter. If you want to include a custom vocabulary or a custom vocabulary filter (or both) with your request but <b>do not</b> want to use automatic language identification, use instead the <code/> parameter with the <code>VocabularyName</code> or <code>VocabularyFilterName</code> (or both) sub-parameter.</p>",
        }),
      ]),
    ),
    ToxicityDetection: Type.Optional(
      Type.Intersect([
        ToxicityDetectionSchema,
        Type.Any({
          description:
            '<p>Enables toxic speech detection in your transcript. If you include <code>ToxicityDetection</code> in your request, you must also include <code>ToxicityCategories</code>.</p> <p>For information on the types of toxic speech Amazon Transcribe can detect, see <a href="https://docs.aws.amazon.com/transcribe/latest/dg/toxic-language.html">Detecting toxic speech</a>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'StartTranscriptionJobRequest' },
)

export type StartTranscriptionJobRequest = Static<typeof StartTranscriptionJobRequestSchema>

export const TagResourceResponseSchema = Type.Object({}, { ref: 'TagResourceResponse' })

export type TagResourceResponse = Static<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      TranscribeArnSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) of the resource you want to tag. ARNs have the format <code>arn:partition:service:region:account-id:resource-type/resource-id</code>.</p> <p>For example, <code>arn:aws:transcribe:us-west-2:111122223333:transcription-job/transcription-job-name</code>.</p> <p>Valid values for <code>resource-type</code> are: <code>transcription-job</code>, <code>medical-transcription-job</code>, <code>vocabulary</code>, <code>medical-vocabulary</code>, <code>vocabulary-filter</code>, and <code>language-model</code>.</p>',
      }),
    ]),
    Tags: Type.Intersect([
      TagListSchema,
      Type.Any({
        description:
          '<p>Adds one or more custom tags, each in the form of a key:value pair, to the specified resource.</p> <p>To learn more about using tags with Amazon Transcribe, refer to <a href="https://docs.aws.amazon.com/transcribe/latest/dg/tagging.html">Tagging resources</a>.</p>',
      }),
    ]),
  },
  { ref: 'TagResourceRequest' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const UntagResourceResponseSchema = Type.Object({}, { ref: 'UntagResourceResponse' })

export type UntagResourceResponse = Static<typeof UntagResourceResponseSchema>

export const TagKeyListSchema = Type.Array(TagKeySchema, {
  ref: 'TagKeyList',
  minItems: 1,
  maxItems: 200,
})

export type TagKeyList = Static<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      TranscribeArnSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) of the Amazon Transcribe resource you want to remove tags from. ARNs have the format <code>arn:partition:service:region:account-id:resource-type/resource-id</code>.</p> <p>For example, <code>arn:aws:transcribe:us-west-2:111122223333:transcription-job/transcription-job-name</code>.</p> <p>Valid values for <code>resource-type</code> are: <code>transcription-job</code>, <code>medical-transcription-job</code>, <code>vocabulary</code>, <code>medical-vocabulary</code>, <code>vocabulary-filter</code>, and <code>language-model</code>.</p>',
      }),
    ]),
    TagKeys: Type.Intersect([
      TagKeyListSchema,
      Type.Any({
        description:
          'Removes the specified tag keys from the specified Amazon Transcribe resource.',
      }),
    ]),
  },
  { ref: 'UntagResourceRequest' },
)

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdateCallAnalyticsCategoryResponseSchema = Type.Object(
  {
    CategoryProperties: Type.Optional(
      Type.Intersect([
        CategoryPropertiesSchema,
        Type.Any({
          description:
            'Provides you with the properties of the Call Analytics category you specified in your <code>UpdateCallAnalyticsCategory</code> request.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateCallAnalyticsCategoryResponse' },
)

export type UpdateCallAnalyticsCategoryResponse = Static<
  typeof UpdateCallAnalyticsCategoryResponseSchema
>

export const UpdateCallAnalyticsCategoryRequestSchema = Type.Object(
  {
    CategoryName: Type.Intersect([
      CategoryNameSchema,
      Type.Any({
        description:
          'The name of the Call Analytics category you want to update. Category names are case sensitive.',
      }),
    ]),
    Rules: Type.Intersect([
      RuleListSchema,
      Type.Any({
        description:
          'The rules used for the updated Call Analytics category. The rules you provide in this field replace the ones that are currently being used in the specified category.',
      }),
    ]),
    InputType: Type.Optional(
      Type.Intersect([
        InputTypeSchema,
        Type.Any({
          description:
            'Choose whether you want to update a real-time or a post-call category. The input type you specify must match the input type specified when the category was created. For example, if you created a category with the <code>POST_CALL</code> input type, you must use <code>POST_CALL</code> as the input type when updating this category.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateCallAnalyticsCategoryRequest' },
)

export type UpdateCallAnalyticsCategoryRequest = Static<
  typeof UpdateCallAnalyticsCategoryRequestSchema
>

export const UpdateMedicalVocabularyResponseSchema = Type.Object(
  {
    VocabularyName: Type.Optional(
      Type.Intersect([
        VocabularyNameSchema,
        Type.Any({ description: 'The name of the updated custom medical vocabulary.' }),
      ]),
    ),
    LanguageCode: Type.Optional(
      Type.Intersect([
        LanguageCodeSchema,
        Type.Any({
          description:
            'The language code you selected for your custom medical vocabulary. US English (<code>en-US</code>) is the only language supported with Amazon Transcribe Medical.',
        }),
      ]),
    ),
    LastModifiedTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description:
            "<p>The date and time the specified custom medical vocabulary was last updated.</p> <p>Timestamps are in the format <code>YYYY-MM-DD'T'HH:MM:SS.SSSSSS-UTC</code>. For example, <code>2022-05-04T12:32:58.761000-07:00</code> represents 12:32 PM UTC-7 on May 4, 2022.</p>",
        }),
      ]),
    ),
    VocabularyState: Type.Optional(
      Type.Intersect([
        VocabularyStateSchema,
        Type.Any({
          description:
            'The processing state of your custom medical vocabulary. If the state is <code>READY</code>, you can use the custom vocabulary in a <code>StartMedicalTranscriptionJob</code> request.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateMedicalVocabularyResponse' },
)

export type UpdateMedicalVocabularyResponse = Static<typeof UpdateMedicalVocabularyResponseSchema>

export const UpdateMedicalVocabularyRequestSchema = Type.Object(
  {
    VocabularyName: Type.Intersect([
      VocabularyNameSchema,
      Type.Any({
        description:
          'The name of the custom medical vocabulary you want to update. Custom medical vocabulary names are case sensitive.',
      }),
    ]),
    LanguageCode: Type.Intersect([
      LanguageCodeSchema,
      Type.Any({
        description:
          'The language code that represents the language of the entries in the custom vocabulary you want to update. US English (<code>en-US</code>) is the only language supported with Amazon Transcribe Medical.',
      }),
    ]),
    VocabularyFileUri: Type.Intersect([
      UriSchema,
      Type.Any({
        description:
          "<p>The Amazon S3 location of the text file that contains your custom medical vocabulary. The URI must be located in the same Amazon Web Services Region as the resource you're calling.</p> <p>Here's an example URI path: <code>s3://DOC-EXAMPLE-BUCKET/my-vocab-file.txt</code> </p>",
      }),
    ]),
  },
  { ref: 'UpdateMedicalVocabularyRequest' },
)

export type UpdateMedicalVocabularyRequest = Static<typeof UpdateMedicalVocabularyRequestSchema>

export const UpdateVocabularyResponseSchema = Type.Object(
  {
    VocabularyName: Type.Optional(
      Type.Intersect([
        VocabularyNameSchema,
        Type.Any({ description: 'The name of the updated custom vocabulary.' }),
      ]),
    ),
    LanguageCode: Type.Optional(
      Type.Intersect([
        LanguageCodeSchema,
        Type.Any({ description: 'The language code you selected for your custom vocabulary.' }),
      ]),
    ),
    LastModifiedTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description:
            "<p>The date and time the specified custom vocabulary was last updated.</p> <p>Timestamps are in the format <code>YYYY-MM-DD'T'HH:MM:SS.SSSSSS-UTC</code>. For example, <code>2022-05-04T12:32:58.761000-07:00</code> represents 12:32 PM UTC-7 on May 4, 2022.</p>",
        }),
      ]),
    ),
    VocabularyState: Type.Optional(
      Type.Intersect([
        VocabularyStateSchema,
        Type.Any({
          description:
            'The processing state of your custom vocabulary. If the state is <code>READY</code>, you can use the custom vocabulary in a <code>StartTranscriptionJob</code> request.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateVocabularyResponse' },
)

export type UpdateVocabularyResponse = Static<typeof UpdateVocabularyResponseSchema>

export const UpdateVocabularyRequestSchema = Type.Object(
  {
    VocabularyName: Type.Intersect([
      VocabularyNameSchema,
      Type.Any({
        description:
          'The name of the custom vocabulary you want to update. Custom vocabulary names are case sensitive.',
      }),
    ]),
    LanguageCode: Type.Intersect([
      LanguageCodeSchema,
      Type.Any({
        description:
          '<p>The language code that represents the language of the entries in the custom vocabulary you want to update. Each custom vocabulary must contain terms in only one language.</p> <p>A custom vocabulary can only be used to transcribe files in the same language as the custom vocabulary. For example, if you create a custom vocabulary using US English (<code>en-US</code>), you can only apply this custom vocabulary to files that contain English audio.</p> <p>For a list of supported languages and their associated language codes, refer to the <a href="https://docs.aws.amazon.com/transcribe/latest/dg/supported-languages.html">Supported languages</a> table.</p>',
      }),
    ]),
    Phrases: Type.Optional(
      Type.Intersect([
        PhrasesSchema,
        Type.Any({
          description:
            '<p>Use this parameter if you want to update your custom vocabulary by including all desired terms, as comma-separated values, within your request. The other option for updating your custom vocabulary is to save your entries in a text file and upload them to an Amazon S3 bucket, then specify the location of your file using the <code>VocabularyFileUri</code> parameter.</p> <p>Note that if you include <code>Phrases</code> in your request, you cannot use <code>VocabularyFileUri</code>; you must choose one or the other.</p> <p>Each language has a character set that contains all allowed characters for that specific language. If you use unsupported characters, your custom vocabulary filter request fails. Refer to <a href="https://docs.aws.amazon.com/transcribe/latest/dg/charsets.html">Character Sets for Custom Vocabularies</a> to get the character set for your language.</p>',
        }),
      ]),
    ),
    VocabularyFileUri: Type.Optional(
      Type.Intersect([
        UriSchema,
        Type.Any({
          description:
            "<p>The Amazon S3 location of the text file that contains your custom vocabulary. The URI must be located in the same Amazon Web Services Region as the resource you're calling.</p> <p>Here's an example URI path: <code>s3://DOC-EXAMPLE-BUCKET/my-vocab-file.txt</code> </p> <p>Note that if you include <code>VocabularyFileUri</code> in your request, you cannot use the <code>Phrases</code> flag; you must choose one or the other.</p>",
        }),
      ]),
    ),
    DataAccessRoleArn: Type.Optional(
      Type.Intersect([
        DataAccessRoleArnSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of an IAM role that has permissions to access the Amazon S3 bucket that contains your input files (in this case, your custom vocabulary). If the role that you specify doesn’t have the appropriate permissions to access the specified Amazon S3 location, your request fails.</p> <p>IAM role ARNs have the format <code>arn:partition:iam::account:role/role-name-with-path</code>. For example: <code>arn:aws:iam::111122223333:role/Admin</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_identifiers.html#identifiers-arns">IAM ARNs</a>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'UpdateVocabularyRequest' },
)

export type UpdateVocabularyRequest = Static<typeof UpdateVocabularyRequestSchema>

export const UpdateVocabularyFilterResponseSchema = Type.Object(
  {
    VocabularyFilterName: Type.Optional(
      Type.Intersect([
        VocabularyFilterNameSchema,
        Type.Any({ description: 'The name of the updated custom vocabulary filter.' }),
      ]),
    ),
    LanguageCode: Type.Optional(
      Type.Intersect([
        LanguageCodeSchema,
        Type.Any({
          description: 'The language code you selected for your custom vocabulary filter.',
        }),
      ]),
    ),
    LastModifiedTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description:
            "<p>The date and time the specified custom vocabulary filter was last updated.</p> <p>Timestamps are in the format <code>YYYY-MM-DD'T'HH:MM:SS.SSSSSS-UTC</code>. For example, <code>2022-05-04T12:32:58.761000-07:00</code> represents 12:32 PM UTC-7 on May 4, 2022.</p>",
        }),
      ]),
    ),
  },
  { ref: 'UpdateVocabularyFilterResponse' },
)

export type UpdateVocabularyFilterResponse = Static<typeof UpdateVocabularyFilterResponseSchema>

export const UpdateVocabularyFilterRequestSchema = Type.Object(
  {
    VocabularyFilterName: Type.Intersect([
      VocabularyFilterNameSchema,
      Type.Any({
        description:
          'The name of the custom vocabulary filter you want to update. Custom vocabulary filter names are case sensitive.',
      }),
    ]),
    Words: Type.Optional(
      Type.Intersect([
        WordsSchema,
        Type.Any({
          description:
            '<p>Use this parameter if you want to update your custom vocabulary filter by including all desired terms, as comma-separated values, within your request. The other option for updating your vocabulary filter is to save your entries in a text file and upload them to an Amazon S3 bucket, then specify the location of your file using the <code>VocabularyFilterFileUri</code> parameter.</p> <p>Note that if you include <code>Words</code> in your request, you cannot use <code>VocabularyFilterFileUri</code>; you must choose one or the other.</p> <p>Each language has a character set that contains all allowed characters for that specific language. If you use unsupported characters, your custom vocabulary filter request fails. Refer to <a href="https://docs.aws.amazon.com/transcribe/latest/dg/charsets.html">Character Sets for Custom Vocabularies</a> to get the character set for your language.</p>',
        }),
      ]),
    ),
    VocabularyFilterFileUri: Type.Optional(
      Type.Intersect([
        UriSchema,
        Type.Any({
          description:
            "<p>The Amazon S3 location of the text file that contains your custom vocabulary filter terms. The URI must be located in the same Amazon Web Services Region as the resource you're calling.</p> <p>Here's an example URI path: <code>s3://DOC-EXAMPLE-BUCKET/my-vocab-filter-file.txt</code> </p> <p>Note that if you include <code>VocabularyFilterFileUri</code> in your request, you cannot use <code>Words</code>; you must choose one or the other.</p>",
        }),
      ]),
    ),
    DataAccessRoleArn: Type.Optional(
      Type.Intersect([
        DataAccessRoleArnSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of an IAM role that has permissions to access the Amazon S3 bucket that contains your input files (in this case, your custom vocabulary filter). If the role that you specify doesn’t have the appropriate permissions to access the specified Amazon S3 location, your request fails.</p> <p>IAM role ARNs have the format <code>arn:partition:iam::account:role/role-name-with-path</code>. For example: <code>arn:aws:iam::111122223333:role/Admin</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_identifiers.html#identifiers-arns">IAM ARNs</a>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'UpdateVocabularyFilterRequest' },
)

export type UpdateVocabularyFilterRequest = Static<typeof UpdateVocabularyFilterRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzDateParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzAlgorithmParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzCredentialParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSecurityTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignatureParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignedHeadersParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
