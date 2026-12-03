import { t } from 'elysia'

export const CategoryNameSchema = t.String({
  pattern: '^[0-9a-zA-Z._-]+',
  minLength: 1,
  maxLength: 200,
})

export const TimestampMillisecondsSchema = t.Integer({ minimum: 0, maximum: 14400000 })

export const AbsoluteTimeRangeSchema = t.Object(
  {
    StartTime: t.Optional(t.Intersect([TimestampMillisecondsSchema, t.Unknown()])),
    EndTime: t.Optional(t.Intersect([TimestampMillisecondsSchema, t.Unknown()])),
    First: t.Optional(t.Intersect([TimestampMillisecondsSchema, t.Unknown()])),
    Last: t.Optional(t.Intersect([TimestampMillisecondsSchema, t.Unknown()])),
  },
  {
    description:
      '<p>A time range, in milliseconds, between two points in your media file.</p> <p>You can use <code>StartTime</code> and <code>EndTime</code> to search a custom segment. For example, setting <code>StartTime</code> to 10000 and <code>EndTime</code> to 50000 only searches for your specified criteria in the audio contained between the 10,000 millisecond mark and the 50,000 millisecond mark of your media file. You must use <code>StartTime</code> and <code>EndTime</code> as a set; that is, if you include one, you must include both.</p> <p>You can use also <code>First</code> to search from the start of the audio until the time that you specify, or <code>Last</code> to search from the time that you specify until the end of the audio. For example, setting <code>First</code> to 50000 only searches for your specified criteria in the audio contained between the start of the media file to the 50,000 millisecond mark. You can use <code>First</code> and <code>Last</code> independently of each other.</p> <p>If you prefer to use percentage instead of milliseconds, see .</p>',
  },
)

export const PercentageSchema = t.Integer({ minimum: 0, maximum: 100 })

export const RelativeTimeRangeSchema = t.Object(
  {
    StartPercentage: t.Optional(t.Intersect([PercentageSchema, t.Unknown()])),
    EndPercentage: t.Optional(t.Intersect([PercentageSchema, t.Unknown()])),
    First: t.Optional(t.Intersect([PercentageSchema, t.Unknown()])),
    Last: t.Optional(t.Intersect([PercentageSchema, t.Unknown()])),
  },
  {
    description:
      '<p>A time range, in percentage, between two points in your media file.</p> <p>You can use <code>StartPercentage</code> and <code>EndPercentage</code> to search a custom segment. For example, setting <code>StartPercentage</code> to 10 and <code>EndPercentage</code> to 50 only searches for your specified criteria in the audio contained between the 10 percent mark and the 50 percent mark of your media file.</p> <p>You can use also <code>First</code> to search from the start of the media file until the time that you specify. Or use <code>Last</code> to search from the time that you specify until the end of the media file. For example, setting <code>First</code> to 10 only searches for your specified criteria in the audio contained in the first 10 percent of the media file.</p> <p>If you prefer to use milliseconds instead of percentage, see .</p>',
  },
)

export const BooleanSchema = t.Boolean()

export const NonTalkTimeFilterSchema = t.Object(
  {
    Threshold: t.Optional(t.Intersect([TimestampMillisecondsSchema, t.Unknown()])),
    AbsoluteTimeRange: t.Optional(t.Intersect([AbsoluteTimeRangeSchema, t.Unknown()])),
    RelativeTimeRange: t.Optional(t.Intersect([RelativeTimeRangeSchema, t.Unknown()])),
    Negate: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Flag the presence or absence of periods of silence in your Call Analytics transcription output.</p> <p>Rules using <code>NonTalkTimeFilter</code> are designed to match:</p> <ul> <li> <p>The presence of silence at specified periods throughout the call</p> </li> <li> <p>The presence of speech at specified periods throughout the call</p> </li> </ul> <p>See <a href="https://docs.aws.amazon.com/transcribe/latest/dg/tca-categories-batch.html#tca-rules-batch">Rule criteria for post-call categories</a> for usage examples.</p>',
  },
)

export const ParticipantRoleSchema = t.UnionEnum(['AGENT', 'CUSTOMER'], { default: undefined })

export const InterruptionFilterSchema = t.Object(
  {
    Threshold: t.Optional(t.Intersect([TimestampMillisecondsSchema, t.Unknown()])),
    ParticipantRole: t.Optional(t.Intersect([ParticipantRoleSchema, t.Unknown()])),
    AbsoluteTimeRange: t.Optional(t.Intersect([AbsoluteTimeRangeSchema, t.Unknown()])),
    RelativeTimeRange: t.Optional(t.Intersect([RelativeTimeRangeSchema, t.Unknown()])),
    Negate: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Flag the presence or absence of interruptions in your Call Analytics transcription output.</p> <p>Rules using <code>InterruptionFilter</code> are designed to match:</p> <ul> <li> <p>Instances where an agent interrupts a customer</p> </li> <li> <p>Instances where a customer interrupts an agent</p> </li> <li> <p>Either participant interrupting the other</p> </li> <li> <p>A lack of interruptions</p> </li> </ul> <p>See <a href="https://docs.aws.amazon.com/transcribe/latest/dg/tca-categories-batch.html#tca-rules-batch">Rule criteria for post-call categories</a> for usage examples.</p>',
  },
)

export const TranscriptFilterTypeSchema = t.Literal('EXACT')

export const NonEmptyStringSchema = t.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 2000 })

export const StringTargetListSchema = t.Array(NonEmptyStringSchema, { minItems: 1 })

export const TranscriptFilterSchema = t.Object(
  {
    TranscriptFilterType: t.Intersect([TranscriptFilterTypeSchema, t.Unknown()]),
    AbsoluteTimeRange: t.Optional(t.Intersect([AbsoluteTimeRangeSchema, t.Unknown()])),
    RelativeTimeRange: t.Optional(t.Intersect([RelativeTimeRangeSchema, t.Unknown()])),
    ParticipantRole: t.Optional(t.Intersect([ParticipantRoleSchema, t.Unknown()])),
    Negate: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Targets: t.Intersect([StringTargetListSchema, t.Unknown()]),
  },
  {
    description:
      '<p>Flag the presence or absence of specific words or phrases detected in your Call Analytics transcription output.</p> <p>Rules using <code>TranscriptFilter</code> are designed to match:</p> <ul> <li> <p>Custom words or phrases spoken by the agent, the customer, or both</p> </li> <li> <p>Custom words or phrases <b>not</b> spoken by the agent, the customer, or either</p> </li> <li> <p>Custom words or phrases that occur at a specific time frame</p> </li> </ul> <p>See <a href="https://docs.aws.amazon.com/transcribe/latest/dg/tca-categories-batch.html#tca-rules-batch">Rule criteria for post-call categories</a> and <a href="https://docs.aws.amazon.com/transcribe/latest/dg/tca-categories-stream.html#tca-rules-stream">Rule criteria for streaming categories</a> for usage examples.</p>',
  },
)

export const SentimentValueSchema = t.UnionEnum(['POSITIVE', 'NEGATIVE', 'NEUTRAL', 'MIXED'], {
  default: undefined,
})

export const SentimentValueListSchema = t.Array(SentimentValueSchema, { minItems: 1, maxItems: 1 })

export const SentimentFilterSchema = t.Object(
  {
    Sentiments: t.Intersect([SentimentValueListSchema, t.Unknown()]),
    AbsoluteTimeRange: t.Optional(t.Intersect([AbsoluteTimeRangeSchema, t.Unknown()])),
    RelativeTimeRange: t.Optional(t.Intersect([RelativeTimeRangeSchema, t.Unknown()])),
    ParticipantRole: t.Optional(t.Intersect([ParticipantRoleSchema, t.Unknown()])),
    Negate: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Flag the presence or absence of specific sentiments detected in your Call Analytics transcription output.</p> <p>Rules using <code>SentimentFilter</code> are designed to match:</p> <ul> <li> <p>The presence or absence of a positive sentiment felt by the customer, agent, or both at specified points in the call</p> </li> <li> <p>The presence or absence of a negative sentiment felt by the customer, agent, or both at specified points in the call</p> </li> <li> <p>The presence or absence of a neutral sentiment felt by the customer, agent, or both at specified points in the call</p> </li> <li> <p>The presence or absence of a mixed sentiment felt by the customer, the agent, or both at specified points in the call</p> </li> </ul> <p>See <a href="https://docs.aws.amazon.com/transcribe/latest/dg/tca-categories-batch.html#tca-rules-batch">Rule criteria for post-call categories</a> for usage examples.</p>',
  },
)

