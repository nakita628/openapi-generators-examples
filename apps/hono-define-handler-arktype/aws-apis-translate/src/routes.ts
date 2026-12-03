import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ResourceNameSchema = type('string')
  .and(/^([A-Za-z0-9-]_?)+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type ResourceName = typeof ResourceNameSchema.infer

export const ParallelDataStatusSchema = type(
  "'CREATING' | 'UPDATING' | 'ACTIVE' | 'DELETING' | 'FAILED'",
)

export type ParallelDataStatus = typeof ParallelDataStatusSchema.infer

export const CreateParallelDataResponseSchema = type({
  'Name?': type(ResourceNameSchema).and(
    type('unknown').describe('The custom name that you assigned to the parallel data resource.'),
  ),
  'Status?': type(ParallelDataStatusSchema).and(
    type('unknown').describe(
      'The status of the parallel data resource. When the resource is ready for you to use, the status is <code>ACTIVE</code>.',
    ),
  ),
})

export type CreateParallelDataResponse = typeof CreateParallelDataResponseSchema.infer

export const DescriptionSchema = type('string')
  .and(/[\P{M}\p{M}]{0,256}/u)
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type Description = typeof DescriptionSchema.infer

export const S3UriSchema = type('string')
  .and(/s3:\/\/[a-z0-9][\.\-a-z0-9]{1,61}[a-z0-9](\/.*)?/)
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type S3Uri = typeof S3UriSchema.infer

export const ParallelDataFormatSchema = type("'TSV' | 'CSV' | 'TMX'")

export type ParallelDataFormat = typeof ParallelDataFormatSchema.infer

export const ParallelDataConfigSchema = type({
  S3Uri: type(S3UriSchema).and(
    type('unknown').describe(
      'The URI of the Amazon S3 folder that contains the parallel data input file. The folder must be in the same Region as the API endpoint you are calling.',
    ),
  ),
  Format: type(ParallelDataFormatSchema).and(
    type('unknown').describe('The format of the parallel data input file.'),
  ),
}).describe('Specifies the format and S3 location of the parallel data input file.')

export type ParallelDataConfig = typeof ParallelDataConfigSchema.infer

export const EncryptionKeyTypeSchema = type("'KMS'")

export type EncryptionKeyType = typeof EncryptionKeyTypeSchema.infer

export const EncryptionKeyIDSchema = type('string')
  .and(
    /(arn:aws((-us-gov)|(-iso)|(-iso-b)|(-cn))?:kms:)?([a-z]{2}-[a-z]+(-[a-z]+)?-\d:)?(\d{12}:)?(((key\/)?[a-zA-Z0-9-_]+)|(alias\/[a-zA-Z0-9:\/_-]+))/,
  )
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 400 || ctx.mustBe('at most 400 characters'))

export type EncryptionKeyID = typeof EncryptionKeyIDSchema.infer

export const EncryptionKeySchema = type({
  Type: type(EncryptionKeyTypeSchema).and(
    type('unknown').describe(
      'The type of encryption key used by Amazon Translate to encrypt this object.',
    ),
  ),
  Id: type(EncryptionKeyIDSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the encryption key being used to encrypt this object.',
    ),
  ),
}).describe('The encryption key used to encrypt this object.')

export type EncryptionKey = typeof EncryptionKeySchema.infer

export const ClientTokenStringSchema = type('string')
  .and(/^[a-zA-Z0-9-]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type ClientTokenString = typeof ClientTokenStringSchema.infer

export const TagKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKey = typeof TagKeySchema.infer

export const TagValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TagValue = typeof TagValueSchema.infer

export const TagSchema = type({
  Key: type(TagKeySchema).and(
    type('unknown').describe(
      'The initial part of a key-value pair that forms a tag associated with a given resource. ',
    ),
  ),
  Value: type(TagValueSchema).and(
    type('unknown').describe(
      ' The second part of a key-value pair that forms a tag associated with a given resource.',
    ),
  ),
}).describe('A key-value pair that adds as a metadata to a resource used by Amazon Translate. ')

export type Tag = typeof TagSchema.infer

export const TagListSchema = type(type(TagSchema).array()).and(type('0 <= unknown[] <= 200'))

export type TagList = typeof TagListSchema.infer

export const CreateParallelDataRequestSchema = type({
  Name: type(ResourceNameSchema).and(
    type('unknown').describe(
      'A custom name for the parallel data resource in Amazon Translate. You must assign a name that is unique in the account and region.',
    ),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe(
      'A custom description for the parallel data resource in Amazon Translate.',
    ),
  ),
  ParallelDataConfig: type(ParallelDataConfigSchema).and(
    type('unknown').describe(
      'Specifies the format and S3 location of the parallel data input file.',
    ),
  ),
  'EncryptionKey?': EncryptionKeySchema,
  ClientToken: type(ClientTokenStringSchema).and(
    type('unknown').describe(
      'A unique identifier for the request. This token is automatically generated when you use Amazon Translate through an AWS SDK.',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'Tags to be associated with this resource. A tag is a key-value pair that adds metadata to a resource. Each tag key for the resource must be unique. For more information, see <a href="https://docs.aws.amazon.com/translate/latest/dg/tagging.html"> Tagging your resources</a>.',
    ),
  ),
})

export type CreateParallelDataRequest = typeof CreateParallelDataRequestSchema.infer

export const InvalidParameterValueExceptionSchema = type('unknown')

export type InvalidParameterValueException = typeof InvalidParameterValueExceptionSchema.infer

export const InvalidRequestExceptionSchema = type('unknown')

export type InvalidRequestException = typeof InvalidRequestExceptionSchema.infer

export const LimitExceededExceptionSchema = type('unknown')

export type LimitExceededException = typeof LimitExceededExceptionSchema.infer

export const TooManyRequestsExceptionSchema = type('unknown')

export type TooManyRequestsException = typeof TooManyRequestsExceptionSchema.infer

export const TooManyTagsExceptionSchema = type('unknown')

export type TooManyTagsException = typeof TooManyTagsExceptionSchema.infer

export const ConflictExceptionSchema = type('unknown')

export type ConflictException = typeof ConflictExceptionSchema.infer

export const ConcurrentModificationExceptionSchema = type('unknown')

export type ConcurrentModificationException = typeof ConcurrentModificationExceptionSchema.infer

export const InternalServerExceptionSchema = type('unknown')

export type InternalServerException = typeof InternalServerExceptionSchema.infer

export const DeleteParallelDataResponseSchema = type({
  'Name?': type(ResourceNameSchema).and(
    type('unknown').describe('The name of the parallel data resource that is being deleted.'),
  ),
  'Status?': type(ParallelDataStatusSchema).and(
    type('unknown').describe('The status of the parallel data deletion.'),
  ),
})

export type DeleteParallelDataResponse = typeof DeleteParallelDataResponseSchema.infer

export const DeleteParallelDataRequestSchema = type({
  Name: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the parallel data resource that is being deleted.'),
  ),
})

export type DeleteParallelDataRequest = typeof DeleteParallelDataRequestSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const DeleteTerminologyRequestSchema = type({
  Name: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the custom terminology being deleted. '),
  ),
})

export type DeleteTerminologyRequest = typeof DeleteTerminologyRequestSchema.infer

export const JobIdSchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-%@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))

export type JobId = typeof JobIdSchema.infer

export const JobNameSchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-%@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type JobName = typeof JobNameSchema.infer

export const JobStatusSchema = type(
  "'SUBMITTED' | 'IN_PROGRESS' | 'COMPLETED' | 'COMPLETED_WITH_ERROR' | 'FAILED' | 'STOP_REQUESTED' | 'STOPPED'",
)

export type JobStatus = typeof JobStatusSchema.infer

export const IntegerSchema = type('number.integer')

export type Integer = typeof IntegerSchema.infer

export const JobDetailsSchema = type({
  'TranslatedDocumentsCount?': type(IntegerSchema).and(
    type('unknown').describe(
      'The number of documents successfully processed during a translation job.',
    ),
  ),
  'DocumentsWithErrorsCount?': type(IntegerSchema).and(
    type('unknown').describe(
      'The number of documents that could not be processed during a translation job.',
    ),
  ),
  'InputDocumentsCount?': type(IntegerSchema).and(
    type('unknown').describe('The number of documents used as input in a translation job.'),
  ),
}).describe(
  'The number of documents successfully and unsuccessfully processed during a translation job.',
)

