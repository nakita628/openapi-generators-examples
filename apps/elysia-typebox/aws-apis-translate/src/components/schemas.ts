import { t } from 'elysia'

export const ResourceNameSchema = t.String({
  pattern: '^([A-Za-z0-9-]_?)+$',
  minLength: 1,
  maxLength: 256,
})

export const ParallelDataStatusSchema = t.UnionEnum(
  ['CREATING', 'UPDATING', 'ACTIVE', 'DELETING', 'FAILED'],
  { default: undefined },
)

export const CreateParallelDataResponseSchema = t.Object({
  Name: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([ParallelDataStatusSchema, t.Unknown()])),
})

export const DescriptionSchema = t.String({ pattern: '[\\P{M}\\p{M}]{0,256}', maxLength: 256 })

export const S3UriSchema = t.String({
  pattern: 's3://[a-z0-9][\\.\\-a-z0-9]{1,61}[a-z0-9](/.*)?',
  maxLength: 1024,
})

export const ParallelDataFormatSchema = t.UnionEnum(['TSV', 'CSV', 'TMX'], { default: undefined })

export const ParallelDataConfigSchema = t.Object(
  {
    S3Uri: t.Intersect([S3UriSchema, t.Unknown()]),
    Format: t.Intersect([ParallelDataFormatSchema, t.Unknown()]),
  },
  { description: 'Specifies the format and S3 location of the parallel data input file.' },
)

export const EncryptionKeyTypeSchema = t.Literal('KMS')

export const EncryptionKeyIDSchema = t.String({
  pattern:
    '(arn:aws((-us-gov)|(-iso)|(-iso-b)|(-cn))?:kms:)?([a-z]{2}-[a-z]+(-[a-z]+)?-\\d:)?(\\d{12}:)?(((key/)?[a-zA-Z0-9-_]+)|(alias/[a-zA-Z0-9:/_-]+))',
  minLength: 1,
  maxLength: 400,
})

export const EncryptionKeySchema = t.Object(
  {
    Type: t.Intersect([EncryptionKeyTypeSchema, t.Unknown()]),
    Id: t.Intersect([EncryptionKeyIDSchema, t.Unknown()]),
  },
  { description: 'The encryption key used to encrypt this object.' },
)

export const ClientTokenStringSchema = t.String({
  pattern: '^[a-zA-Z0-9-]+$',
  minLength: 1,
  maxLength: 64,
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
      'A key-value pair that adds as a metadata to a resource used by Amazon Translate. ',
  },
)

export const TagListSchema = t.Array(TagSchema, { minItems: 0, maxItems: 200 })

export const CreateParallelDataRequestSchema = t.Object(
  {
    Name: t.Intersect([ResourceNameSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    ParallelDataConfig: t.Intersect([ParallelDataConfigSchema, t.Unknown()]),
    EncryptionKey: t.Optional(EncryptionKeySchema),
    ClientToken: t.Intersect([ClientTokenStringSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateParallelDataRequest' },
)

export const InvalidParameterValueExceptionSchema = t.Unknown()

export const InvalidRequestExceptionSchema = t.Unknown()

export const LimitExceededExceptionSchema = t.Unknown()

export const TooManyRequestsExceptionSchema = t.Unknown()

export const TooManyTagsExceptionSchema = t.Unknown()

export const ConflictExceptionSchema = t.Unknown()

export const ConcurrentModificationExceptionSchema = t.Unknown()

export const InternalServerExceptionSchema = t.Unknown()

export const DeleteParallelDataResponseSchema = t.Object({
  Name: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([ParallelDataStatusSchema, t.Unknown()])),
})

export const DeleteParallelDataRequestSchema = t.Object(
  { Name: t.Intersect([ResourceNameSchema, t.Unknown()]) },
  { title: 'DeleteParallelDataRequest' },
)

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const DeleteTerminologyRequestSchema = t.Object(
  { Name: t.Intersect([ResourceNameSchema, t.Unknown()]) },
  { title: 'DeleteTerminologyRequest' },
)

export const JobIdSchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-%@]*)$',
  minLength: 1,
  maxLength: 32,
})

export const JobNameSchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-%@]*)$',
  minLength: 1,
  maxLength: 256,
})