export const RuleSchema = t.Object(
  {
    NonTalkTimeFilter: t.Optional(t.Intersect([NonTalkTimeFilterSchema, t.Unknown()])),
    InterruptionFilter: t.Optional(t.Intersect([InterruptionFilterSchema, t.Unknown()])),
    TranscriptFilter: t.Optional(t.Intersect([TranscriptFilterSchema, t.Unknown()])),
    SentimentFilter: t.Optional(t.Intersect([SentimentFilterSchema, t.Unknown()])),
  },
  {
    description:
      '<p>A rule is a set of criteria that you can specify to flag an attribute in your Call Analytics output. Rules define a Call Analytics category.</p> <p>Rules can include these parameters: , , , and .</p> <p>To learn more about Call Analytics rules and categories, see <a href="https://docs.aws.amazon.com/transcribe/latest/dg/tca-categories-batch.html">Creating categories for post-call transcriptions</a> and <a href="https://docs.aws.amazon.com/transcribe/latest/dg/tca-categories-stream.html">Creating categories for real-time transcriptions</a>.</p> <p>To learn more about Call Analytics, see <a href="https://docs.aws.amazon.com/transcribe/latest/dg/call-analytics.html">Analyzing call center audio with Call Analytics</a>.</p>',
  },
)

export const RuleListSchema = t.Array(RuleSchema, { minItems: 1, maxItems: 20 })

export const DateTimeSchema = t.Date()

export const InputTypeSchema = t.UnionEnum(['REAL_TIME', 'POST_CALL'], { default: undefined })

export const CategoryPropertiesSchema = t.Object(
  {
    CategoryName: t.Optional(t.Intersect([CategoryNameSchema, t.Unknown()])),
    Rules: t.Optional(t.Intersect([RuleListSchema, t.Unknown()])),
    CreateTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    LastUpdateTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    InputType: t.Optional(t.Intersect([InputTypeSchema, t.Unknown()])),
  },
  {
    description:
      'Provides you with the properties of the Call Analytics category you specified in your request. This includes the list of rules that define the specified category.',
  },
)

export const CreateCallAnalyticsCategoryResponseSchema = t.Object({
  CategoryProperties: t.Optional(t.Intersect([CategoryPropertiesSchema, t.Unknown()])),
})

export const CreateCallAnalyticsCategoryRequestSchema = t.Object(
  {
    CategoryName: t.Intersect([CategoryNameSchema, t.Unknown()]),
    Rules: t.Intersect([RuleListSchema, t.Unknown()]),
    InputType: t.Optional(t.Intersect([InputTypeSchema, t.Unknown()])),
  },
  { title: 'CreateCallAnalyticsCategoryRequest' },
)

export const BadRequestExceptionSchema = t.Unknown()

export const LimitExceededExceptionSchema = t.Unknown()

export const InternalFailureExceptionSchema = t.Unknown()

export const ConflictExceptionSchema = t.Unknown()

export const CLMLanguageCodeSchema = t.UnionEnum(
  ['en-US', 'hi-IN', 'es-US', 'en-GB', 'en-AU', 'de-DE', 'ja-JP'],
  { default: undefined },
)

export const BaseModelNameSchema = t.UnionEnum(['NarrowBand', 'WideBand'], { default: undefined })

export const ModelNameSchema = t.String({
  pattern: '^[0-9a-zA-Z._-]+',
  minLength: 1,
  maxLength: 200,
})

export const UriSchema = t.String({
  pattern: '(s3://|http(s*)://).+',
  minLength: 1,
  maxLength: 2000,
})

export const DataAccessRoleArnSchema = t.String({
  pattern:
    '^arn:(aws|aws-cn|aws-us-gov|aws-iso-{0,1}[a-z]{0,1}):iam::[0-9]{0,63}:role/[A-Za-z0-9:_/+=,@.-]{0,1024}$',
  minLength: 20,
  maxLength: 2048,
})

export const InputDataConfigSchema = t.Object(
  {
    S3Uri: t.Intersect([UriSchema, t.Unknown()]),
    TuningDataS3Uri: t.Optional(t.Intersect([UriSchema, t.Unknown()])),
    DataAccessRoleArn: t.Intersect([DataAccessRoleArnSchema, t.Unknown()]),
  },
  {
    description:
      '<p>Contains the Amazon S3 location of the training data you want to use to create a new custom language model, and permissions to access this location.</p> <p>When using <code>InputDataConfig</code>, you must include these sub-parameters: <code>S3Uri</code> and <code>DataAccessRoleArn</code>. You can optionally include <code>TuningDataS3Uri</code>.</p>',
  },
)

export const ModelStatusSchema = t.UnionEnum(['IN_PROGRESS', 'FAILED', 'COMPLETED'], {
  default: undefined,
})

export const CreateLanguageModelResponseSchema = t.Object({
  LanguageCode: t.Optional(t.Intersect([CLMLanguageCodeSchema, t.Unknown()])),
  BaseModelName: t.Optional(t.Intersect([BaseModelNameSchema, t.Unknown()])),
  ModelName: t.Optional(t.Intersect([ModelNameSchema, t.Unknown()])),
  InputDataConfig: t.Optional(t.Intersect([InputDataConfigSchema, t.Unknown()])),
  ModelStatus: t.Optional(t.Intersect([ModelStatusSchema, t.Unknown()])),
})

export const TagKeySchema = t.String({ minLength: 1, maxLength: 128 })

export const TagValueSchema = t.String({ minLength: 0, maxLength: 256 })

export const TagSchema = t.Object(
  {
    Key: t.Intersect([TagKeySchema, t.Unknown()]),
    Value: t.Intersect([TagValueSchema, t.Unknown()]),
  },
  {
    description:
      '<p>Adds metadata, in the form of a key:value pair, to the specified resource.</p> <p>For example, you could add the tag <code>Department:Sales</code> to a resource to indicate that it pertains to your organization\'s sales department. You can also use tags for tag-based access control.</p> <p>To learn more about tagging, see <a href="https://docs.aws.amazon.com/transcribe/latest/dg/tagging.html">Tagging resources</a>.</p>',
  },
)

export const TagListSchema = t.Array(TagSchema, { minItems: 1, maxItems: 200 })