export type JobDetails = typeof JobDetailsSchema.infer

export const LanguageCodeStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
  .narrow((data, ctx) => [...data].length <= 5 || ctx.mustBe('at most 5 characters'))

export type LanguageCodeString = typeof LanguageCodeStringSchema.infer

export const TargetLanguageCodeStringListSchema = type(type(LanguageCodeStringSchema).array()).and(
  type('unknown[] >= 1'),
)

export type TargetLanguageCodeStringList = typeof TargetLanguageCodeStringListSchema.infer

export const ResourceNameListSchema = type(ResourceNameSchema).array()

export type ResourceNameList = typeof ResourceNameListSchema.infer

export const UnboundedLengthStringSchema = type('string')

export type UnboundedLengthString = typeof UnboundedLengthStringSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type Timestamp = typeof TimestampSchema.infer

export const ContentTypeSchema = type('string')
  .and(/^[-\w.]+\/[-\w.+]+$/)
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type ContentType = typeof ContentTypeSchema.infer

export const InputDataConfigSchema = type({
  S3Uri: type(S3UriSchema).and(
    type('unknown').describe(
      'The URI of the AWS S3 folder that contains the input files. Amazon Translate translates all the files in the folder and all its sub-folders. The folder must be in the same Region as the API endpoint you are calling.',
    ),
  ),
  ContentType: type(ContentTypeSchema).and(
    type('unknown').describe(
      '<p>Describes the format of the data that you submit to Amazon Translate as input. You can specify one of the following multipurpose internet mail extension (MIME) types:</p> <ul> <li> <p> <code>text/html</code>: The input data consists of one or more HTML files. Amazon Translate translates only the text that resides in the <code>html</code> element in each file.</p> </li> <li> <p> <code>text/plain</code>: The input data consists of one or more unformatted text files. Amazon Translate translates every character in this type of input.</p> </li> <li> <p> <code>application/vnd.openxmlformats-officedocument.wordprocessingml.document</code>: The input data consists of one or more Word documents (.docx).</p> </li> <li> <p> <code>application/vnd.openxmlformats-officedocument.presentationml.presentation</code>: The input data consists of one or more PowerPoint Presentation files (.pptx).</p> </li> <li> <p> <code>application/vnd.openxmlformats-officedocument.spreadsheetml.sheet</code>: The input data consists of one or more Excel Workbook files (.xlsx).</p> </li> <li> <p> <code>application/x-xliff+xml</code>: The input data consists of one or more XML Localization Interchange File Format (XLIFF) files (.xlf). Amazon Translate supports only XLIFF version 1.2.</p> </li> </ul> <important> <p>If you structure your input data as HTML, ensure that you set this parameter to <code>text/html</code>. By doing so, you cut costs by limiting the translation to the contents of the <code>html</code> element in each file. Otherwise, if you set this parameter to <code>text/plain</code>, your costs will cover the translation of every character.</p> </important>',
    ),
  ),
}).describe('The input configuration properties for requesting a batch translation job.')

export type InputDataConfig = typeof InputDataConfigSchema.infer

export const OutputDataConfigSchema = type({
  S3Uri: type(S3UriSchema).and(
    type('unknown').describe(
      "The URI of the S3 folder that contains a translation job's output file. The folder must be in the same Region as the API endpoint that you are calling.",
    ),
  ),
  'EncryptionKey?': EncryptionKeySchema,
}).describe('The output configuration properties for a batch translation job.')

export type OutputDataConfig = typeof OutputDataConfigSchema.infer

export const IamRoleArnSchema = type('string')
  .and(/arn:aws(-[^:]+)?:iam::[0-9]{12}:role\/.+/)
  .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type IamRoleArn = typeof IamRoleArnSchema.infer

export const FormalitySchema = type("'FORMAL' | 'INFORMAL'")

export type Formality = typeof FormalitySchema.infer

export const ProfanitySchema = type("'MASK'")

export type Profanity = typeof ProfanitySchema.infer

export const TranslationSettingsSchema = type({
  'Formality?': type(FormalitySchema).and(
    type('unknown').describe(
      '<p>You can optionally specify the desired level of formality for translations to supported target languages. The formality setting controls the level of formal language usage (also known as <a href="https://en.wikipedia.org/wiki/Register_(sociolinguistics)">register</a>) in the translation output. You can set the value to informal or formal. If you don\'t specify a value for formality, or if the target language doesn\'t support formality, the translation will ignore the formality setting.</p> <p> If you specify multiple target languages for the job, translate ignores the formality setting for any unsupported target language.</p> <p>For a list of target languages that support formality, see <a href="https://docs.aws.amazon.com/translate/latest/dg/customizing-translations-formality.html#customizing-translations-formality-languages">Supported languages</a> in the Amazon Translate Developer Guide.</p>',
    ),
  ),
  'Profanity?': type(ProfanitySchema).and(
    type('unknown').describe(
      "<p>Enable the profanity setting if you want Amazon Translate to mask profane words and phrases in your translation output.</p> <p>To mask profane words and phrases, Amazon Translate replaces them with the grawlix string “?$#@$“. This 5-character sequence is used for each profane word or phrase, regardless of the length or number of words.</p> <p>Amazon Translate doesn't detect profanity in all of its supported languages. For languages that don't support profanity detection, see <a href=\"https://docs.aws.amazon.com/translate/latest/dg/customizing-translations-profanity.html#customizing-translations-profanity-languages\">Unsupported languages</a> in the Amazon Translate Developer Guide.</p> <p>If you specify multiple target languages for the job, all the target languages must support profanity masking. If any of the target languages don't support profanity masking, the translation job won't mask profanity for any target language.</p>",
    ),
  ),
}).describe(
  'Settings to configure your translation output, including the option to set the formality level of the output text and the option to mask profane words and phrases.',
)

export type TranslationSettings = typeof TranslationSettingsSchema.infer

export const TextTranslationJobPropertiesSchema = type({
  'JobId?': type(JobIdSchema).and(type('unknown').describe('The ID of the translation job.')),
  'JobName?': type(JobNameSchema).and(
    type('unknown').describe('The user-defined name of the translation job.'),
  ),
  'JobStatus?': type(JobStatusSchema).and(
    type('unknown').describe('The status of the translation job.'),
  ),
  'JobDetails?': type(JobDetailsSchema).and(
    type('unknown').describe(
      'The number of documents successfully and unsuccessfully processed during the translation job.',
    ),
  ),
  'SourceLanguageCode?': type(LanguageCodeStringSchema).and(
    type('unknown').describe(
      'The language code of the language of the source text. The language must be a language supported by Amazon Translate.',
    ),
  ),
  'TargetLanguageCodes?': type(TargetLanguageCodeStringListSchema).and(
    type('unknown').describe(
      'The language code of the language of the target text. The language must be a language supported by Amazon Translate.',
    ),
  ),
  'TerminologyNames?': type(ResourceNameListSchema).and(
    type('unknown').describe(
      'A list containing the names of the terminologies applied to a translation job. Only one terminology can be applied per <a>StartTextTranslationJob</a> request at this time.',
    ),
  ),
  'ParallelDataNames?': type(ResourceNameListSchema).and(
    type('unknown').describe(
      'A list containing the names of the parallel data resources applied to the translation job.',
    ),
  ),
  'Message?': type(UnboundedLengthStringSchema).and(
    type('unknown').describe(
      'An explanation of any errors that may have occurred during the translation job.',
    ),
  ),
  'SubmittedTime?': type(TimestampSchema).and(
    type('unknown').describe('The time at which the translation job was submitted.'),
  ),
  'EndTime?': type(TimestampSchema).and(
    type('unknown').describe('The time at which the translation job ended.'),
  ),
  'InputDataConfig?': type(InputDataConfigSchema).and(
    type('unknown').describe(
      'The input configuration properties that were specified when the job was requested.',
    ),
  ),
  'OutputDataConfig?': type(OutputDataConfigSchema).and(
    type('unknown').describe(
      'The output configuration properties that were specified when the job was requested.',
    ),
  ),
  'DataAccessRoleArn?': type(IamRoleArnSchema).and(
    type('unknown').describe(
      "The Amazon Resource Name (ARN) of an AWS Identity Access and Management (IAM) role that granted Amazon Translate read access to the job's input data.",
    ),
  ),
  'Settings?': type(TranslationSettingsSchema).and(
    type('unknown').describe('Settings that modify the translation output.'),
  ),
}).describe('Provides information about a translation job.')