export const JobStatusSchema = t.UnionEnum(
  [
    'SUBMITTED',
    'IN_PROGRESS',
    'COMPLETED',
    'COMPLETED_WITH_ERROR',
    'FAILED',
    'STOP_REQUESTED',
    'STOPPED',
  ],
  { default: undefined },
)

export const IntegerSchema = t.Integer({ maximum: 9007199254740991 })

export const JobDetailsSchema = t.Object(
  {
    TranslatedDocumentsCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    DocumentsWithErrorsCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    InputDocumentsCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  {
    description:
      'The number of documents successfully and unsuccessfully processed during a translation job.',
  },
)

export const LanguageCodeStringSchema = t.String({ minLength: 2, maxLength: 5 })

export const TargetLanguageCodeStringListSchema = t.Array(LanguageCodeStringSchema, { minItems: 1 })

export const ResourceNameListSchema = t.Array(ResourceNameSchema)

export const UnboundedLengthStringSchema = t.String()

export const TimestampSchema = t.Date()

export const ContentTypeSchema = t.String({ pattern: '^[-\\w.]+\\/[-\\w.+]+$', maxLength: 256 })

export const InputDataConfigSchema = t.Object(
  {
    S3Uri: t.Intersect([S3UriSchema, t.Unknown()]),
    ContentType: t.Intersect([ContentTypeSchema, t.Unknown()]),
  },
  { description: 'The input configuration properties for requesting a batch translation job.' },
)

export const OutputDataConfigSchema = t.Object(
  {
    S3Uri: t.Intersect([S3UriSchema, t.Unknown()]),
    EncryptionKey: t.Optional(EncryptionKeySchema),
  },
  { description: 'The output configuration properties for a batch translation job.' },
)

export const IamRoleArnSchema = t.String({
  pattern: 'arn:aws(-[^:]+)?:iam::[0-9]{12}:role/.+',
  minLength: 20,
  maxLength: 2048,
})

export const FormalitySchema = t.UnionEnum(['FORMAL', 'INFORMAL'], { default: undefined })

export const ProfanitySchema = t.Literal('MASK')

export const TranslationSettingsSchema = t.Object(
  {
    Formality: t.Optional(t.Intersect([FormalitySchema, t.Unknown()])),
    Profanity: t.Optional(t.Intersect([ProfanitySchema, t.Unknown()])),
  },
  {
    description:
      'Settings to configure your translation output, including the option to set the formality level of the output text and the option to mask profane words and phrases.',
  },
)

export const TextTranslationJobPropertiesSchema = t.Object(
  {
    JobId: t.Optional(t.Intersect([JobIdSchema, t.Unknown()])),
    JobName: t.Optional(t.Intersect([JobNameSchema, t.Unknown()])),
    JobStatus: t.Optional(t.Intersect([JobStatusSchema, t.Unknown()])),
    JobDetails: t.Optional(t.Intersect([JobDetailsSchema, t.Unknown()])),
    SourceLanguageCode: t.Optional(t.Intersect([LanguageCodeStringSchema, t.Unknown()])),
    TargetLanguageCodes: t.Optional(t.Intersect([TargetLanguageCodeStringListSchema, t.Unknown()])),
    TerminologyNames: t.Optional(t.Intersect([ResourceNameListSchema, t.Unknown()])),
    ParallelDataNames: t.Optional(t.Intersect([ResourceNameListSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([UnboundedLengthStringSchema, t.Unknown()])),
    SubmittedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    EndTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    InputDataConfig: t.Optional(t.Intersect([InputDataConfigSchema, t.Unknown()])),
    OutputDataConfig: t.Optional(t.Intersect([OutputDataConfigSchema, t.Unknown()])),
    DataAccessRoleArn: t.Optional(t.Intersect([IamRoleArnSchema, t.Unknown()])),
    Settings: t.Optional(t.Intersect([TranslationSettingsSchema, t.Unknown()])),
  },
  { description: 'Provides information about a translation job.' },
)

export const DescribeTextTranslationJobResponseSchema = t.Object({
  TextTranslationJobProperties: t.Optional(
    t.Intersect([TextTranslationJobPropertiesSchema, t.Unknown()]),
  ),
})

export const DescribeTextTranslationJobRequestSchema = t.Object(
  { JobId: t.Intersect([JobIdSchema, t.Unknown()]) },
  { title: 'DescribeTextTranslationJobRequest' },
)

export const ParallelDataArnSchema = t.String({ minLength: 1, maxLength: 512 })

export const LanguageCodeStringListSchema = t.Array(LanguageCodeStringSchema)

export const LongSchema = t.Integer({ maximum: 9007199254740991 })

export const ParallelDataPropertiesSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([ParallelDataArnSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([ParallelDataStatusSchema, t.Unknown()])),
    SourceLanguageCode: t.Optional(t.Intersect([LanguageCodeStringSchema, t.Unknown()])),
    TargetLanguageCodes: t.Optional(t.Intersect([LanguageCodeStringListSchema, t.Unknown()])),
    ParallelDataConfig: t.Optional(t.Intersect([ParallelDataConfigSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([UnboundedLengthStringSchema, t.Unknown()])),
    ImportedDataSize: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    ImportedRecordCount: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    FailedRecordCount: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    SkippedRecordCount: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    EncryptionKey: t.Optional(EncryptionKeySchema),
    CreatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastUpdatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LatestUpdateAttemptStatus: t.Optional(t.Intersect([ParallelDataStatusSchema, t.Unknown()])),
    LatestUpdateAttemptAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'The properties of a parallel data resource.' },
)

export const StringSchema = t.String({ pattern: '[\\P{M}\\p{M}]{0,10000}', maxLength: 10000 })

export const ParallelDataDataLocationSchema = t.Object(
  {
    RepositoryType: t.Intersect([StringSchema, t.Unknown()]),
    Location: t.Intersect([StringSchema, t.Unknown()]),
  },
  {
    description:
      'The location of the most recent parallel data input file that was successfully imported into Amazon Translate.',
  },
)

export const GetParallelDataResponseSchema = t.Object({
  ParallelDataProperties: t.Optional(t.Intersect([ParallelDataPropertiesSchema, t.Unknown()])),
  DataLocation: t.Optional(t.Intersect([ParallelDataDataLocationSchema, t.Unknown()])),
  AuxiliaryDataLocation: t.Optional(t.Intersect([ParallelDataDataLocationSchema, t.Unknown()])),
  LatestUpdateAttemptAuxiliaryDataLocation: t.Optional(
    t.Intersect([ParallelDataDataLocationSchema, t.Unknown()]),
  ),
})

export const GetParallelDataRequestSchema = t.Object(
  { Name: t.Intersect([ResourceNameSchema, t.Unknown()]) },
  { title: 'GetParallelDataRequest' },
)

export const TerminologyArnSchema = t.String({ minLength: 1, maxLength: 512 })

export const DirectionalitySchema = t.UnionEnum(['UNI', 'MULTI'], { default: undefined })

export const TerminologyDataFormatSchema = t.UnionEnum(['CSV', 'TMX', 'TSV'], {
  default: undefined,
})

export const TerminologyPropertiesSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([TerminologyArnSchema, t.Unknown()])),
    SourceLanguageCode: t.Optional(t.Intersect([LanguageCodeStringSchema, t.Unknown()])),
    TargetLanguageCodes: t.Optional(t.Intersect([LanguageCodeStringListSchema, t.Unknown()])),
    EncryptionKey: t.Optional(t.Intersect([EncryptionKeySchema, t.Unknown()])),
    SizeBytes: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    TermCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    CreatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastUpdatedAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    Directionality: t.Optional(t.Intersect([DirectionalitySchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([UnboundedLengthStringSchema, t.Unknown()])),
    SkippedTermCount: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Format: t.Optional(t.Intersect([TerminologyDataFormatSchema, t.Unknown()])),
  },
  { description: 'The properties of the custom terminology.' },
)

export const TerminologyDataLocationSchema = t.Object(
  {
    RepositoryType: t.Intersect([StringSchema, t.Unknown()]),
    Location: t.Intersect([StringSchema, t.Unknown()]),
  },
  { description: 'The location of the custom terminology data.' },
)

export const GetTerminologyResponseSchema = t.Object({
  TerminologyProperties: t.Optional(t.Intersect([TerminologyPropertiesSchema, t.Unknown()])),
  TerminologyDataLocation: t.Optional(t.Intersect([TerminologyDataLocationSchema, t.Unknown()])),
  AuxiliaryDataLocation: t.Optional(t.Intersect([TerminologyDataLocationSchema, t.Unknown()])),
})

export const GetTerminologyRequestSchema = t.Object(
  {
    Name: t.Intersect([ResourceNameSchema, t.Unknown()]),
    TerminologyDataFormat: t.Optional(t.Intersect([TerminologyDataFormatSchema, t.Unknown()])),
  },
  { title: 'GetTerminologyRequest' },
)

export const ImportTerminologyResponseSchema = t.Object({
  TerminologyProperties: t.Optional(t.Intersect([TerminologyPropertiesSchema, t.Unknown()])),
  AuxiliaryDataLocation: t.Optional(t.Intersect([TerminologyDataLocationSchema, t.Unknown()])),
})

export const MergeStrategySchema = t.Literal('OVERWRITE')

export const TerminologyFileSchema = t.String({ maxLength: 10485760 })

export const TerminologyDataSchema = t.Object(
  {
    File: t.Intersect([TerminologyFileSchema, t.Unknown()]),
    Format: t.Intersect([TerminologyDataFormatSchema, t.Unknown()]),
    Directionality: t.Optional(t.Intersect([DirectionalitySchema, t.Unknown()])),
  },
  {
    description:
      'The data associated with the custom terminology. For information about the custom terminology file, see <a href="https://docs.aws.amazon.com/translate/latest/dg/creating-custom-terminology.html"> Creating a Custom Terminology</a>.',
  },
)

export const ImportTerminologyRequestSchema = t.Object(
  {
    Name: t.Intersect([ResourceNameSchema, t.Unknown()]),
    MergeStrategy: t.Intersect([MergeStrategySchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    TerminologyData: t.Intersect([TerminologyDataSchema, t.Unknown()]),
    EncryptionKey: t.Optional(t.Intersect([EncryptionKeySchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'ImportTerminologyRequest' },
)

export const LocalizedNameStringSchema = t.String({ minLength: 1, maxLength: 256 })

export const LanguageSchema = t.Object(
  {
    LanguageName: t.Intersect([LocalizedNameStringSchema, t.Unknown()]),
    LanguageCode: t.Intersect([LanguageCodeStringSchema, t.Unknown()]),
  },
  { description: 'A supported language.' },
)

export const LanguagesListSchema = t.Array(LanguageSchema)

export const DisplayLanguageCodeSchema = t.UnionEnum(
  ['de', 'en', 'es', 'fr', 'it', 'ja', 'ko', 'pt', 'zh', 'zh-TW'],
  { default: undefined },
)

export const NextTokenSchema = t.String({ pattern: '\\p{ASCII}{0,8192}', maxLength: 8192 })

export const ListLanguagesResponseSchema = t.Object({
  Languages: t.Optional(t.Intersect([LanguagesListSchema, t.Unknown()])),
  DisplayLanguageCode: t.Optional(t.Intersect([DisplayLanguageCodeSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const MaxResultsIntegerSchema = t.Integer({ minimum: 1, maximum: 500 })

export const ListLanguagesRequestSchema = t.Object(
  {
    DisplayLanguageCode: t.Optional(t.Intersect([DisplayLanguageCodeSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsIntegerSchema, t.Unknown()])),
  },
  { title: 'ListLanguagesRequest' },
)

export const UnsupportedDisplayLanguageCodeExceptionSchema = t.Unknown()

export const ParallelDataPropertiesListSchema = t.Array(ParallelDataPropertiesSchema)

export const ListParallelDataResponseSchema = t.Object({
  ParallelDataPropertiesList: t.Optional(
    t.Intersect([ParallelDataPropertiesListSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListParallelDataRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsIntegerSchema, t.Unknown()])),
  },
  { title: 'ListParallelDataRequest' },
)

export const ListTagsForResourceResponseSchema = t.Object({
  Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
})

export const ResourceArnSchema = t.String({ minLength: 1, maxLength: 512 })

export const ListTagsForResourceRequestSchema = t.Object(
  { ResourceArn: t.Intersect([ResourceArnSchema, t.Unknown()]) },
  { title: 'ListTagsForResourceRequest' },
)

export const TerminologyPropertiesListSchema = t.Array(TerminologyPropertiesSchema)

export const ListTerminologiesResponseSchema = t.Object({
  TerminologyPropertiesList: t.Optional(
    t.Intersect([TerminologyPropertiesListSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListTerminologiesRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsIntegerSchema, t.Unknown()])),
  },
  { title: 'ListTerminologiesRequest' },
)

export const TextTranslationJobPropertiesListSchema = t.Array(TextTranslationJobPropertiesSchema)

export const ListTextTranslationJobsResponseSchema = t.Object({
  TextTranslationJobPropertiesList: t.Optional(
    t.Intersect([TextTranslationJobPropertiesListSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const TextTranslationJobFilterSchema = t.Object(
  {
    JobName: t.Optional(t.Intersect([JobNameSchema, t.Unknown()])),
    JobStatus: t.Optional(t.Intersect([JobStatusSchema, t.Unknown()])),
    SubmittedBeforeTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    SubmittedAfterTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information for filtering a list of translation jobs. For more information, see <a>ListTextTranslationJobs</a>.',
  },
)

export const ListTextTranslationJobsRequestSchema = t.Object(
  {
    Filter: t.Optional(t.Intersect([TextTranslationJobFilterSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsIntegerSchema, t.Unknown()])),
  },
  { title: 'ListTextTranslationJobsRequest' },
)

export const InvalidFilterExceptionSchema = t.Unknown()

export const StartTextTranslationJobResponseSchema = t.Object({
  JobId: t.Optional(t.Intersect([JobIdSchema, t.Unknown()])),
  JobStatus: t.Optional(t.Intersect([JobStatusSchema, t.Unknown()])),
})

export const StartTextTranslationJobRequestSchema = t.Object(
  {
    JobName: t.Optional(t.Intersect([JobNameSchema, t.Unknown()])),
    InputDataConfig: t.Intersect([InputDataConfigSchema, t.Unknown()]),
    OutputDataConfig: t.Intersect([OutputDataConfigSchema, t.Unknown()]),
    DataAccessRoleArn: t.Intersect([IamRoleArnSchema, t.Unknown()]),
    SourceLanguageCode: t.Intersect([LanguageCodeStringSchema, t.Unknown()]),
    TargetLanguageCodes: t.Intersect([TargetLanguageCodeStringListSchema, t.Unknown()]),
    TerminologyNames: t.Optional(t.Intersect([ResourceNameListSchema, t.Unknown()])),
    ParallelDataNames: t.Optional(t.Intersect([ResourceNameListSchema, t.Unknown()])),
    ClientToken: t.Intersect([ClientTokenStringSchema, t.Unknown()]),
    Settings: t.Optional(t.Intersect([TranslationSettingsSchema, t.Unknown()])),
  },
  { title: 'StartTextTranslationJobRequest' },
)

export const UnsupportedLanguagePairExceptionSchema = t.Unknown()

export const StopTextTranslationJobResponseSchema = t.Object({
  JobId: t.Optional(t.Intersect([JobIdSchema, t.Unknown()])),
  JobStatus: t.Optional(t.Intersect([JobStatusSchema, t.Unknown()])),
})

export const StopTextTranslationJobRequestSchema = t.Object(
  { JobId: t.Intersect([JobIdSchema, t.Unknown()]) },
  { title: 'StopTextTranslationJobRequest' },
)

export const TagResourceResponseSchema = t.Object({})

export const TagResourceRequestSchema = t.Object(
  {
    ResourceArn: t.Intersect([ResourceArnSchema, t.Unknown()]),
    Tags: t.Intersect([TagListSchema, t.Unknown()]),
  },
  { title: 'TagResourceRequest' },
)

export const TranslatedDocumentContentSchema = t.String()

export const TranslatedDocumentSchema = t.Object(
  { Content: t.Intersect([TranslatedDocumentContentSchema, t.Unknown()]) },
  { description: 'The translated content.' },
)

export const TermSchema = t.Object(
  {
    SourceText: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TargetText: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'The term being translated by the custom terminology.' },
)

export const TermListSchema = t.Array(TermSchema)

export const AppliedTerminologySchema = t.Object(
  {
    Name: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
    Terms: t.Optional(t.Intersect([TermListSchema, t.Unknown()])),
  },
  {
    description:
      'The custom terminology applied to the input text by Amazon Translate for the translated text response. This is optional in the response and will only be present if you specified terminology input in the request. Currently, only one terminology can be applied per TranslateText request.',
  },
)

export const AppliedTerminologyListSchema = t.Array(AppliedTerminologySchema)

export const TranslateDocumentResponseSchema = t.Object({
  TranslatedDocument: t.Intersect([TranslatedDocumentSchema, t.Unknown()]),
  SourceLanguageCode: t.Intersect([LanguageCodeStringSchema, t.Unknown()]),
  TargetLanguageCode: t.Intersect([LanguageCodeStringSchema, t.Unknown()]),
  AppliedTerminologies: t.Optional(t.Intersect([AppliedTerminologyListSchema, t.Unknown()])),
  AppliedSettings: t.Optional(TranslationSettingsSchema),
})

export const DocumentContentSchema = t.String({ maxLength: 102400 })

export const DocumentSchema = t.Object(
  {
    Content: t.Intersect([DocumentContentSchema, t.Unknown()]),
    ContentType: t.Intersect([ContentTypeSchema, t.Unknown()]),
  },
  { description: 'The content and content type of a document.' },
)

export const TranslateDocumentRequestSchema = t.Object(
  {
    Document: t.Intersect([DocumentSchema, t.Unknown()]),
    TerminologyNames: t.Optional(t.Intersect([ResourceNameListSchema, t.Unknown()])),
    SourceLanguageCode: t.Intersect([LanguageCodeStringSchema, t.Unknown()]),
    TargetLanguageCode: t.Intersect([LanguageCodeStringSchema, t.Unknown()]),
    Settings: t.Optional(TranslationSettingsSchema),
  },
  { title: 'TranslateDocumentRequest' },
)

export const ServiceUnavailableExceptionSchema = t.Unknown()

export const TranslatedTextStringSchema = t.String({
  pattern: '[\\P{M}\\p{M}]{0,20000}',
  maxLength: 20000,
})

export const TranslateTextResponseSchema = t.Object({
  TranslatedText: t.Intersect([TranslatedTextStringSchema, t.Unknown()]),
  SourceLanguageCode: t.Intersect([LanguageCodeStringSchema, t.Unknown()]),
  TargetLanguageCode: t.Intersect([LanguageCodeStringSchema, t.Unknown()]),
  AppliedTerminologies: t.Optional(t.Intersect([AppliedTerminologyListSchema, t.Unknown()])),
  AppliedSettings: t.Optional(t.Intersect([TranslationSettingsSchema, t.Unknown()])),
})

export const BoundedLengthStringSchema = t.String({
  pattern: '[\\P{M}\\p{M}]{1,10000}',
  minLength: 1,
  maxLength: 10000,
})

export const TranslateTextRequestSchema = t.Object(
  {
    Text: t.Intersect([BoundedLengthStringSchema, t.Unknown()]),
    TerminologyNames: t.Optional(t.Intersect([ResourceNameListSchema, t.Unknown()])),
    SourceLanguageCode: t.Intersect([LanguageCodeStringSchema, t.Unknown()]),
    TargetLanguageCode: t.Intersect([LanguageCodeStringSchema, t.Unknown()]),
    Settings: t.Optional(t.Intersect([TranslationSettingsSchema, t.Unknown()])),
  },
  { title: 'TranslateTextRequest' },
)

export const TextSizeLimitExceededExceptionSchema = t.Unknown()

export const DetectedLanguageLowConfidenceExceptionSchema = t.Unknown()

export const UntagResourceResponseSchema = t.Object({})

export const TagKeyListSchema = t.Array(TagKeySchema, { minItems: 0, maxItems: 200 })

export const UntagResourceRequestSchema = t.Object(
  {
    ResourceArn: t.Intersect([ResourceArnSchema, t.Unknown()]),
    TagKeys: t.Intersect([TagKeyListSchema, t.Unknown()]),
  },
  { title: 'UntagResourceRequest' },
)

export const UpdateParallelDataResponseSchema = t.Object({
  Name: t.Optional(t.Intersect([ResourceNameSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([ParallelDataStatusSchema, t.Unknown()])),
  LatestUpdateAttemptStatus: t.Optional(t.Intersect([ParallelDataStatusSchema, t.Unknown()])),
  LatestUpdateAttemptAt: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
})

export const UpdateParallelDataRequestSchema = t.Object(
  {
    Name: t.Intersect([ResourceNameSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    ParallelDataConfig: t.Intersect([ParallelDataConfigSchema, t.Unknown()]),
    ClientToken: t.Intersect([ClientTokenStringSchema, t.Unknown()]),
  },
  { title: 'UpdateParallelDataRequest' },
)