export const CreateLanguageModelRequestSchema = t.Object(
  {
    LanguageCode: t.Intersect([CLMLanguageCodeSchema, t.Unknown()]),
    BaseModelName: t.Intersect([BaseModelNameSchema, t.Unknown()]),
    ModelName: t.Intersect([ModelNameSchema, t.Unknown()]),
    InputDataConfig: t.Intersect([InputDataConfigSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateLanguageModelRequest' },
)

export const VocabularyNameSchema = t.String({
  pattern: '^[0-9a-zA-Z._-]+',
  minLength: 1,
  maxLength: 200,
})

export const LanguageCodeSchema = t.UnionEnum(
  [
    'af-ZA',
    'ar-AE',
    'ar-SA',
    'da-DK',
    'de-CH',
    'de-DE',
    'en-AB',
    'en-AU',
    'en-GB',
    'en-IE',
    'en-IN',
    'en-US',
    'en-WL',
    'es-ES',
    'es-US',
    'fa-IR',
    'fr-CA',
    'fr-FR',
    'he-IL',
    'hi-IN',
    'id-ID',
    'it-IT',
    'ja-JP',
    'ko-KR',
    'ms-MY',
    'nl-NL',
    'pt-BR',
    'pt-PT',
    'ru-RU',
    'ta-IN',
    'te-IN',
    'tr-TR',
    'zh-CN',
    'zh-TW',
    'th-TH',
    'en-ZA',
    'en-NZ',
    'vi-VN',
    'sv-SE',
  ],
  { default: undefined },
)

export const VocabularyStateSchema = t.UnionEnum(['PENDING', 'READY', 'FAILED'], {
  default: undefined,
})

export const FailureReasonSchema = t.String()

export const CreateMedicalVocabularyResponseSchema = t.Object({
  VocabularyName: t.Optional(t.Intersect([VocabularyNameSchema, t.Unknown()])),
  LanguageCode: t.Optional(t.Intersect([LanguageCodeSchema, t.Unknown()])),
  VocabularyState: t.Optional(t.Intersect([VocabularyStateSchema, t.Unknown()])),
  LastModifiedTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
  FailureReason: t.Optional(t.Intersect([FailureReasonSchema, t.Unknown()])),
})

export const CreateMedicalVocabularyRequestSchema = t.Object(
  {
    VocabularyName: t.Intersect([VocabularyNameSchema, t.Unknown()]),
    LanguageCode: t.Intersect([LanguageCodeSchema, t.Unknown()]),
    VocabularyFileUri: t.Intersect([UriSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateMedicalVocabularyRequest' },
)

export const CreateVocabularyResponseSchema = t.Object({
  VocabularyName: t.Optional(t.Intersect([VocabularyNameSchema, t.Unknown()])),
  LanguageCode: t.Optional(t.Intersect([LanguageCodeSchema, t.Unknown()])),
  VocabularyState: t.Optional(t.Intersect([VocabularyStateSchema, t.Unknown()])),
  LastModifiedTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
  FailureReason: t.Optional(t.Intersect([FailureReasonSchema, t.Unknown()])),
})

export const PhraseSchema = t.String({ pattern: '.+', minLength: 0, maxLength: 256 })

export const PhrasesSchema = t.Array(PhraseSchema)

export const CreateVocabularyRequestSchema = t.Object(
  {
    VocabularyName: t.Intersect([VocabularyNameSchema, t.Unknown()]),
    LanguageCode: t.Intersect([LanguageCodeSchema, t.Unknown()]),
    Phrases: t.Optional(t.Intersect([PhrasesSchema, t.Unknown()])),
    VocabularyFileUri: t.Optional(t.Intersect([UriSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    DataAccessRoleArn: t.Optional(t.Intersect([DataAccessRoleArnSchema, t.Unknown()])),
  },
  { title: 'CreateVocabularyRequest' },
)

export const VocabularyFilterNameSchema = t.String({
  pattern: '^[0-9a-zA-Z._-]+',
  minLength: 1,
  maxLength: 200,
})

export const CreateVocabularyFilterResponseSchema = t.Object({
  VocabularyFilterName: t.Optional(t.Intersect([VocabularyFilterNameSchema, t.Unknown()])),
  LanguageCode: t.Optional(t.Intersect([LanguageCodeSchema, t.Unknown()])),
  LastModifiedTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
})

export const WordSchema = t.String({ minLength: 1, maxLength: 256 })

export const WordsSchema = t.Array(WordSchema, { minItems: 1 })

export const CreateVocabularyFilterRequestSchema = t.Object(
  {
    VocabularyFilterName: t.Intersect([VocabularyFilterNameSchema, t.Unknown()]),
    LanguageCode: t.Intersect([LanguageCodeSchema, t.Unknown()]),
    Words: t.Optional(t.Intersect([WordsSchema, t.Unknown()])),
    VocabularyFilterFileUri: t.Optional(t.Intersect([UriSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    DataAccessRoleArn: t.Optional(t.Intersect([DataAccessRoleArnSchema, t.Unknown()])),
  },
  { title: 'CreateVocabularyFilterRequest' },
)

export const DeleteCallAnalyticsCategoryResponseSchema = t.Object({})

export const DeleteCallAnalyticsCategoryRequestSchema = t.Object(
  { CategoryName: t.Intersect([CategoryNameSchema, t.Unknown()]) },
  { title: 'DeleteCallAnalyticsCategoryRequest' },
)

export const NotFoundExceptionSchema = t.Unknown()

export const DeleteCallAnalyticsJobResponseSchema = t.Object({})

export const CallAnalyticsJobNameSchema = t.String({
  pattern: '^[0-9a-zA-Z._-]+',
  minLength: 1,
  maxLength: 200,
})

export const DeleteCallAnalyticsJobRequestSchema = t.Object(
  { CallAnalyticsJobName: t.Intersect([CallAnalyticsJobNameSchema, t.Unknown()]) },
  { title: 'DeleteCallAnalyticsJobRequest' },
)

export const DeleteLanguageModelRequestSchema = t.Object(
  { ModelName: t.Intersect([ModelNameSchema, t.Unknown()]) },
  { title: 'DeleteLanguageModelRequest' },
)

export const TranscriptionJobNameSchema = t.String({
  pattern: '^[0-9a-zA-Z._-]+',
  minLength: 1,
  maxLength: 200,
})

export const DeleteMedicalTranscriptionJobRequestSchema = t.Object(
  { MedicalTranscriptionJobName: t.Intersect([TranscriptionJobNameSchema, t.Unknown()]) },
  { title: 'DeleteMedicalTranscriptionJobRequest' },
)

export const DeleteMedicalVocabularyRequestSchema = t.Object(
  { VocabularyName: t.Intersect([VocabularyNameSchema, t.Unknown()]) },
  { title: 'DeleteMedicalVocabularyRequest' },
)

export const DeleteTranscriptionJobRequestSchema = t.Object(
  { TranscriptionJobName: t.Intersect([TranscriptionJobNameSchema, t.Unknown()]) },
  { title: 'DeleteTranscriptionJobRequest' },
)

export const DeleteVocabularyRequestSchema = t.Object(
  { VocabularyName: t.Intersect([VocabularyNameSchema, t.Unknown()]) },
  { title: 'DeleteVocabularyRequest' },
)

export const DeleteVocabularyFilterRequestSchema = t.Object(
  { VocabularyFilterName: t.Intersect([VocabularyFilterNameSchema, t.Unknown()]) },
  { title: 'DeleteVocabularyFilterRequest' },
)

export const LanguageModelSchema = t.Object(
  {
    ModelName: t.Optional(t.Intersect([ModelNameSchema, t.Unknown()])),
    CreateTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    LastModifiedTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    LanguageCode: t.Optional(t.Intersect([CLMLanguageCodeSchema, t.Unknown()])),
    BaseModelName: t.Optional(t.Intersect([BaseModelNameSchema, t.Unknown()])),
    ModelStatus: t.Optional(t.Intersect([ModelStatusSchema, t.Unknown()])),
    UpgradeAvailability: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    FailureReason: t.Optional(t.Intersect([FailureReasonSchema, t.Unknown()])),
    InputDataConfig: t.Optional(t.Intersect([InputDataConfigSchema, t.Unknown()])),
  },
  {
    description:
      "<p>Provides information about a custom language model, including:</p> <ul> <li> <p>The base model name</p> </li> <li> <p>When the model was created</p> </li> <li> <p>The location of the files used to train the model</p> </li> <li> <p>When the model was last modified</p> </li> <li> <p>The name you chose for the model</p> </li> <li> <p>The model's language</p> </li> <li> <p>The model's processing state</p> </li> <li> <p>Any available upgrades for the base model</p> </li> </ul>",
  },
)

export const DescribeLanguageModelResponseSchema = t.Object({
  LanguageModel: t.Optional(t.Intersect([LanguageModelSchema, t.Unknown()])),
})

export const DescribeLanguageModelRequestSchema = t.Object(
  { ModelName: t.Intersect([ModelNameSchema, t.Unknown()]) },
  { title: 'DescribeLanguageModelRequest' },
)

export const GetCallAnalyticsCategoryResponseSchema = t.Object({
  CategoryProperties: t.Optional(t.Intersect([CategoryPropertiesSchema, t.Unknown()])),
})

export const GetCallAnalyticsCategoryRequestSchema = t.Object(
  { CategoryName: t.Intersect([CategoryNameSchema, t.Unknown()]) },
  { title: 'GetCallAnalyticsCategoryRequest' },
)

export const CallAnalyticsJobStatusSchema = t.UnionEnum(
  ['QUEUED', 'IN_PROGRESS', 'FAILED', 'COMPLETED'],
  { default: undefined },
)

export const MediaSampleRateHertzSchema = t.Integer({ minimum: 8000, maximum: 48000 })

export const MediaFormatSchema = t.UnionEnum(['mp3', 'mp4', 'wav', 'flac', 'ogg', 'amr', 'webm'], {
  default: undefined,
})

export const MediaSchema = t.Object(
  {
    MediaFileUri: t.Optional(t.Intersect([UriSchema, t.Unknown()])),
    RedactedMediaFileUri: t.Optional(t.Intersect([UriSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Describes the Amazon S3 location of the media file you want to use in your request.</p> <p>For information on supported media formats, refer to the <a href="https://docs.aws.amazon.com/APIReference/API_StartTranscriptionJob.html#transcribe-StartTranscriptionJob-request-MediaFormat">MediaFormat</a> parameter or the <a href="https://docs.aws.amazon.com/transcribe/latest/dg/how-input.html#how-input-audio">Media formats</a> section in the Amazon S3 Developer Guide.</p>',
  },
)

export const TranscriptSchema = t.Object(
  {
    TranscriptFileUri: t.Optional(t.Intersect([UriSchema, t.Unknown()])),
    RedactedTranscriptFileUri: t.Optional(t.Intersect([UriSchema, t.Unknown()])),
  },
  { description: 'Provides you with the Amazon S3 URI you can use to access your transcript.' },
)

export const IdentifiedLanguageScoreSchema = t.Number({ format: 'float' })

export const VocabularyFilterMethodSchema = t.UnionEnum(['remove', 'mask', 'tag'], {
  default: undefined,
})

export const RedactionTypeSchema = t.Literal('PII')

export const RedactionOutputSchema = t.UnionEnum(['redacted', 'redacted_and_unredacted'], {
  default: undefined,
})

export const PiiEntityTypeSchema = t.UnionEnum(
  [
    'BANK_ACCOUNT_NUMBER',
    'BANK_ROUTING',
    'CREDIT_DEBIT_NUMBER',
    'CREDIT_DEBIT_CVV',
    'CREDIT_DEBIT_EXPIRY',
    'PIN',
    'EMAIL',
    'ADDRESS',
    'NAME',
    'PHONE',
    'SSN',
    'ALL',
  ],
  { default: undefined },
)

export const PiiEntityTypesSchema = t.Array(PiiEntityTypeSchema, { minItems: 0, maxItems: 11 })

export const ContentRedactionSchema = t.Object(
  {
    RedactionType: t.Intersect([RedactionTypeSchema, t.Unknown()]),
    RedactionOutput: t.Intersect([RedactionOutputSchema, t.Unknown()]),
    PiiEntityTypes: t.Optional(t.Intersect([PiiEntityTypesSchema, t.Unknown()])),
  },
  {
    description:
      'Makes it possible to redact or flag specified personally identifiable information (PII) in your transcript. If you use <code>ContentRedaction</code>, you must also include the sub-parameters: <code>PiiEntityTypes</code>, <code>RedactionOutput</code>, and <code>RedactionType</code>.',
  },
)

export const LanguageOptionsSchema = t.Array(LanguageCodeSchema, { minItems: 1 })

export const LanguageIdSettingsSchema = t.Object(
  {
    VocabularyName: t.Optional(t.Intersect([VocabularyNameSchema, t.Unknown()])),
    VocabularyFilterName: t.Optional(t.Intersect([VocabularyFilterNameSchema, t.Unknown()])),
    LanguageModelName: t.Optional(t.Intersect([ModelNameSchema, t.Unknown()])),
  },
  {
    description:
      "<p>If using automatic language identification in your request and you want to apply a custom language model, a custom vocabulary, or a custom vocabulary filter, include <code>LanguageIdSettings</code> with the relevant sub-parameters (<code>VocabularyName</code>, <code>LanguageModelName</code>, and <code>VocabularyFilterName</code>). Note that multi-language identification (<code>IdentifyMultipleLanguages</code>) doesn't support custom language models.</p> <p> <code>LanguageIdSettings</code> supports two to five language codes. Each language code you include can have an associated custom language model, custom vocabulary, and custom vocabulary filter. The language codes that you specify must match the languages of the associated custom language models, custom vocabularies, and custom vocabulary filters.</p> <p>It's recommended that you include <code>LanguageOptions</code> when using <code>LanguageIdSettings</code> to ensure that the correct language dialect is identified. For example, if you specify a custom vocabulary that is in <code>en-US</code> but Amazon Transcribe determines that the language spoken in your media is <code>en-AU</code>, your custom vocabulary <i>is not</i> applied to your transcription. If you include <code>LanguageOptions</code> and include <code>en-US</code> as the only English language dialect, your custom vocabulary <i>is</i> applied to your transcription.</p> <p>If you want to include a custom language model with your request but <b>do not</b> want to use automatic language identification, use instead the <code/> parameter with the <code>LanguageModelName</code> sub-parameter. If you want to include a custom vocabulary or a custom vocabulary filter (or both) with your request but <b>do not</b> want to use automatic language identification, use instead the <code/> parameter with the <code>VocabularyName</code> or <code>VocabularyFilterName</code> (or both) sub-parameter.</p>",
  },
)

export const LanguageIdSettingsMapSchema = t.Record(t.String(), LanguageIdSettingsSchema, {
  minProperties: 1,
  maxProperties: 5,
})

export const CallAnalyticsJobSettingsSchema = t.Object(
  {
    VocabularyName: t.Optional(t.Intersect([VocabularyNameSchema, t.Unknown()])),
    VocabularyFilterName: t.Optional(t.Intersect([VocabularyFilterNameSchema, t.Unknown()])),
    VocabularyFilterMethod: t.Optional(t.Intersect([VocabularyFilterMethodSchema, t.Unknown()])),
    LanguageModelName: t.Optional(t.Intersect([ModelNameSchema, t.Unknown()])),
    ContentRedaction: t.Optional(ContentRedactionSchema),
    LanguageOptions: t.Optional(t.Intersect([LanguageOptionsSchema, t.Unknown()])),
    LanguageIdSettings: t.Optional(t.Intersect([LanguageIdSettingsMapSchema, t.Unknown()])),
  },
  {
    description:
      'Provides additional optional settings for your request, including content redaction, automatic language identification; allows you to apply custom language models, custom vocabulary filters, and custom vocabularies.',
  },
)

export const ChannelIdSchema = t.Integer({ minimum: 0, maximum: 1 })

export const ChannelDefinitionSchema = t.Object(
  {
    ChannelId: t.Optional(t.Intersect([ChannelIdSchema, t.Unknown()])),
    ParticipantRole: t.Optional(t.Intersect([ParticipantRoleSchema, t.Unknown()])),
  },
  {
    description:
      "Makes it possible to specify which speaker is on which channel. For example, if your agent is the first participant to speak, you would set <code>ChannelId</code> to <code>0</code> (to indicate the first channel) and <code>ParticipantRole</code> to <code>AGENT</code> (to indicate that it's the agent speaking).",
  },
)

export const ChannelDefinitionsSchema = t.Array(ChannelDefinitionSchema, {
  minItems: 2,
  maxItems: 2,
})

export const CallAnalyticsJobSchema = t.Object(
  {
    CallAnalyticsJobName: t.Optional(t.Intersect([CallAnalyticsJobNameSchema, t.Unknown()])),
    CallAnalyticsJobStatus: t.Optional(t.Intersect([CallAnalyticsJobStatusSchema, t.Unknown()])),
    LanguageCode: t.Optional(t.Intersect([LanguageCodeSchema, t.Unknown()])),
    MediaSampleRateHertz: t.Optional(t.Intersect([MediaSampleRateHertzSchema, t.Unknown()])),
    MediaFormat: t.Optional(t.Intersect([MediaFormatSchema, t.Unknown()])),
    Media: t.Optional(t.Intersect([MediaSchema, t.Unknown()])),
    Transcript: t.Optional(TranscriptSchema),
    StartTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    CompletionTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    FailureReason: t.Optional(t.Intersect([FailureReasonSchema, t.Unknown()])),
    DataAccessRoleArn: t.Optional(t.Intersect([DataAccessRoleArnSchema, t.Unknown()])),
    IdentifiedLanguageScore: t.Optional(t.Intersect([IdentifiedLanguageScoreSchema, t.Unknown()])),
    Settings: t.Optional(t.Intersect([CallAnalyticsJobSettingsSchema, t.Unknown()])),
    ChannelDefinitions: t.Optional(t.Intersect([ChannelDefinitionsSchema, t.Unknown()])),
  },
  {
    description:
      "<p>Provides detailed information about a Call Analytics job.</p> <p>To view the job's status, refer to <code>CallAnalyticsJobStatus</code>. If the status is <code>COMPLETED</code>, the job is finished. You can find your completed transcript at the URI specified in <code>TranscriptFileUri</code>. If the status is <code>FAILED</code>, <code>FailureReason</code> provides details on why your transcription job failed.</p> <p>If you enabled personally identifiable information (PII) redaction, the redacted transcript appears at the location specified in <code>RedactedTranscriptFileUri</code>.</p> <p>If you chose to redact the audio in your media file, you can find your redacted media file at the location specified in the <code>RedactedMediaFileUri</code> field of your response.</p>",
  },
)

export const GetCallAnalyticsJobResponseSchema = t.Object({
  CallAnalyticsJob: t.Optional(t.Intersect([CallAnalyticsJobSchema, t.Unknown()])),
})

export const GetCallAnalyticsJobRequestSchema = t.Object(
  { CallAnalyticsJobName: t.Intersect([CallAnalyticsJobNameSchema, t.Unknown()]) },
  { title: 'GetCallAnalyticsJobRequest' },
)

export const TranscriptionJobStatusSchema = t.UnionEnum(
  ['QUEUED', 'IN_PROGRESS', 'FAILED', 'COMPLETED'],
  { default: undefined },
)

export const MedicalMediaSampleRateHertzSchema = t.Integer({ minimum: 16000, maximum: 48000 })

export const MedicalTranscriptSchema = t.Object(
  { TranscriptFileUri: t.Optional(t.Intersect([UriSchema, t.Unknown()])) },
  { description: 'Provides you with the Amazon S3 URI you can use to access your transcript.' },
)

export const MaxSpeakersSchema = t.Integer({ minimum: 2, maximum: 10 })

export const MaxAlternativesSchema = t.Integer({ minimum: 2, maximum: 10 })

export const MedicalTranscriptionSettingSchema = t.Object(
  {
    ShowSpeakerLabels: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    MaxSpeakerLabels: t.Optional(t.Intersect([MaxSpeakersSchema, t.Unknown()])),
    ChannelIdentification: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ShowAlternatives: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    MaxAlternatives: t.Optional(t.Intersect([MaxAlternativesSchema, t.Unknown()])),
    VocabularyName: t.Optional(t.Intersect([VocabularyNameSchema, t.Unknown()])),
  },
  {
    description:
      'Allows additional optional settings in your request, including channel identification, alternative transcriptions, and speaker partitioning. You can use that to apply custom vocabularies to your medical transcription job.',
  },
)

export const MedicalContentIdentificationTypeSchema = t.Literal('PHI')

export const SpecialtySchema = t.Literal('PRIMARYCARE')

export const TypeSchema = t.UnionEnum(['CONVERSATION', 'DICTATION'], { default: undefined })

export const MedicalTranscriptionJobSchema = t.Object(
  {
    MedicalTranscriptionJobName: t.Optional(t.Intersect([TranscriptionJobNameSchema, t.Unknown()])),
    TranscriptionJobStatus: t.Optional(t.Intersect([TranscriptionJobStatusSchema, t.Unknown()])),
    LanguageCode: t.Optional(t.Intersect([LanguageCodeSchema, t.Unknown()])),
    MediaSampleRateHertz: t.Optional(t.Intersect([MedicalMediaSampleRateHertzSchema, t.Unknown()])),
    MediaFormat: t.Optional(t.Intersect([MediaFormatSchema, t.Unknown()])),
    Media: t.Optional(MediaSchema),
    Transcript: t.Optional(t.Intersect([MedicalTranscriptSchema, t.Unknown()])),
    StartTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    CompletionTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    FailureReason: t.Optional(t.Intersect([FailureReasonSchema, t.Unknown()])),
    Settings: t.Optional(t.Intersect([MedicalTranscriptionSettingSchema, t.Unknown()])),
    ContentIdentificationType: t.Optional(
      t.Intersect([MedicalContentIdentificationTypeSchema, t.Unknown()]),
    ),
    Specialty: t.Optional(t.Intersect([SpecialtySchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([TypeSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Provides detailed information about a medical transcription job.</p> <p>To view the status of the specified medical transcription job, check the <code>TranscriptionJobStatus</code> field. If the status is <code>COMPLETED</code>, the job is finished and you can find the results at the location specified in <code>TranscriptFileUri</code>. If the status is <code>FAILED</code>, <code>FailureReason</code> provides details on why your transcription job failed.</p>',
  },
)

export const GetMedicalTranscriptionJobResponseSchema = t.Object({
  MedicalTranscriptionJob: t.Optional(t.Intersect([MedicalTranscriptionJobSchema, t.Unknown()])),
})

export const GetMedicalTranscriptionJobRequestSchema = t.Object(
  { MedicalTranscriptionJobName: t.Intersect([TranscriptionJobNameSchema, t.Unknown()]) },
  { title: 'GetMedicalTranscriptionJobRequest' },
)

export const GetMedicalVocabularyResponseSchema = t.Object({
  VocabularyName: t.Optional(t.Intersect([VocabularyNameSchema, t.Unknown()])),
  LanguageCode: t.Optional(t.Intersect([LanguageCodeSchema, t.Unknown()])),
  VocabularyState: t.Optional(t.Intersect([VocabularyStateSchema, t.Unknown()])),
  LastModifiedTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
  FailureReason: t.Optional(t.Intersect([FailureReasonSchema, t.Unknown()])),
  DownloadUri: t.Optional(t.Intersect([UriSchema, t.Unknown()])),
})

export const GetMedicalVocabularyRequestSchema = t.Object(
  { VocabularyName: t.Intersect([VocabularyNameSchema, t.Unknown()]) },
  { title: 'GetMedicalVocabularyRequest' },
)

export const SettingsSchema = t.Object(
  {
    VocabularyName: t.Optional(t.Intersect([VocabularyNameSchema, t.Unknown()])),
    ShowSpeakerLabels: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    MaxSpeakerLabels: t.Optional(t.Intersect([MaxSpeakersSchema, t.Unknown()])),
    ChannelIdentification: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ShowAlternatives: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    MaxAlternatives: t.Optional(t.Intersect([MaxAlternativesSchema, t.Unknown()])),
    VocabularyFilterName: t.Optional(t.Intersect([VocabularyFilterNameSchema, t.Unknown()])),
    VocabularyFilterMethod: t.Optional(t.Intersect([VocabularyFilterMethodSchema, t.Unknown()])),
  },
  {
    description:
      'Allows additional optional settings in your request, including channel identification, alternative transcriptions, and speaker partitioning. You can use that to apply custom vocabularies to your transcription job.',
  },
)

export const ModelSettingsSchema = t.Object(
  { LanguageModelName: t.Optional(t.Intersect([ModelNameSchema, t.Unknown()])) },
  {
    description:
      "<p>Provides the name of the custom language model that was included in the specified transcription job.</p> <p>Only use <code>ModelSettings</code> with the <code>LanguageModelName</code> sub-parameter if you're <b>not</b> using automatic language identification (<code/>). If using <code>LanguageIdSettings</code> in your request, this parameter contains a <code>LanguageModelName</code> sub-parameter.</p>",
  },
)

export const JobExecutionSettingsSchema = t.Object(
  {
    AllowDeferredExecution: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    DataAccessRoleArn: t.Optional(t.Intersect([DataAccessRoleArnSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Makes it possible to control how your transcription job is processed. Currently, the only <code>JobExecutionSettings</code> modification you can choose is enabling job queueing using the <code>AllowDeferredExecution</code> sub-parameter.</p> <p>If you include <code>JobExecutionSettings</code> in your request, you must also include the sub-parameters: <code>AllowDeferredExecution</code> and <code>DataAccessRoleArn</code>.</p>',
  },
)

export const DurationInSecondsSchema = t.Number({ format: 'float' })

export const LanguageCodeItemSchema = t.Object(
  {
    LanguageCode: t.Optional(t.Intersect([LanguageCodeSchema, t.Unknown()])),
    DurationInSeconds: t.Optional(t.Intersect([DurationInSecondsSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information on the speech contained in a discreet utterance when multi-language identification is enabled in your request. This utterance represents a block of speech consisting of one language, preceded or followed by a block of speech in a different language.',
  },
)

export const LanguageCodeListSchema = t.Array(LanguageCodeItemSchema)

export const SubtitleFormatSchema = t.UnionEnum(['vtt', 'srt'], { default: undefined })

export const SubtitleFormatsSchema = t.Array(SubtitleFormatSchema)

export const SubtitleFileUrisSchema = t.Array(UriSchema)

export const SubtitleOutputStartIndexSchema = t.Integer({ minimum: 0, maximum: 1 })

export const SubtitlesOutputSchema = t.Object(
  {
    Formats: t.Optional(t.Intersect([SubtitleFormatsSchema, t.Unknown()])),
    SubtitleFileUris: t.Optional(t.Intersect([SubtitleFileUrisSchema, t.Unknown()])),
    OutputStartIndex: t.Optional(t.Intersect([SubtitleOutputStartIndexSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information about your subtitle file, including format, start index, and Amazon S3 location.',
  },
)

export const ToxicityCategorySchema = t.Literal('ALL')

export const ToxicityCategoriesSchema = t.Array(ToxicityCategorySchema, {
  minItems: 1,
  maxItems: 1,
})

export const ToxicityDetectionSettingsSchema = t.Object(
  { ToxicityCategories: t.Intersect([ToxicityCategoriesSchema, t.Unknown()]) },
  {
    description:
      'Contains <code>ToxicityCategories</code>, which is a required parameter if you want to enable toxicity detection (<code>ToxicityDetection</code>) in your transcription request.',
  },
)

export const ToxicityDetectionSchema = t.Array(ToxicityDetectionSettingsSchema, {
  minItems: 1,
  maxItems: 1,
})

export const TranscriptionJobSchema = t.Object(
  {
    TranscriptionJobName: t.Optional(t.Intersect([TranscriptionJobNameSchema, t.Unknown()])),
    TranscriptionJobStatus: t.Optional(t.Intersect([TranscriptionJobStatusSchema, t.Unknown()])),
    LanguageCode: t.Optional(t.Intersect([LanguageCodeSchema, t.Unknown()])),
    MediaSampleRateHertz: t.Optional(t.Intersect([MediaSampleRateHertzSchema, t.Unknown()])),
    MediaFormat: t.Optional(t.Intersect([MediaFormatSchema, t.Unknown()])),
    Media: t.Optional(t.Intersect([MediaSchema, t.Unknown()])),
    Transcript: t.Optional(t.Intersect([TranscriptSchema, t.Unknown()])),
    StartTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    CompletionTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    FailureReason: t.Optional(t.Intersect([FailureReasonSchema, t.Unknown()])),
    Settings: t.Optional(t.Intersect([SettingsSchema, t.Unknown()])),
    ModelSettings: t.Optional(t.Intersect([ModelSettingsSchema, t.Unknown()])),
    JobExecutionSettings: t.Optional(t.Intersect([JobExecutionSettingsSchema, t.Unknown()])),
    ContentRedaction: t.Optional(t.Intersect([ContentRedactionSchema, t.Unknown()])),
    IdentifyLanguage: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    IdentifyMultipleLanguages: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    LanguageOptions: t.Optional(t.Intersect([LanguageOptionsSchema, t.Unknown()])),
    IdentifiedLanguageScore: t.Optional(t.Intersect([IdentifiedLanguageScoreSchema, t.Unknown()])),
    LanguageCodes: t.Optional(t.Intersect([LanguageCodeListSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    Subtitles: t.Optional(t.Intersect([SubtitlesOutputSchema, t.Unknown()])),
    LanguageIdSettings: t.Optional(t.Intersect([LanguageIdSettingsMapSchema, t.Unknown()])),
    ToxicityDetection: t.Optional(t.Intersect([ToxicityDetectionSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Provides detailed information about a transcription job.</p> <p>To view the status of the specified transcription job, check the <code>TranscriptionJobStatus</code> field. If the status is <code>COMPLETED</code>, the job is finished and you can find the results at the location specified in <code>TranscriptFileUri</code>. If the status is <code>FAILED</code>, <code>FailureReason</code> provides details on why your transcription job failed.</p> <p>If you enabled content redaction, the redacted transcript can be found at the location specified in <code>RedactedTranscriptFileUri</code>.</p>',
  },
)

export const GetTranscriptionJobResponseSchema = t.Object({
  TranscriptionJob: t.Optional(t.Intersect([TranscriptionJobSchema, t.Unknown()])),
})

export const GetTranscriptionJobRequestSchema = t.Object(
  { TranscriptionJobName: t.Intersect([TranscriptionJobNameSchema, t.Unknown()]) },
  { title: 'GetTranscriptionJobRequest' },
)

export const GetVocabularyResponseSchema = t.Object({
  VocabularyName: t.Optional(t.Intersect([VocabularyNameSchema, t.Unknown()])),
  LanguageCode: t.Optional(t.Intersect([LanguageCodeSchema, t.Unknown()])),
  VocabularyState: t.Optional(t.Intersect([VocabularyStateSchema, t.Unknown()])),
  LastModifiedTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
  FailureReason: t.Optional(t.Intersect([FailureReasonSchema, t.Unknown()])),
  DownloadUri: t.Optional(t.Intersect([UriSchema, t.Unknown()])),
})

export const GetVocabularyRequestSchema = t.Object(
  { VocabularyName: t.Intersect([VocabularyNameSchema, t.Unknown()]) },
  { title: 'GetVocabularyRequest' },
)

export const GetVocabularyFilterResponseSchema = t.Object({
  VocabularyFilterName: t.Optional(t.Intersect([VocabularyFilterNameSchema, t.Unknown()])),
  LanguageCode: t.Optional(t.Intersect([LanguageCodeSchema, t.Unknown()])),
  LastModifiedTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
  DownloadUri: t.Optional(t.Intersect([UriSchema, t.Unknown()])),
})

export const GetVocabularyFilterRequestSchema = t.Object(
  { VocabularyFilterName: t.Intersect([VocabularyFilterNameSchema, t.Unknown()]) },
  { title: 'GetVocabularyFilterRequest' },
)

export const NextTokenSchema = t.String({ pattern: '.+', maxLength: 8192 })

export const CategoryPropertiesListSchema = t.Array(CategoryPropertiesSchema)

export const ListCallAnalyticsCategoriesResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  Categories: t.Optional(t.Intersect([CategoryPropertiesListSchema, t.Unknown()])),
})

export const MaxResultsSchema = t.Integer({ minimum: 1, maximum: 100 })

export const ListCallAnalyticsCategoriesRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListCallAnalyticsCategoriesRequest' },
)

export const CallAnalyticsJobSummarySchema = t.Object(
  {
    CallAnalyticsJobName: t.Optional(t.Intersect([CallAnalyticsJobNameSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    StartTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    CompletionTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    LanguageCode: t.Optional(t.Intersect([LanguageCodeSchema, t.Unknown()])),
    CallAnalyticsJobStatus: t.Optional(t.Intersect([CallAnalyticsJobStatusSchema, t.Unknown()])),
    FailureReason: t.Optional(t.Intersect([FailureReasonSchema, t.Unknown()])),
  },
  { description: 'Provides detailed information about a specific Call Analytics job.' },
)

export const CallAnalyticsJobSummariesSchema = t.Array(CallAnalyticsJobSummarySchema)

export const ListCallAnalyticsJobsResponseSchema = t.Object({
  Status: t.Optional(t.Intersect([CallAnalyticsJobStatusSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  CallAnalyticsJobSummaries: t.Optional(
    t.Intersect([CallAnalyticsJobSummariesSchema, t.Unknown()]),
  ),
})

export const ListCallAnalyticsJobsRequestSchema = t.Object(
  {
    Status: t.Optional(t.Intersect([CallAnalyticsJobStatusSchema, t.Unknown()])),
    JobNameContains: t.Optional(t.Intersect([CallAnalyticsJobNameSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListCallAnalyticsJobsRequest' },
)

export const ModelsSchema = t.Array(LanguageModelSchema)

export const ListLanguageModelsResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  Models: t.Optional(t.Intersect([ModelsSchema, t.Unknown()])),
})

export const ListLanguageModelsRequestSchema = t.Object(
  {
    StatusEquals: t.Optional(t.Intersect([ModelStatusSchema, t.Unknown()])),
    NameContains: t.Optional(t.Intersect([ModelNameSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListLanguageModelsRequest' },
)

export const OutputLocationTypeSchema = t.UnionEnum(['CUSTOMER_BUCKET', 'SERVICE_BUCKET'], {
  default: undefined,
})

export const MedicalTranscriptionJobSummarySchema = t.Object(
  {
    MedicalTranscriptionJobName: t.Optional(t.Intersect([TranscriptionJobNameSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    StartTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    CompletionTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    LanguageCode: t.Optional(t.Intersect([LanguageCodeSchema, t.Unknown()])),
    TranscriptionJobStatus: t.Optional(t.Intersect([TranscriptionJobStatusSchema, t.Unknown()])),
    FailureReason: t.Optional(t.Intersect([FailureReasonSchema, t.Unknown()])),
    OutputLocationType: t.Optional(t.Intersect([OutputLocationTypeSchema, t.Unknown()])),
    Specialty: t.Optional(t.Intersect([SpecialtySchema, t.Unknown()])),
    ContentIdentificationType: t.Optional(
      t.Intersect([MedicalContentIdentificationTypeSchema, t.Unknown()]),
    ),
    Type: t.Optional(t.Intersect([TypeSchema, t.Unknown()])),
  },
  { description: 'Provides detailed information about a specific medical transcription job.' },
)

export const MedicalTranscriptionJobSummariesSchema = t.Array(MedicalTranscriptionJobSummarySchema)

export const ListMedicalTranscriptionJobsResponseSchema = t.Object({
  Status: t.Optional(t.Intersect([TranscriptionJobStatusSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  MedicalTranscriptionJobSummaries: t.Optional(
    t.Intersect([MedicalTranscriptionJobSummariesSchema, t.Unknown()]),
  ),
})

export const ListMedicalTranscriptionJobsRequestSchema = t.Object(
  {
    Status: t.Optional(t.Intersect([TranscriptionJobStatusSchema, t.Unknown()])),
    JobNameContains: t.Optional(t.Intersect([TranscriptionJobNameSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListMedicalTranscriptionJobsRequest' },
)

export const VocabularyInfoSchema = t.Object(
  {
    VocabularyName: t.Optional(t.Intersect([VocabularyNameSchema, t.Unknown()])),
    LanguageCode: t.Optional(t.Intersect([LanguageCodeSchema, t.Unknown()])),
    LastModifiedTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    VocabularyState: t.Optional(t.Intersect([VocabularyStateSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information about a custom vocabulary, including the language of the custom vocabulary, when it was last modified, its name, and the processing state.',
  },
)

export const VocabulariesSchema = t.Array(VocabularyInfoSchema)

export const ListMedicalVocabulariesResponseSchema = t.Object({
  Status: t.Optional(t.Intersect([VocabularyStateSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  Vocabularies: t.Optional(t.Intersect([VocabulariesSchema, t.Unknown()])),
})

export const ListMedicalVocabulariesRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    StateEquals: t.Optional(t.Intersect([VocabularyStateSchema, t.Unknown()])),
    NameContains: t.Optional(t.Intersect([VocabularyNameSchema, t.Unknown()])),
  },
  { title: 'ListMedicalVocabulariesRequest' },
)

export const TranscribeArnSchema = t.String({
  pattern: 'arn:aws(-[^:]+)?:transcribe:[a-zA-Z0-9-]*:[0-9]{12}:[a-zA-Z-]*/[0-9a-zA-Z._-]+',
  minLength: 1,
  maxLength: 1011,
})

export const ListTagsForResourceResponseSchema = t.Object({
  ResourceArn: t.Optional(t.Intersect([TranscribeArnSchema, t.Unknown()])),
  Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
})

export const ListTagsForResourceRequestSchema = t.Object(
  { ResourceArn: t.Intersect([TranscribeArnSchema, t.Unknown()]) },
  { title: 'ListTagsForResourceRequest' },
)

export const TranscriptionJobSummarySchema = t.Object(
  {
    TranscriptionJobName: t.Optional(t.Intersect([TranscriptionJobNameSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    StartTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    CompletionTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    LanguageCode: t.Optional(t.Intersect([LanguageCodeSchema, t.Unknown()])),
    TranscriptionJobStatus: t.Optional(t.Intersect([TranscriptionJobStatusSchema, t.Unknown()])),
    FailureReason: t.Optional(t.Intersect([FailureReasonSchema, t.Unknown()])),
    OutputLocationType: t.Optional(t.Intersect([OutputLocationTypeSchema, t.Unknown()])),
    ContentRedaction: t.Optional(t.Intersect([ContentRedactionSchema, t.Unknown()])),
    ModelSettings: t.Optional(ModelSettingsSchema),
    IdentifyLanguage: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    IdentifyMultipleLanguages: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    IdentifiedLanguageScore: t.Optional(t.Intersect([IdentifiedLanguageScoreSchema, t.Unknown()])),
    LanguageCodes: t.Optional(t.Intersect([LanguageCodeListSchema, t.Unknown()])),
    ToxicityDetection: t.Optional(t.Intersect([ToxicityDetectionSchema, t.Unknown()])),
  },
  { description: 'Provides detailed information about a specific transcription job.' },
)

export const TranscriptionJobSummariesSchema = t.Array(TranscriptionJobSummarySchema)

export const ListTranscriptionJobsResponseSchema = t.Object({
  Status: t.Optional(t.Intersect([TranscriptionJobStatusSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  TranscriptionJobSummaries: t.Optional(
    t.Intersect([TranscriptionJobSummariesSchema, t.Unknown()]),
  ),
})

export const ListTranscriptionJobsRequestSchema = t.Object(
  {
    Status: t.Optional(t.Intersect([TranscriptionJobStatusSchema, t.Unknown()])),
    JobNameContains: t.Optional(t.Intersect([TranscriptionJobNameSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListTranscriptionJobsRequest' },
)

export const ListVocabulariesResponseSchema = t.Object({
  Status: t.Optional(t.Intersect([VocabularyStateSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  Vocabularies: t.Optional(t.Intersect([VocabulariesSchema, t.Unknown()])),
})

export const ListVocabulariesRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    StateEquals: t.Optional(t.Intersect([VocabularyStateSchema, t.Unknown()])),
    NameContains: t.Optional(t.Intersect([VocabularyNameSchema, t.Unknown()])),
  },
  { title: 'ListVocabulariesRequest' },
)

export const VocabularyFilterInfoSchema = t.Object(
  {
    VocabularyFilterName: t.Optional(t.Intersect([VocabularyFilterNameSchema, t.Unknown()])),
    LanguageCode: t.Optional(t.Intersect([LanguageCodeSchema, t.Unknown()])),
    LastModifiedTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information about a custom vocabulary filter, including the language of the filter, when it was last modified, and its name.',
  },
)

export const VocabularyFiltersSchema = t.Array(VocabularyFilterInfoSchema)

export const ListVocabularyFiltersResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  VocabularyFilters: t.Optional(t.Intersect([VocabularyFiltersSchema, t.Unknown()])),
})

export const ListVocabularyFiltersRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NameContains: t.Optional(t.Intersect([VocabularyFilterNameSchema, t.Unknown()])),
  },
  { title: 'ListVocabularyFiltersRequest' },
)

export const StartCallAnalyticsJobResponseSchema = t.Object({
  CallAnalyticsJob: t.Optional(t.Intersect([CallAnalyticsJobSchema, t.Unknown()])),
})

export const KMSKeyIdSchema = t.String({
  pattern: '^[A-Za-z0-9][A-Za-z0-9:_/+=,@.-]{0,2048}$',
  minLength: 1,
  maxLength: 2048,
})

export const StartCallAnalyticsJobRequestSchema = t.Object(
  {
    CallAnalyticsJobName: t.Intersect([CallAnalyticsJobNameSchema, t.Unknown()]),
    Media: t.Intersect([MediaSchema, t.Unknown()]),
    OutputLocation: t.Optional(t.Intersect([UriSchema, t.Unknown()])),
    OutputEncryptionKMSKeyId: t.Optional(t.Intersect([KMSKeyIdSchema, t.Unknown()])),
    DataAccessRoleArn: t.Optional(t.Intersect([DataAccessRoleArnSchema, t.Unknown()])),
    Settings: t.Optional(t.Intersect([CallAnalyticsJobSettingsSchema, t.Unknown()])),
    ChannelDefinitions: t.Optional(t.Intersect([ChannelDefinitionsSchema, t.Unknown()])),
  },
  { title: 'StartCallAnalyticsJobRequest' },
)

export const StartMedicalTranscriptionJobResponseSchema = t.Object({
  MedicalTranscriptionJob: t.Optional(t.Intersect([MedicalTranscriptionJobSchema, t.Unknown()])),
})

export const OutputBucketNameSchema = t.String({
  pattern: '[a-z0-9][\\.\\-a-z0-9]{1,61}[a-z0-9]',
  maxLength: 64,
})

export const OutputKeySchema = t.String({
  pattern: "[a-zA-Z0-9-_.!*'()/]{1,1024}$",
  minLength: 1,
  maxLength: 1024,
})

export const KMSEncryptionContextMapSchema = t.Record(t.String(), NonEmptyStringSchema, {
  minProperties: 1,
  maxProperties: 10,
})

export const StartMedicalTranscriptionJobRequestSchema = t.Object(
  {
    MedicalTranscriptionJobName: t.Intersect([TranscriptionJobNameSchema, t.Unknown()]),
    LanguageCode: t.Intersect([LanguageCodeSchema, t.Unknown()]),
    MediaSampleRateHertz: t.Optional(t.Intersect([MedicalMediaSampleRateHertzSchema, t.Unknown()])),
    MediaFormat: t.Optional(t.Intersect([MediaFormatSchema, t.Unknown()])),
    Media: MediaSchema,
    OutputBucketName: t.Intersect([OutputBucketNameSchema, t.Unknown()]),
    OutputKey: t.Optional(t.Intersect([OutputKeySchema, t.Unknown()])),
    OutputEncryptionKMSKeyId: t.Optional(t.Intersect([KMSKeyIdSchema, t.Unknown()])),
    KMSEncryptionContext: t.Optional(t.Intersect([KMSEncryptionContextMapSchema, t.Unknown()])),
    Settings: t.Optional(t.Intersect([MedicalTranscriptionSettingSchema, t.Unknown()])),
    ContentIdentificationType: t.Optional(
      t.Intersect([MedicalContentIdentificationTypeSchema, t.Unknown()]),
    ),
    Specialty: t.Intersect([SpecialtySchema, t.Unknown()]),
    Type: t.Intersect([TypeSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'StartMedicalTranscriptionJobRequest' },
)

export const StartTranscriptionJobResponseSchema = t.Object({
  TranscriptionJob: t.Optional(t.Intersect([TranscriptionJobSchema, t.Unknown()])),
})

export const SubtitlesSchema = t.Object(
  {
    Formats: t.Optional(t.Intersect([SubtitleFormatsSchema, t.Unknown()])),
    OutputStartIndex: t.Optional(t.Intersect([SubtitleOutputStartIndexSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Generate subtitles for your media file with your transcription request.</p> <p>You can choose a start index of 0 or 1, and you can specify either WebVTT or SubRip (or both) as your output format.</p> <p>Note that your subtitle files are placed in the same location as your transcription output.</p>',
  },
)

export const StartTranscriptionJobRequestSchema = t.Object(
  {
    TranscriptionJobName: t.Intersect([TranscriptionJobNameSchema, t.Unknown()]),
    LanguageCode: t.Optional(t.Intersect([LanguageCodeSchema, t.Unknown()])),
    MediaSampleRateHertz: t.Optional(t.Intersect([MediaSampleRateHertzSchema, t.Unknown()])),
    MediaFormat: t.Optional(t.Intersect([MediaFormatSchema, t.Unknown()])),
    Media: t.Intersect([MediaSchema, t.Unknown()]),
    OutputBucketName: t.Optional(t.Intersect([OutputBucketNameSchema, t.Unknown()])),
    OutputKey: t.Optional(t.Intersect([OutputKeySchema, t.Unknown()])),
    OutputEncryptionKMSKeyId: t.Optional(t.Intersect([KMSKeyIdSchema, t.Unknown()])),
    KMSEncryptionContext: t.Optional(t.Intersect([KMSEncryptionContextMapSchema, t.Unknown()])),
    Settings: t.Optional(t.Intersect([SettingsSchema, t.Unknown()])),
    ModelSettings: t.Optional(t.Intersect([ModelSettingsSchema, t.Unknown()])),
    JobExecutionSettings: t.Optional(t.Intersect([JobExecutionSettingsSchema, t.Unknown()])),
    ContentRedaction: t.Optional(t.Intersect([ContentRedactionSchema, t.Unknown()])),
    IdentifyLanguage: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    IdentifyMultipleLanguages: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    LanguageOptions: t.Optional(t.Intersect([LanguageOptionsSchema, t.Unknown()])),
    Subtitles: t.Optional(t.Intersect([SubtitlesSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    LanguageIdSettings: t.Optional(t.Intersect([LanguageIdSettingsMapSchema, t.Unknown()])),
    ToxicityDetection: t.Optional(t.Intersect([ToxicityDetectionSchema, t.Unknown()])),
  },
  { title: 'StartTranscriptionJobRequest' },
)

export const TagResourceResponseSchema = t.Object({})

export const TagResourceRequestSchema = t.Object(
  {
    ResourceArn: t.Intersect([TranscribeArnSchema, t.Unknown()]),
    Tags: t.Intersect([TagListSchema, t.Unknown()]),
  },
  { title: 'TagResourceRequest' },
)

export const UntagResourceResponseSchema = t.Object({})

export const TagKeyListSchema = t.Array(TagKeySchema, { minItems: 1, maxItems: 200 })

export const UntagResourceRequestSchema = t.Object(
  {
    ResourceArn: t.Intersect([TranscribeArnSchema, t.Unknown()]),
    TagKeys: t.Intersect([TagKeyListSchema, t.Unknown()]),
  },
  { title: 'UntagResourceRequest' },
)

export const UpdateCallAnalyticsCategoryResponseSchema = t.Object({
  CategoryProperties: t.Optional(t.Intersect([CategoryPropertiesSchema, t.Unknown()])),
})

export const UpdateCallAnalyticsCategoryRequestSchema = t.Object(
  {
    CategoryName: t.Intersect([CategoryNameSchema, t.Unknown()]),
    Rules: t.Intersect([RuleListSchema, t.Unknown()]),
    InputType: t.Optional(t.Intersect([InputTypeSchema, t.Unknown()])),
  },
  { title: 'UpdateCallAnalyticsCategoryRequest' },
)

export const UpdateMedicalVocabularyResponseSchema = t.Object({
  VocabularyName: t.Optional(t.Intersect([VocabularyNameSchema, t.Unknown()])),
  LanguageCode: t.Optional(t.Intersect([LanguageCodeSchema, t.Unknown()])),
  LastModifiedTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
  VocabularyState: t.Optional(t.Intersect([VocabularyStateSchema, t.Unknown()])),
})

export const UpdateMedicalVocabularyRequestSchema = t.Object(
  {
    VocabularyName: t.Intersect([VocabularyNameSchema, t.Unknown()]),
    LanguageCode: t.Intersect([LanguageCodeSchema, t.Unknown()]),
    VocabularyFileUri: t.Intersect([UriSchema, t.Unknown()]),
  },
  { title: 'UpdateMedicalVocabularyRequest' },
)

export const UpdateVocabularyResponseSchema = t.Object({
  VocabularyName: t.Optional(t.Intersect([VocabularyNameSchema, t.Unknown()])),
  LanguageCode: t.Optional(t.Intersect([LanguageCodeSchema, t.Unknown()])),
  LastModifiedTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
  VocabularyState: t.Optional(t.Intersect([VocabularyStateSchema, t.Unknown()])),
})

export const UpdateVocabularyRequestSchema = t.Object(
  {
    VocabularyName: t.Intersect([VocabularyNameSchema, t.Unknown()]),
    LanguageCode: t.Intersect([LanguageCodeSchema, t.Unknown()]),
    Phrases: t.Optional(t.Intersect([PhrasesSchema, t.Unknown()])),
    VocabularyFileUri: t.Optional(t.Intersect([UriSchema, t.Unknown()])),
    DataAccessRoleArn: t.Optional(t.Intersect([DataAccessRoleArnSchema, t.Unknown()])),
  },
  { title: 'UpdateVocabularyRequest' },
)

export const UpdateVocabularyFilterResponseSchema = t.Object({
  VocabularyFilterName: t.Optional(t.Intersect([VocabularyFilterNameSchema, t.Unknown()])),
  LanguageCode: t.Optional(t.Intersect([LanguageCodeSchema, t.Unknown()])),
  LastModifiedTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
})

export const UpdateVocabularyFilterRequestSchema = t.Object(
  {
    VocabularyFilterName: t.Intersect([VocabularyFilterNameSchema, t.Unknown()]),
    Words: t.Optional(t.Intersect([WordsSchema, t.Unknown()])),
    VocabularyFilterFileUri: t.Optional(t.Intersect([UriSchema, t.Unknown()])),
    DataAccessRoleArn: t.Optional(t.Intersect([DataAccessRoleArnSchema, t.Unknown()])),
  },
  { title: 'UpdateVocabularyFilterRequest' },
)