export type TextTranslationJobProperties = typeof TextTranslationJobPropertiesSchema.infer

export const DescribeTextTranslationJobResponseSchema = type({
  'TextTranslationJobProperties?': type(TextTranslationJobPropertiesSchema).and(
    type('unknown').describe(
      'An object that contains the properties associated with an asynchronous batch translation job.',
    ),
  ),
})

export type DescribeTextTranslationJobResponse =
  typeof DescribeTextTranslationJobResponseSchema.infer

export const DescribeTextTranslationJobRequestSchema = type({
  JobId: type(JobIdSchema).and(
    type('unknown').describe(
      'The identifier that Amazon Translate generated for the job. The <a>StartTextTranslationJob</a> operation returns this identifier in its response.',
    ),
  ),
})

export type DescribeTextTranslationJobRequest = typeof DescribeTextTranslationJobRequestSchema.infer

export const ParallelDataArnSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type ParallelDataArn = typeof ParallelDataArnSchema.infer

export const LanguageCodeStringListSchema = type(LanguageCodeStringSchema).array()

export type LanguageCodeStringList = typeof LanguageCodeStringListSchema.infer

export const LongSchema = type('number.integer')

export type Long = typeof LongSchema.infer

export const ParallelDataPropertiesSchema = type({
  'Name?': type(ResourceNameSchema).and(
    type('unknown').describe('The custom name assigned to the parallel data resource.'),
  ),
  'Arn?': type(ParallelDataArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the parallel data resource.'),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('The description assigned to the parallel data resource.'),
  ),
  'Status?': type(ParallelDataStatusSchema).and(
    type('unknown').describe(
      'The status of the parallel data resource. When the parallel data is ready for you to use, the status is <code>ACTIVE</code>.',
    ),
  ),
  'SourceLanguageCode?': type(LanguageCodeStringSchema).and(
    type('unknown').describe('The source language of the translations in the parallel data file.'),
  ),
  'TargetLanguageCodes?': type(LanguageCodeStringListSchema).and(
    type('unknown').describe(
      'The language codes for the target languages available in the parallel data file. All possible target languages are returned as an array.',
    ),
  ),
  'ParallelDataConfig?': type(ParallelDataConfigSchema).and(
    type('unknown').describe(
      'Specifies the format and S3 location of the parallel data input file.',
    ),
  ),
  'Message?': type(UnboundedLengthStringSchema).and(
    type('unknown').describe(
      'Additional information from Amazon Translate about the parallel data resource. ',
    ),
  ),
  'ImportedDataSize?': type(LongSchema).and(
    type('unknown').describe(
      'The number of UTF-8 characters that Amazon Translate imported from the parallel data input file. This number includes only the characters in your translation examples. It does not include characters that are used to format your file. For example, if you provided a Translation Memory Exchange (.tmx) file, this number does not include the tags.',
    ),
  ),
  'ImportedRecordCount?': type(LongSchema).and(
    type('unknown').describe(
      'The number of records successfully imported from the parallel data input file.',
    ),
  ),
  'FailedRecordCount?': type(LongSchema).and(
    type('unknown').describe(
      'The number of records unsuccessfully imported from the parallel data input file.',
    ),
  ),
  'SkippedRecordCount?': type(LongSchema).and(
    type('unknown').describe(
      'The number of items in the input file that Amazon Translate skipped when you created or updated the parallel data resource. For example, Amazon Translate skips empty records, empty target texts, and empty lines.',
    ),
  ),
  'EncryptionKey?': EncryptionKeySchema,
  'CreatedAt?': type(TimestampSchema).and(
    type('unknown').describe('The time at which the parallel data resource was created.'),
  ),
  'LastUpdatedAt?': type(TimestampSchema).and(
    type('unknown').describe('The time at which the parallel data resource was last updated.'),
  ),
  'LatestUpdateAttemptStatus?': type(ParallelDataStatusSchema).and(
    type('unknown').describe(
      'The status of the most recent update attempt for the parallel data resource.',
    ),
  ),
  'LatestUpdateAttemptAt?': type(TimestampSchema).and(
    type('unknown').describe('The time that the most recent update was attempted.'),
  ),
}).describe('The properties of a parallel data resource.')

export type ParallelDataProperties = typeof ParallelDataPropertiesSchema.infer

export const StringSchema = type('string')
  .and(/[\P{M}\p{M}]{0,10000}/u)
  .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'))

export type String = typeof StringSchema.infer

export const ParallelDataDataLocationSchema = type({
  RepositoryType: type(StringSchema).and(
    type('unknown').describe(
      'Describes the repository that contains the parallel data input file.',
    ),
  ),
  Location: type(StringSchema).and(
    type('unknown').describe(
      "<p>The Amazon S3 location of the parallel data input file. The location is returned as a presigned URL to that has a 30-minute expiration.</p> <important> <p>Amazon Translate doesn't scan all input files for the risk of CSV injection attacks. </p> <p>CSV injection occurs when a .csv or .tsv file is altered so that a record contains malicious code. The record begins with a special character, such as =, +, -, or @. When the file is opened in a spreadsheet program, the program might interpret the record as a formula and run the code within it.</p> <p>Before you download an input file from Amazon S3, ensure that you recognize the file and trust its creator.</p> </important>",
    ),
  ),
}).describe(
  'The location of the most recent parallel data input file that was successfully imported into Amazon Translate.',
)

export type ParallelDataDataLocation = typeof ParallelDataDataLocationSchema.infer

export const GetParallelDataResponseSchema = type({
  'ParallelDataProperties?': type(ParallelDataPropertiesSchema).and(
    type('unknown').describe(
      'The properties of the parallel data resource that is being retrieved.',
    ),
  ),
  'DataLocation?': type(ParallelDataDataLocationSchema).and(
    type('unknown').describe(
      "<p>The Amazon S3 location of the most recent parallel data input file that was successfully imported into Amazon Translate. The location is returned as a presigned URL that has a 30-minute expiration.</p> <important> <p>Amazon Translate doesn't scan all input files for the risk of CSV injection attacks. </p> <p>CSV injection occurs when a .csv or .tsv file is altered so that a record contains malicious code. The record begins with a special character, such as =, +, -, or @. When the file is opened in a spreadsheet program, the program might interpret the record as a formula and run the code within it.</p> <p>Before you download an input file from Amazon S3, ensure that you recognize the file and trust its creator.</p> </important>",
    ),
  ),
  'AuxiliaryDataLocation?': type(ParallelDataDataLocationSchema).and(
    type('unknown').describe(
      'The Amazon S3 location of a file that provides any errors or warnings that were produced by your input file. This file was created when Amazon Translate attempted to create a parallel data resource. The location is returned as a presigned URL to that has a 30-minute expiration.',
    ),
  ),
  'LatestUpdateAttemptAuxiliaryDataLocation?': type(ParallelDataDataLocationSchema).and(
    type('unknown').describe(
      'The Amazon S3 location of a file that provides any errors or warnings that were produced by your input file. This file was created when Amazon Translate attempted to update a parallel data resource. The location is returned as a presigned URL to that has a 30-minute expiration.',
    ),
  ),
})

export type GetParallelDataResponse = typeof GetParallelDataResponseSchema.infer

export const GetParallelDataRequestSchema = type({
  Name: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the parallel data resource that is being retrieved.'),
  ),
})

export type GetParallelDataRequest = typeof GetParallelDataRequestSchema.infer

export const TerminologyArnSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type TerminologyArn = typeof TerminologyArnSchema.infer

export const DirectionalitySchema = type("'UNI' | 'MULTI'")

export type Directionality = typeof DirectionalitySchema.infer

export const TerminologyDataFormatSchema = type("'CSV' | 'TMX' | 'TSV'")

export type TerminologyDataFormat = typeof TerminologyDataFormatSchema.infer

export const TerminologyPropertiesSchema = type({
  'Name?': type(ResourceNameSchema).and(
    type('unknown').describe('The name of the custom terminology.'),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('The description of the custom terminology properties.'),
  ),
  'Arn?': type(TerminologyArnSchema).and(
    type('unknown').describe(' The Amazon Resource Name (ARN) of the custom terminology. '),
  ),
  'SourceLanguageCode?': type(LanguageCodeStringSchema).and(
    type('unknown').describe(
      'The language code for the source text of the translation request for which the custom terminology is being used.',
    ),
  ),
  'TargetLanguageCodes?': type(LanguageCodeStringListSchema).and(
    type('unknown').describe(
      'The language codes for the target languages available with the custom terminology resource. All possible target languages are returned in array.',
    ),
  ),
  'EncryptionKey?': type(EncryptionKeySchema).and(
    type('unknown').describe('The encryption key for the custom terminology.'),
  ),
  'SizeBytes?': type(IntegerSchema).and(
    type('unknown').describe('The size of the file used when importing a custom terminology.'),
  ),
  'TermCount?': type(IntegerSchema).and(
    type('unknown').describe('The number of terms included in the custom terminology.'),
  ),
  'CreatedAt?': type(TimestampSchema).and(
    type('unknown').describe(
      'The time at which the custom terminology was created, based on the timestamp.',
    ),
  ),
  'LastUpdatedAt?': type(TimestampSchema).and(
    type('unknown').describe(
      'The time at which the custom terminology was last update, based on the timestamp.',
    ),
  ),
  'Directionality?': type(DirectionalitySchema).and(
    type('unknown').describe(
      '<p>The directionality of your terminology resource indicates whether it has one source language (uni-directional) or multiple (multi-directional). </p> <dl> <dt>UNI</dt> <dd> <p>The terminology resource has one source language (the first column in a CSV file), and all of its other languages are target languages.</p> </dd> <dt>MULTI</dt> <dd> <p>Any language in the terminology resource can be the source language.</p> </dd> </dl>',
    ),
  ),
  'Message?': type(UnboundedLengthStringSchema).and(
    type('unknown').describe(
      'Additional information from Amazon Translate about the terminology resource.',
    ),
  ),
  'SkippedTermCount?': type(IntegerSchema).and(
    type('unknown').describe(
      'The number of terms in the input file that Amazon Translate skipped when you created or updated the terminology resource.',
    ),
  ),
  'Format?': type(TerminologyDataFormatSchema).and(
    type('unknown').describe('The format of the custom terminology input file.'),
  ),
}).describe('The properties of the custom terminology.')

export type TerminologyProperties = typeof TerminologyPropertiesSchema.infer

export const TerminologyDataLocationSchema = type({
  RepositoryType: type(StringSchema).and(
    type('unknown').describe('The repository type for the custom terminology data.'),
  ),
  Location: type(StringSchema).and(
    type('unknown').describe(
      "<p>The Amazon S3 location of the most recent custom terminology input file that was successfully imported into Amazon Translate. The location is returned as a presigned URL that has a 30-minute expiration .</p> <important> <p>Amazon Translate doesn't scan all input files for the risk of CSV injection attacks. </p> <p>CSV injection occurs when a .csv or .tsv file is altered so that a record contains malicious code. The record begins with a special character, such as =, +, -, or @. When the file is opened in a spreadsheet program, the program might interpret the record as a formula and run the code within it.</p> <p>Before you download an input file from Amazon S3, ensure that you recognize the file and trust its creator.</p> </important>",
    ),
  ),
}).describe('The location of the custom terminology data.')

export type TerminologyDataLocation = typeof TerminologyDataLocationSchema.infer

export const GetTerminologyResponseSchema = type({
  'TerminologyProperties?': type(TerminologyPropertiesSchema).and(
    type('unknown').describe('The properties of the custom terminology being retrieved.'),
  ),
  'TerminologyDataLocation?': type(TerminologyDataLocationSchema).and(
    type('unknown').describe(
      "<p>The Amazon S3 location of the most recent custom terminology input file that was successfully imported into Amazon Translate. The location is returned as a presigned URL that has a 30-minute expiration.</p> <important> <p>Amazon Translate doesn't scan all input files for the risk of CSV injection attacks. </p> <p>CSV injection occurs when a .csv or .tsv file is altered so that a record contains malicious code. The record begins with a special character, such as =, +, -, or @. When the file is opened in a spreadsheet program, the program might interpret the record as a formula and run the code within it.</p> <p>Before you download an input file from Amazon S3, ensure that you recognize the file and trust its creator.</p> </important>",
    ),
  ),
  'AuxiliaryDataLocation?': type(TerminologyDataLocationSchema).and(
    type('unknown').describe(
      'The Amazon S3 location of a file that provides any errors or warnings that were produced by your input file. This file was created when Amazon Translate attempted to create a terminology resource. The location is returned as a presigned URL to that has a 30-minute expiration.',
    ),
  ),
})

export type GetTerminologyResponse = typeof GetTerminologyResponseSchema.infer

export const GetTerminologyRequestSchema = type({
  Name: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the custom terminology being retrieved.'),
  ),
  'TerminologyDataFormat?': type(TerminologyDataFormatSchema).and(
    type('unknown').describe(
      "<p>The data format of the custom terminology being retrieved.</p> <p>If you don't specify this parameter, Amazon Translate returns a file with the same format as the file that was imported to create the terminology. </p> <p>If you specify this parameter when you retrieve a multi-directional terminology resource, you must specify the same format as the input file that was imported to create it. Otherwise, Amazon Translate throws an error.</p>",
    ),
  ),
})

export type GetTerminologyRequest = typeof GetTerminologyRequestSchema.infer

export const ImportTerminologyResponseSchema = type({
  'TerminologyProperties?': type(TerminologyPropertiesSchema).and(
    type('unknown').describe('The properties of the custom terminology being imported.'),
  ),
  'AuxiliaryDataLocation?': type(TerminologyDataLocationSchema).and(
    type('unknown').describe(
      'The Amazon S3 location of a file that provides any errors or warnings that were produced by your input file. This file was created when Amazon Translate attempted to create a terminology resource. The location is returned as a presigned URL to that has a 30 minute expiration.',
    ),
  ),
})

export type ImportTerminologyResponse = typeof ImportTerminologyResponseSchema.infer

export const MergeStrategySchema = type("'OVERWRITE'")

export type MergeStrategy = typeof MergeStrategySchema.infer

export const TerminologyFileSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 10485760 || ctx.mustBe('at most 10485760 characters'),
)

export type TerminologyFile = typeof TerminologyFileSchema.infer

export const TerminologyDataSchema = type({
  File: type(TerminologyFileSchema).and(
    type('unknown').describe(
      'The file containing the custom terminology data. Your version of the AWS SDK performs a Base64-encoding on this field before sending a request to the AWS service. Users of the SDK should not perform Base64-encoding themselves.',
    ),
  ),
  Format: type(TerminologyDataFormatSchema).and(
    type('unknown').describe('The data format of the custom terminology.'),
  ),
  'Directionality?': type(DirectionalitySchema).and(
    type('unknown').describe(
      '<p>The directionality of your terminology resource indicates whether it has one source language (uni-directional) or multiple (multi-directional).</p> <dl> <dt>UNI</dt> <dd> <p>The terminology resource has one source language (for example, the first column in a CSV file), and all of its other languages are target languages. </p> </dd> <dt>MULTI</dt> <dd> <p>Any language in the terminology resource can be the source language or a target language. A single multi-directional terminology resource can be used for jobs that translate different language pairs. For example, if the terminology contains English and Spanish terms, it can be used for jobs that translate English to Spanish and Spanish to English.</p> </dd> </dl> <p>When you create a custom terminology resource without specifying the directionality, it behaves as uni-directional terminology, although this parameter will have a null value.</p>',
    ),
  ),
}).describe(
  'The data associated with the custom terminology. For information about the custom terminology file, see <a href="https://docs.aws.amazon.com/translate/latest/dg/creating-custom-terminology.html"> Creating a Custom Terminology</a>.',
)

export type TerminologyData = typeof TerminologyDataSchema.infer

export const ImportTerminologyRequestSchema = type({
  Name: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the custom terminology being imported.'),
  ),
  MergeStrategy: type(MergeStrategySchema).and(
    type('unknown').describe(
      'The merge strategy of the custom terminology being imported. Currently, only the OVERWRITE merge strategy is supported. In this case, the imported terminology will overwrite an existing terminology of the same name.',
    ),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('The description of the custom terminology being imported.'),
  ),
  TerminologyData: type(TerminologyDataSchema).and(
    type('unknown').describe('The terminology data for the custom terminology being imported.'),
  ),
  'EncryptionKey?': type(EncryptionKeySchema).and(
    type('unknown').describe('The encryption key for the custom terminology being imported.'),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'Tags to be associated with this resource. A tag is a key-value pair that adds metadata to a resource. Each tag key for the resource must be unique. For more information, see <a href="https://docs.aws.amazon.com/translate/latest/dg/tagging.html"> Tagging your resources</a>.',
    ),
  ),
})

export type ImportTerminologyRequest = typeof ImportTerminologyRequestSchema.infer

export const LocalizedNameStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type LocalizedNameString = typeof LocalizedNameStringSchema.infer

export const LanguageSchema = type({
  LanguageName: type(LocalizedNameStringSchema).and(
    type('unknown').describe('Language name of the supported language.'),
  ),
  LanguageCode: type(LanguageCodeStringSchema).and(
    type('unknown').describe('Language code for the supported language.'),
  ),
}).describe('A supported language.')

export type Language = typeof LanguageSchema.infer

export const LanguagesListSchema = type(LanguageSchema).array()

export type LanguagesList = typeof LanguagesListSchema.infer

export const DisplayLanguageCodeSchema = type(
  "'de' | 'en' | 'es' | 'fr' | 'it' | 'ja' | 'ko' | 'pt' | 'zh' | 'zh-TW'",
)

export type DisplayLanguageCode = typeof DisplayLanguageCodeSchema.infer

export const NextTokenSchema = type('string')
  .and(/\p{ASCII}{0,8192}/u)
  .narrow((data, ctx) => [...data].length <= 8192 || ctx.mustBe('at most 8192 characters'))

export type NextToken = typeof NextTokenSchema.infer

export const ListLanguagesResponseSchema = type({
  'Languages?': type(LanguagesListSchema).and(
    type('unknown').describe('The list of supported languages.'),
  ),
  'DisplayLanguageCode?': type(DisplayLanguageCodeSchema).and(
    type('unknown').describe('The language code passed in with the request.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      ' If the response does not include all remaining results, use the NextToken in the next request to fetch the next group of supported languages.',
    ),
  ),
})

export type ListLanguagesResponse = typeof ListLanguagesResponseSchema.infer

export const MaxResultsIntegerSchema = type('number.integer >= 1 & number.integer <= 500')

export type MaxResultsInteger = typeof MaxResultsIntegerSchema.infer

export const ListLanguagesRequestSchema = type({
  'DisplayLanguageCode?': type(DisplayLanguageCodeSchema).and(
    type('unknown').describe(
      'The language code for the language to use to display the language names in the response. The language code is <code>en</code> by default. ',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'Include the NextToken value to fetch the next group of supported languages. ',
    ),
  ),
  'MaxResults?': type(MaxResultsIntegerSchema).and(
    type('unknown').describe('The maximum number of results to return in each response.'),
  ),
})

export type ListLanguagesRequest = typeof ListLanguagesRequestSchema.infer

export const UnsupportedDisplayLanguageCodeExceptionSchema = type('unknown')

export type UnsupportedDisplayLanguageCodeException =
  typeof UnsupportedDisplayLanguageCodeExceptionSchema.infer

export const ParallelDataPropertiesListSchema = type(ParallelDataPropertiesSchema).array()

export type ParallelDataPropertiesList = typeof ParallelDataPropertiesListSchema.infer

export const ListParallelDataResponseSchema = type({
  'ParallelDataPropertiesList?': type(ParallelDataPropertiesListSchema).and(
    type('unknown').describe(
      'The properties of the parallel data resources returned by this request.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null if there are no additional pages.',
    ),
  ),
})

export type ListParallelDataResponse = typeof ListParallelDataResponseSchema.infer

export const ListParallelDataRequestSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A string that specifies the next page of results to return in a paginated response.',
    ),
  ),
  'MaxResults?': type(MaxResultsIntegerSchema).and(
    type('unknown').describe(
      'The maximum number of parallel data resources returned for each request.',
    ),
  ),
})

export type ListParallelDataRequest = typeof ListParallelDataRequestSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'Tags associated with the Amazon Translate resource being queried. A tag is a key-value pair that adds as a metadata to a resource used by Amazon Translate. For example, a tag with "Sales" as the key might be added to a resource to indicate its use by the sales department. ',
    ),
  ),
})

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const ResourceArnSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type ResourceArn = typeof ResourceArnSchema.infer

export const ListTagsForResourceRequestSchema = type({
  ResourceArn: type(ResourceArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the given Amazon Translate resource you are querying. ',
    ),
  ),
})

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const TerminologyPropertiesListSchema = type(TerminologyPropertiesSchema).array()

export type TerminologyPropertiesList = typeof TerminologyPropertiesListSchema.infer

export const ListTerminologiesResponseSchema = type({
  'TerminologyPropertiesList?': type(TerminologyPropertiesListSchema).and(
    type('unknown').describe(
      'The properties list of the custom terminologies returned on the list request.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      ' If the response to the ListTerminologies was truncated, the NextToken fetches the next group of custom terminologies.',
    ),
  ),
})

export type ListTerminologiesResponse = typeof ListTerminologiesResponseSchema.infer

export const ListTerminologiesRequestSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If the result of the request to ListTerminologies was truncated, include the NextToken to fetch the next group of custom terminologies. ',
    ),
  ),
  'MaxResults?': type(MaxResultsIntegerSchema).and(
    type('unknown').describe(
      'The maximum number of custom terminologies returned per list request.',
    ),
  ),
})

export type ListTerminologiesRequest = typeof ListTerminologiesRequestSchema.infer

export const TextTranslationJobPropertiesListSchema = type(
  TextTranslationJobPropertiesSchema,
).array()

export type TextTranslationJobPropertiesList = typeof TextTranslationJobPropertiesListSchema.infer

export const ListTextTranslationJobsResponseSchema = type({
  'TextTranslationJobPropertiesList?': type(TextTranslationJobPropertiesListSchema).and(
    type('unknown').describe('A list containing the properties of each job that is returned.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to use to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
    ),
  ),
})

export type ListTextTranslationJobsResponse = typeof ListTextTranslationJobsResponseSchema.infer

export const TextTranslationJobFilterSchema = type({
  'JobName?': type(JobNameSchema).and(
    type('unknown').describe('Filters the list of jobs by name.'),
  ),
  'JobStatus?': type(JobStatusSchema).and(
    type('unknown').describe('Filters the list of jobs based by job status.'),
  ),
  'SubmittedBeforeTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'Filters the list of jobs based on the time that the job was submitted for processing and returns only the jobs submitted before the specified time. Jobs are returned in ascending order, oldest to newest.',
    ),
  ),
  'SubmittedAfterTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'Filters the list of jobs based on the time that the job was submitted for processing and returns only the jobs submitted after the specified time. Jobs are returned in descending order, newest to oldest.',
    ),
  ),
}).describe(
  'Provides information for filtering a list of translation jobs. For more information, see <a>ListTextTranslationJobs</a>.',
)

export type TextTranslationJobFilter = typeof TextTranslationJobFilterSchema.infer

export const ListTextTranslationJobsRequestSchema = type({
  'Filter?': type(TextTranslationJobFilterSchema).and(
    type('unknown').describe(
      'The parameters that specify which batch translation jobs to retrieve. Filters include job name, job status, and submission time. You can only set one filter at a time.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The token to request the next page of results.'),
  ),
  'MaxResults?': type(MaxResultsIntegerSchema).and(
    type('unknown').describe(
      'The maximum number of results to return in each page. The default value is 100.',
    ),
  ),
})

export type ListTextTranslationJobsRequest = typeof ListTextTranslationJobsRequestSchema.infer

export const InvalidFilterExceptionSchema = type('unknown')

export type InvalidFilterException = typeof InvalidFilterExceptionSchema.infer

export const StartTextTranslationJobResponseSchema = type({
  'JobId?': type(JobIdSchema).and(
    type('unknown').describe(
      'The identifier generated for the job. To get the status of a job, use this ID with the <a>DescribeTextTranslationJob</a> operation.',
    ),
  ),
  'JobStatus?': type(JobStatusSchema).and(
    type('unknown').describe(
      "<p>The status of the job. Possible values include:</p> <ul> <li> <p> <code>SUBMITTED</code> - The job has been received and is queued for processing.</p> </li> <li> <p> <code>IN_PROGRESS</code> - Amazon Translate is processing the job.</p> </li> <li> <p> <code>COMPLETED</code> - The job was successfully completed and the output is available.</p> </li> <li> <p> <code>COMPLETED_WITH_ERROR</code> - The job was completed with errors. The errors can be analyzed in the job's output.</p> </li> <li> <p> <code>FAILED</code> - The job did not complete. To get details, use the <a>DescribeTextTranslationJob</a> operation.</p> </li> <li> <p> <code>STOP_REQUESTED</code> - The user who started the job has requested that it be stopped.</p> </li> <li> <p> <code>STOPPED</code> - The job has been stopped.</p> </li> </ul>",
    ),
  ),
})

export type StartTextTranslationJobResponse = typeof StartTextTranslationJobResponseSchema.infer

export const StartTextTranslationJobRequestSchema = type({
  'JobName?': type(JobNameSchema).and(
    type('unknown').describe('The name of the batch translation job to be performed.'),
  ),
  InputDataConfig: type(InputDataConfigSchema).and(
    type('unknown').describe(
      'Specifies the format and location of the input documents for the translation job.',
    ),
  ),
  OutputDataConfig: type(OutputDataConfigSchema).and(
    type('unknown').describe('Specifies the S3 folder to which your job output will be saved. '),
  ),
  DataAccessRoleArn: type(IamRoleArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of an AWS Identity Access and Management (IAM) role that grants Amazon Translate read access to your input data. For more information, see <a href="https://docs.aws.amazon.com/translate/latest/dg/identity-and-access-management.html">Identity and access management </a>.',
    ),
  ),
  SourceLanguageCode: type(LanguageCodeStringSchema).and(
    type('unknown').describe(
      'The language code of the input language. Specify the language if all input documents share the same language. If you don\'t know the language of the source files, or your input documents contains different source languages, select <code>auto</code>. Amazon Translate auto detects the source language for each input document. For a list of supported language codes, see <a href="https://docs.aws.amazon.com/translate/latest/dg/what-is-languages.html">Supported languages</a>.',
    ),
  ),
  TargetLanguageCodes: type(TargetLanguageCodeStringListSchema).and(
    type('unknown').describe(
      '<p>The target languages of the translation job. Enter up to 10 language codes. Each input file is translated into each target language.</p> <p>Each language code is 2 or 5 characters long. For a list of language codes, see <a href="https://docs.aws.amazon.com/translate/latest/dg/what-is-languages.html">Supported languages</a>.</p>',
    ),
  ),
  'TerminologyNames?': type(ResourceNameListSchema).and(
    type('unknown').describe(
      '<p>The name of a custom terminology resource to add to the translation job. This resource lists examples source terms and the desired translation for each term.</p> <p>This parameter accepts only one custom terminology resource.</p> <p>If you specify multiple target languages for the job, translate uses the designated terminology for each requested target language that has an entry for the source term in the terminology file.</p> <p>For a list of available custom terminology resources, use the <a>ListTerminologies</a> operation.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/translate/latest/dg/how-custom-terminology.html">Custom terminology</a>.</p>',
    ),
  ),
  'ParallelDataNames?': type(ResourceNameListSchema).and(
    type('unknown').describe(
      '<p>The name of a parallel data resource to add to the translation job. This resource consists of examples that show how you want segments of text to be translated. If you specify multiple target languages for the job, the parallel data file must include translations for all the target languages.</p> <p>When you add parallel data to a translation job, you create an <i>Active Custom Translation</i> job. </p> <p>This parameter accepts only one parallel data resource.</p> <note> <p>Active Custom Translation jobs are priced at a higher rate than other jobs that don\'t use parallel data. For more information, see <a href="http://aws.amazon.com/translate/pricing/">Amazon Translate pricing</a>.</p> </note> <p>For a list of available parallel data resources, use the <a>ListParallelData</a> operation.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/translate/latest/dg/customizing-translations-parallel-data.html"> Customizing your translations with parallel data</a>.</p>',
    ),
  ),
  ClientToken: type(ClientTokenStringSchema).and(
    type('unknown').describe(
      'A unique identifier for the request. This token is generated for you when using the Amazon Translate SDK.',
    ),
  ),
  'Settings?': type(TranslationSettingsSchema).and(
    type('unknown').describe(
      'Settings to configure your translation output, including the option to set the formality level of the output text and the option to mask profane words and phrases.',
    ),
  ),
})

export type StartTextTranslationJobRequest = typeof StartTextTranslationJobRequestSchema.infer

export const UnsupportedLanguagePairExceptionSchema = type('unknown')

export type UnsupportedLanguagePairException = typeof UnsupportedLanguagePairExceptionSchema.infer

export const StopTextTranslationJobResponseSchema = type({
  'JobId?': type(JobIdSchema).and(
    type('unknown').describe('The job ID of the stopped batch translation job.'),
  ),
  'JobStatus?': type(JobStatusSchema).and(
    type('unknown').describe(
      "The status of the designated job. Upon successful completion, the job's status will be <code>STOPPED</code>.",
    ),
  ),
})

export type StopTextTranslationJobResponse = typeof StopTextTranslationJobResponseSchema.infer

export const StopTextTranslationJobRequestSchema = type({
  JobId: type(JobIdSchema).and(type('unknown').describe('The job ID of the job to be stopped.')),
})

export type StopTextTranslationJobRequest = typeof StopTextTranslationJobRequestSchema.infer

export const TagResourceResponseSchema = type({})

export type TagResourceResponse = typeof TagResourceResponseSchema.infer

export const TagResourceRequestSchema = type({
  ResourceArn: type(ResourceArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the given Amazon Translate resource to which you want to associate the tags. ',
    ),
  ),
  Tags: type(TagListSchema).and(
    type('unknown').describe(
      'Tags being associated with a specific Amazon Translate resource. There can be a maximum of 50 tags (both existing and pending) associated with a specific resource.',
    ),
  ),
})

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const TranslatedDocumentContentSchema = type('string')

export type TranslatedDocumentContent = typeof TranslatedDocumentContentSchema.infer

export const TranslatedDocumentSchema = type({
  Content: type(TranslatedDocumentContentSchema).and(
    type('unknown').describe('The document containing the translated content.'),
  ),
}).describe('The translated content.')

export type TranslatedDocument = typeof TranslatedDocumentSchema.infer

export const TermSchema = type({
  'SourceText?': type(StringSchema).and(
    type('unknown').describe(
      'The source text of the term being translated by the custom terminology.',
    ),
  ),
  'TargetText?': type(StringSchema).and(
    type('unknown').describe(
      'The target text of the term being translated by the custom terminology.',
    ),
  ),
}).describe('The term being translated by the custom terminology.')

export type Term = typeof TermSchema.infer

export const TermListSchema = type(TermSchema).array()

export type TermList = typeof TermListSchema.infer

export const AppliedTerminologySchema = type({
  'Name?': type(ResourceNameSchema).and(
    type('unknown').describe(
      'The name of the custom terminology applied to the input text by Amazon Translate for the translated text response.',
    ),
  ),
  'Terms?': type(TermListSchema).and(
    type('unknown').describe(
      'The specific terms of the custom terminology applied to the input text by Amazon Translate for the translated text response. A maximum of 250 terms will be returned, and the specific terms applied will be the first 250 terms in the source text. ',
    ),
  ),
}).describe(
  'The custom terminology applied to the input text by Amazon Translate for the translated text response. This is optional in the response and will only be present if you specified terminology input in the request. Currently, only one terminology can be applied per TranslateText request.',
)

export type AppliedTerminology = typeof AppliedTerminologySchema.infer

export const AppliedTerminologyListSchema = type(AppliedTerminologySchema).array()

export type AppliedTerminologyList = typeof AppliedTerminologyListSchema.infer

export const TranslateDocumentResponseSchema = type({
  TranslatedDocument: type(TranslatedDocumentSchema).and(
    type('unknown').describe(
      'The document containing the translated content. The document format matches the source document format.',
    ),
  ),
  SourceLanguageCode: type(LanguageCodeStringSchema).and(
    type('unknown').describe('The language code of the source document.'),
  ),
  TargetLanguageCode: type(LanguageCodeStringSchema).and(
    type('unknown').describe('The language code of the translated document. '),
  ),
  'AppliedTerminologies?': type(AppliedTerminologyListSchema).and(
    type('unknown').describe(
      'The names of the custom terminologies applied to the input text by Amazon Translate to produce the translated text document.',
    ),
  ),
  'AppliedSettings?': TranslationSettingsSchema,
})

export type TranslateDocumentResponse = typeof TranslateDocumentResponseSchema.infer

export const DocumentContentSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 102400 || ctx.mustBe('at most 102400 characters'),
)

export type DocumentContent = typeof DocumentContentSchema.infer

export const DocumentSchema = type({
  Content: type(DocumentContentSchema).and(
    type('unknown').describe(
      'The <code>Content</code>field type is Binary large object (blob). This object contains the document content converted into base64-encoded binary data. If you use one of the AWS SDKs, the SDK performs the Base64-encoding on this field before sending the request. ',
    ),
  ),
  ContentType: type(ContentTypeSchema).and(
    type('unknown').describe(
      '<p>Describes the format of the document. You can specify one of the following:</p> <ul> <li> <p> <code>text/html</code> - The input data consists of HTML content. Amazon Translate translates only the text in the HTML element.</p> </li> <li> <p> <code>text/plain</code> - The input data consists of unformatted text. Amazon Translate translates every character in the content. </p> </li> <li> <p> <code>application/vnd.openxmlformats-officedocument.wordprocessingml.document</code> - The input data consists of a Word document (.docx).</p> </li> </ul>',
    ),
  ),
}).describe('The content and content type of a document.')

export type Document = typeof DocumentSchema.infer

export const TranslateDocumentRequestSchema = type({
  Document: type(DocumentSchema).and(
    type('unknown').describe(
      'The content and content type for the document to be translated. The document size must not exceed 100 KB.',
    ),
  ),
  'TerminologyNames?': type(ResourceNameListSchema).and(
    type('unknown').describe(
      '<p>The name of a terminology list file to add to the translation job. This file provides source terms and the desired translation for each term. A terminology list can contain a maximum of 256 terms. You can use one custom terminology resource in your translation request.</p> <p>Use the <a>ListTerminologies</a> operation to get the available terminology lists.</p> <p>For more information about custom terminology lists, see <a href="https://docs.aws.amazon.com/translate/latest/dg/how-custom-terminology.html">Custom terminology</a>.</p>',
    ),
  ),
  SourceLanguageCode: type(LanguageCodeStringSchema).and(
    type('unknown').describe(
      'The language code for the language of the source text. Do not use <code>auto</code>, because <code>TranslateDocument</code> does not support language auto-detection. For a list of supported language codes, see <a href="https://docs.aws.amazon.com/translate/latest/dg/what-is-languages.html">Supported languages</a>.',
    ),
  ),
  TargetLanguageCode: type(LanguageCodeStringSchema).and(
    type('unknown').describe(
      'The language code requested for the translated document. For a list of supported language codes, see <a href="https://docs.aws.amazon.com/translate/latest/dg/what-is-languages.html">Supported languages</a>.',
    ),
  ),
  'Settings?': TranslationSettingsSchema,
})

export type TranslateDocumentRequest = typeof TranslateDocumentRequestSchema.infer

export const ServiceUnavailableExceptionSchema = type('unknown')

export type ServiceUnavailableException = typeof ServiceUnavailableExceptionSchema.infer

export const TranslatedTextStringSchema = type('string')
  .and(/[\P{M}\p{M}]{0,20000}/u)
  .narrow((data, ctx) => [...data].length <= 20000 || ctx.mustBe('at most 20000 characters'))

export type TranslatedTextString = typeof TranslatedTextStringSchema.infer

export const TranslateTextResponseSchema = type({
  TranslatedText: type(TranslatedTextStringSchema).and(
    type('unknown').describe('The translated text.'),
  ),
  SourceLanguageCode: type(LanguageCodeStringSchema).and(
    type('unknown').describe('The language code for the language of the source text.'),
  ),
  TargetLanguageCode: type(LanguageCodeStringSchema).and(
    type('unknown').describe('The language code for the language of the target text. '),
  ),
  'AppliedTerminologies?': type(AppliedTerminologyListSchema).and(
    type('unknown').describe(
      'The names of the custom terminologies applied to the input text by Amazon Translate for the translated text response.',
    ),
  ),
  'AppliedSettings?': type(TranslationSettingsSchema).and(
    type('unknown').describe('Optional settings that modify the translation output.'),
  ),
})

export type TranslateTextResponse = typeof TranslateTextResponseSchema.infer

export const BoundedLengthStringSchema = type('string')
  .and(/[\P{M}\p{M}]{1,10000}/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'))

export type BoundedLengthString = typeof BoundedLengthStringSchema.infer

export const TranslateTextRequestSchema = type({
  Text: type(BoundedLengthStringSchema).and(
    type('unknown').describe(
      'The text to translate. The text string can be a maximum of 10,000 bytes long. Depending on your character set, this may be fewer than 10,000 characters.',
    ),
  ),
  'TerminologyNames?': type(ResourceNameListSchema).and(
    type('unknown').describe(
      '<p>The name of a terminology list file to add to the translation job. This file provides source terms and the desired translation for each term. A terminology list can contain a maximum of 256 terms. You can use one custom terminology resource in your translation request.</p> <p>Use the <a>ListTerminologies</a> operation to get the available terminology lists.</p> <p>For more information about custom terminology lists, see <a href="https://docs.aws.amazon.com/translate/latest/dg/how-custom-terminology.html">Custom terminology</a>.</p>',
    ),
  ),
  SourceLanguageCode: type(LanguageCodeStringSchema).and(
    type('unknown').describe(
      '<p>The language code for the language of the source text. For a list of language codes, see <a href="https://docs.aws.amazon.com/translate/latest/dg/what-is-languages.html">Supported languages</a>.</p> <p>To have Amazon Translate determine the source language of your text, you can specify <code>auto</code> in the <code>SourceLanguageCode</code> field. If you specify <code>auto</code>, Amazon Translate will call <a href="https://docs.aws.amazon.com/comprehend/latest/dg/comprehend-general.html">Amazon Comprehend</a> to determine the source language.</p> <note> <p>If you specify <code>auto</code>, you must send the <code>TranslateText</code> request in a region that supports Amazon Comprehend. Otherwise, the request returns an error indicating that autodetect is not supported. </p> </note>',
    ),
  ),
  TargetLanguageCode: type(LanguageCodeStringSchema).and(
    type('unknown').describe(
      'The language code requested for the language of the target text. For a list of language codes, see <a href="https://docs.aws.amazon.com/translate/latest/dg/what-is-languages.html">Supported languages</a>.',
    ),
  ),
  'Settings?': type(TranslationSettingsSchema).and(
    type('unknown').describe(
      'Settings to configure your translation output, including the option to set the formality level of the output text and the option to mask profane words and phrases.',
    ),
  ),
})

export type TranslateTextRequest = typeof TranslateTextRequestSchema.infer

export const TextSizeLimitExceededExceptionSchema = type('unknown')

export type TextSizeLimitExceededException = typeof TextSizeLimitExceededExceptionSchema.infer

export const DetectedLanguageLowConfidenceExceptionSchema = type('unknown')

export type DetectedLanguageLowConfidenceException =
  typeof DetectedLanguageLowConfidenceExceptionSchema.infer

export const UntagResourceResponseSchema = type({})

export type UntagResourceResponse = typeof UntagResourceResponseSchema.infer

export const TagKeyListSchema = type(type(TagKeySchema).array()).and(type('0 <= unknown[] <= 200'))

export type TagKeyList = typeof TagKeyListSchema.infer

export const UntagResourceRequestSchema = type({
  ResourceArn: type(ResourceArnSchema).and(
    type('unknown').describe(
      ' The Amazon Resource Name (ARN) of the given Amazon Translate resource from which you want to remove the tags. ',
    ),
  ),
  TagKeys: type(TagKeyListSchema).and(
    type('unknown').describe(
      'The initial part of a key-value pair that forms a tag being removed from a given resource. Keys must be unique and cannot be duplicated for a particular resource. ',
    ),
  ),
})

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const UpdateParallelDataResponseSchema = type({
  'Name?': type(ResourceNameSchema).and(
    type('unknown').describe('The name of the parallel data resource being updated.'),
  ),
  'Status?': type(ParallelDataStatusSchema).and(
    type('unknown').describe(
      'The status of the parallel data resource that you are attempting to update. Your update request is accepted only if this status is either <code>ACTIVE</code> or <code>FAILED</code>.',
    ),
  ),
  'LatestUpdateAttemptStatus?': type(ParallelDataStatusSchema).and(
    type('unknown').describe(
      'The status of the parallel data update attempt. When the updated parallel data resource is ready for you to use, the status is <code>ACTIVE</code>.',
    ),
  ),
  'LatestUpdateAttemptAt?': type(TimestampSchema).and(
    type('unknown').describe('The time that the most recent update was attempted.'),
  ),
})

export type UpdateParallelDataResponse = typeof UpdateParallelDataResponseSchema.infer

export const UpdateParallelDataRequestSchema = type({
  Name: type(ResourceNameSchema).and(
    type('unknown').describe('The name of the parallel data resource being updated.'),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe(
      'A custom description for the parallel data resource in Amazon Translate.',
    ),
  ),
  ParallelDataConfig: type(ParallelDataConfigSchema).and(
    type('unknown').describe(
      'Specifies the format and S3 location of the parallel data input file.',
    ),
  ),
  ClientToken: type(ClientTokenStringSchema).and(
    type('unknown').describe(
      'A unique identifier for the request. This token is automatically generated when you use Amazon Translate through an AWS SDK.',
    ),
  ),
})

export type UpdateParallelDataRequest = typeof UpdateParallelDataRequestSchema.infer

export const XAmzContentSha256ParamsSchema = type('string')
export const XAmzDateParamsSchema = type('string')
export const XAmzAlgorithmParamsSchema = type('string')
export const XAmzCredentialParamsSchema = type('string')
export const XAmzSecurityTokenParamsSchema = type('string')
export const XAmzSignatureParamsSchema = type('string')
export const XAmzSignedHeadersParamsSchema = type('string')

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetAWSShineFrontendService20170701CreateParallelDataHandler = defineHandler(
  {
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSShineFrontendService_20170701.CreateParallelData'",
      })['~standard'],
    },
    json: { '~standard': CreateParallelDataRequestSchema['~standard'] },
    response: { '~standard': CreateParallelDataResponseSchema['~standard'] },
  },
)

export const postXAmzTargetAWSShineFrontendService20170701DeleteParallelDataHandler = defineHandler(
  {
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSShineFrontendService_20170701.DeleteParallelData'",
      })['~standard'],
    },
    json: { '~standard': DeleteParallelDataRequestSchema['~standard'] },
    response: { '~standard': DeleteParallelDataResponseSchema['~standard'] },
  },
)

export const postXAmzTargetAWSShineFrontendService20170701DeleteTerminologyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSShineFrontendService_20170701.DeleteTerminology'",
    })['~standard'],
  },
  json: { '~standard': DeleteTerminologyRequestSchema['~standard'] },
})

export const postXAmzTargetAWSShineFrontendService20170701DescribeTextTranslationJobHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSShineFrontendService_20170701.DescribeTextTranslationJob'",
      })['~standard'],
    },
    json: { '~standard': DescribeTextTranslationJobRequestSchema['~standard'] },
    response: { '~standard': DescribeTextTranslationJobResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSShineFrontendService20170701GetParallelDataHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSShineFrontendService_20170701.GetParallelData'",
    })['~standard'],
  },
  json: { '~standard': GetParallelDataRequestSchema['~standard'] },
  response: { '~standard': GetParallelDataResponseSchema['~standard'] },
})

export const postXAmzTargetAWSShineFrontendService20170701GetTerminologyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSShineFrontendService_20170701.GetTerminology'",
    })['~standard'],
  },
  json: { '~standard': GetTerminologyRequestSchema['~standard'] },
  response: { '~standard': GetTerminologyResponseSchema['~standard'] },
})

export const postXAmzTargetAWSShineFrontendService20170701ImportTerminologyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSShineFrontendService_20170701.ImportTerminology'",
    })['~standard'],
  },
  json: { '~standard': ImportTerminologyRequestSchema['~standard'] },
  response: { '~standard': ImportTerminologyResponseSchema['~standard'] },
})

export const postXAmzTargetAWSShineFrontendService20170701ListLanguagesHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSShineFrontendService_20170701.ListLanguages'",
    })['~standard'],
  },
  json: { '~standard': ListLanguagesRequestSchema['~standard'] },
  response: { '~standard': ListLanguagesResponseSchema['~standard'] },
})

export const postXAmzTargetAWSShineFrontendService20170701ListParallelDataHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSShineFrontendService_20170701.ListParallelData'",
    })['~standard'],
  },
  json: { '~standard': ListParallelDataRequestSchema['~standard'] },
  response: { '~standard': ListParallelDataResponseSchema['~standard'] },
})

export const postXAmzTargetAWSShineFrontendService20170701ListTagsForResourceHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSShineFrontendService_20170701.ListTagsForResource'",
      })['~standard'],
    },
    json: { '~standard': ListTagsForResourceRequestSchema['~standard'] },
    response: { '~standard': ListTagsForResourceResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSShineFrontendService20170701ListTerminologiesHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSShineFrontendService_20170701.ListTerminologies'",
    })['~standard'],
  },
  json: { '~standard': ListTerminologiesRequestSchema['~standard'] },
  response: { '~standard': ListTerminologiesResponseSchema['~standard'] },
})

export const postXAmzTargetAWSShineFrontendService20170701ListTextTranslationJobsHandler =
  defineHandler({
    query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSShineFrontendService_20170701.ListTextTranslationJobs'",
      })['~standard'],
    },
    json: { '~standard': ListTextTranslationJobsRequestSchema['~standard'] },
    response: { '~standard': ListTextTranslationJobsResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSShineFrontendService20170701StartTextTranslationJobHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSShineFrontendService_20170701.StartTextTranslationJob'",
      })['~standard'],
    },
    json: { '~standard': StartTextTranslationJobRequestSchema['~standard'] },
    response: { '~standard': StartTextTranslationJobResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSShineFrontendService20170701StopTextTranslationJobHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSShineFrontendService_20170701.StopTextTranslationJob'",
      })['~standard'],
    },
    json: { '~standard': StopTextTranslationJobRequestSchema['~standard'] },
    response: { '~standard': StopTextTranslationJobResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSShineFrontendService20170701TagResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSShineFrontendService_20170701.TagResource'",
    })['~standard'],
  },
  json: { '~standard': TagResourceRequestSchema['~standard'] },
  response: { '~standard': TagResourceResponseSchema['~standard'] },
})

export const postXAmzTargetAWSShineFrontendService20170701TranslateDocumentHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSShineFrontendService_20170701.TranslateDocument'",
    })['~standard'],
  },
  json: { '~standard': TranslateDocumentRequestSchema['~standard'] },
  response: { '~standard': TranslateDocumentResponseSchema['~standard'] },
})

export const postXAmzTargetAWSShineFrontendService20170701TranslateTextHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSShineFrontendService_20170701.TranslateText'",
    })['~standard'],
  },
  json: { '~standard': TranslateTextRequestSchema['~standard'] },
  response: { '~standard': TranslateTextResponseSchema['~standard'] },
})

export const postXAmzTargetAWSShineFrontendService20170701UntagResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSShineFrontendService_20170701.UntagResource'",
    })['~standard'],
  },
  json: { '~standard': UntagResourceRequestSchema['~standard'] },
  response: { '~standard': UntagResourceResponseSchema['~standard'] },
})

export const postXAmzTargetAWSShineFrontendService20170701UpdateParallelDataHandler = defineHandler(
  {
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSShineFrontendService_20170701.UpdateParallelData'",
      })['~standard'],
    },
    json: { '~standard': UpdateParallelDataRequestSchema['~standard'] },
    response: { '~standard': UpdateParallelDataResponseSchema['~standard'] },
  },
)
