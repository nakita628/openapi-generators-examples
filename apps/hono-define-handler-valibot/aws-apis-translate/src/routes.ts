import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ResourceNameSchema = v.pipe(
  v.string(),
  v.regex(/^([A-Za-z0-9-]_?)+$/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type ResourceName = v.InferOutput<typeof ResourceNameSchema>

export const ParallelDataStatusSchema = v.picklist([
  'CREATING',
  'UPDATING',
  'ACTIVE',
  'DELETING',
  'FAILED',
])

export type ParallelDataStatus = v.InferOutput<typeof ParallelDataStatusSchema>

export const CreateParallelDataResponseSchema = v.partial(
  v.object({
    Name: v.intersect([
      ResourceNameSchema,
      v.pipe(
        v.any(),
        v.description('The custom name that you assigned to the parallel data resource.'),
      ),
    ]),
    Status: v.intersect([
      ParallelDataStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          'The status of the parallel data resource. When the resource is ready for you to use, the status is <code>ACTIVE</code>.',
        ),
      ),
    ]),
  }),
)

export type CreateParallelDataResponse = v.InferOutput<typeof CreateParallelDataResponseSchema>

export const DescriptionSchema = v.pipe(
  v.string(),
  v.regex(/[\P{M}\p{M}]{0,256}/u),
  v.maxCodePoints(256),
)

export type Description = v.InferOutput<typeof DescriptionSchema>

export const S3UriSchema = v.pipe(
  v.string(),
  v.regex(/s3:\/\/[a-z0-9][\.\-a-z0-9]{1,61}[a-z0-9](\/.*)?/),
  v.maxCodePoints(1024),
)

export type S3Uri = v.InferOutput<typeof S3UriSchema>

export const ParallelDataFormatSchema = v.picklist(['TSV', 'CSV', 'TMX'])

export type ParallelDataFormat = v.InferOutput<typeof ParallelDataFormatSchema>

export const ParallelDataConfigSchema = v.pipe(
  v.object({
    S3Uri: v.intersect([
      S3UriSchema,
      v.pipe(
        v.any(),
        v.description(
          'The URI of the Amazon S3 folder that contains the parallel data input file. The folder must be in the same Region as the API endpoint you are calling.',
        ),
      ),
    ]),
    Format: v.intersect([
      ParallelDataFormatSchema,
      v.pipe(v.any(), v.description('The format of the parallel data input file.')),
    ]),
  }),
  v.description('Specifies the format and S3 location of the parallel data input file.'),
)

export type ParallelDataConfig = v.InferOutput<typeof ParallelDataConfigSchema>

export const EncryptionKeyTypeSchema = v.literal('KMS')

export type EncryptionKeyType = v.InferOutput<typeof EncryptionKeyTypeSchema>

export const EncryptionKeyIDSchema = v.pipe(
  v.string(),
  v.regex(
    /(arn:aws((-us-gov)|(-iso)|(-iso-b)|(-cn))?:kms:)?([a-z]{2}-[a-z]+(-[a-z]+)?-\d:)?(\d{12}:)?(((key\/)?[a-zA-Z0-9-_]+)|(alias\/[a-zA-Z0-9:\/_-]+))/,
  ),
  v.minCodePoints(1),
  v.maxCodePoints(400),
)

export type EncryptionKeyID = v.InferOutput<typeof EncryptionKeyIDSchema>

export const EncryptionKeySchema = v.pipe(
  v.object({
    Type: v.intersect([
      EncryptionKeyTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The type of encryption key used by Amazon Translate to encrypt this object.',
        ),
      ),
    ]),
    Id: v.intersect([
      EncryptionKeyIDSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the encryption key being used to encrypt this object.',
        ),
      ),
    ]),
  }),
  v.description('The encryption key used to encrypt this object.'),
)

export type EncryptionKey = v.InferOutput<typeof EncryptionKeySchema>

export const ClientTokenStringSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9-]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type ClientTokenString = v.InferOutput<typeof ClientTokenStringSchema>

export const TagKeySchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const TagValueSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256))

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagSchema = v.pipe(
  v.object({
    Key: v.intersect([
      TagKeySchema,
      v.pipe(
        v.any(),
        v.description(
          'The initial part of a key-value pair that forms a tag associated with a given resource. ',
        ),
      ),
    ]),
    Value: v.intersect([
      TagValueSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The second part of a key-value pair that forms a tag associated with a given resource.',
        ),
      ),
    ]),
  }),
  v.description(
    'A key-value pair that adds as a metadata to a resource used by Amazon Translate. ',
  ),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const TagListSchema = v.pipe(v.array(TagSchema), v.minLength(0), v.maxLength(200))

export type TagList = v.InferOutput<typeof TagListSchema>

export const CreateParallelDataRequestSchema = v.object({
  Name: v.intersect([
    ResourceNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'A custom name for the parallel data resource in Amazon Translate. You must assign a name that is unique in the account and region.',
      ),
    ),
  ]),
  Description: v.optional(
    v.intersect([
      DescriptionSchema,
      v.pipe(
        v.any(),
        v.description('A custom description for the parallel data resource in Amazon Translate.'),
      ),
    ]),
  ),
  ParallelDataConfig: v.intersect([
    ParallelDataConfigSchema,
    v.pipe(
      v.any(),
      v.description('Specifies the format and S3 location of the parallel data input file.'),
    ),
  ]),
  EncryptionKey: v.optional(EncryptionKeySchema),
  ClientToken: v.intersect([
    ClientTokenStringSchema,
    v.pipe(
      v.any(),
      v.description(
        'A unique identifier for the request. This token is automatically generated when you use Amazon Translate through an AWS SDK.',
      ),
    ),
  ]),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Tags to be associated with this resource. A tag is a key-value pair that adds metadata to a resource. Each tag key for the resource must be unique. For more information, see <a href="https://docs.aws.amazon.com/translate/latest/dg/tagging.html"> Tagging your resources</a>.',
        ),
      ),
    ]),
  ),
})

export type CreateParallelDataRequest = v.InferOutput<typeof CreateParallelDataRequestSchema>

export const InvalidParameterValueExceptionSchema = v.any()

export type InvalidParameterValueException = v.InferOutput<
  typeof InvalidParameterValueExceptionSchema
>

export const InvalidRequestExceptionSchema = v.any()

export type InvalidRequestException = v.InferOutput<typeof InvalidRequestExceptionSchema>

export const LimitExceededExceptionSchema = v.any()

export type LimitExceededException = v.InferOutput<typeof LimitExceededExceptionSchema>

export const TooManyRequestsExceptionSchema = v.any()

export type TooManyRequestsException = v.InferOutput<typeof TooManyRequestsExceptionSchema>

export const TooManyTagsExceptionSchema = v.any()

export type TooManyTagsException = v.InferOutput<typeof TooManyTagsExceptionSchema>

export const ConflictExceptionSchema = v.any()

export type ConflictException = v.InferOutput<typeof ConflictExceptionSchema>

export const ConcurrentModificationExceptionSchema = v.any()

export type ConcurrentModificationException = v.InferOutput<
  typeof ConcurrentModificationExceptionSchema
>

export const InternalServerExceptionSchema = v.any()

export type InternalServerException = v.InferOutput<typeof InternalServerExceptionSchema>

export const DeleteParallelDataResponseSchema = v.partial(
  v.object({
    Name: v.intersect([
      ResourceNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the parallel data resource that is being deleted.'),
      ),
    ]),
    Status: v.intersect([
      ParallelDataStatusSchema,
      v.pipe(v.any(), v.description('The status of the parallel data deletion.')),
    ]),
  }),
)

export type DeleteParallelDataResponse = v.InferOutput<typeof DeleteParallelDataResponseSchema>

export const DeleteParallelDataRequestSchema = v.object({
  Name: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('The name of the parallel data resource that is being deleted.')),
  ]),
})

export type DeleteParallelDataRequest = v.InferOutput<typeof DeleteParallelDataRequestSchema>

export const ResourceNotFoundExceptionSchema = v.any()

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const DeleteTerminologyRequestSchema = v.object({
  Name: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('The name of the custom terminology being deleted. ')),
  ]),
})

export type DeleteTerminologyRequest = v.InferOutput<typeof DeleteTerminologyRequestSchema>

export const JobIdSchema = v.pipe(
  v.string(),
  v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-%@]*)$/u),
  v.minCodePoints(1),
  v.maxCodePoints(32),
)

export type JobId = v.InferOutput<typeof JobIdSchema>

export const JobNameSchema = v.pipe(
  v.string(),
  v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-%@]*)$/u),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type JobName = v.InferOutput<typeof JobNameSchema>

export const JobStatusSchema = v.picklist([
  'SUBMITTED',
  'IN_PROGRESS',
  'COMPLETED',
  'COMPLETED_WITH_ERROR',
  'FAILED',
  'STOP_REQUESTED',
  'STOPPED',
])

export type JobStatus = v.InferOutput<typeof JobStatusSchema>

export const IntegerSchema = v.pipe(v.number(), v.integer())

export type Integer = v.InferOutput<typeof IntegerSchema>

export const JobDetailsSchema = v.pipe(
  v.partial(
    v.object({
      TranslatedDocumentsCount: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description('The number of documents successfully processed during a translation job.'),
        ),
      ]),
      DocumentsWithErrorsCount: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of documents that could not be processed during a translation job.',
          ),
        ),
      ]),
      InputDocumentsCount: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description('The number of documents used as input in a translation job.'),
        ),
      ]),
    }),
  ),
  v.description(
    'The number of documents successfully and unsuccessfully processed during a translation job.',
  ),
)

export type JobDetails = v.InferOutput<typeof JobDetailsSchema>

export const LanguageCodeStringSchema = v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(5))

export type LanguageCodeString = v.InferOutput<typeof LanguageCodeStringSchema>

export const TargetLanguageCodeStringListSchema = v.pipe(
  v.array(LanguageCodeStringSchema),
  v.minLength(1),
)

export type TargetLanguageCodeStringList = v.InferOutput<typeof TargetLanguageCodeStringListSchema>

export const ResourceNameListSchema = v.array(ResourceNameSchema)

export type ResourceNameList = v.InferOutput<typeof ResourceNameListSchema>

export const UnboundedLengthStringSchema = v.string()

export type UnboundedLengthString = v.InferOutput<typeof UnboundedLengthStringSchema>

export const TimestampSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const ContentTypeSchema = v.pipe(
  v.string(),
  v.regex(/^[-\w.]+\/[-\w.+]+$/),
  v.maxCodePoints(256),
)

export type ContentType = v.InferOutput<typeof ContentTypeSchema>

export const InputDataConfigSchema = v.pipe(
  v.object({
    S3Uri: v.intersect([
      S3UriSchema,
      v.pipe(
        v.any(),
        v.description(
          'The URI of the AWS S3 folder that contains the input files. Amazon Translate translates all the files in the folder and all its sub-folders. The folder must be in the same Region as the API endpoint you are calling.',
        ),
      ),
    ]),
    ContentType: v.intersect([
      ContentTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Describes the format of the data that you submit to Amazon Translate as input. You can specify one of the following multipurpose internet mail extension (MIME) types:</p> <ul> <li> <p> <code>text/html</code>: The input data consists of one or more HTML files. Amazon Translate translates only the text that resides in the <code>html</code> element in each file.</p> </li> <li> <p> <code>text/plain</code>: The input data consists of one or more unformatted text files. Amazon Translate translates every character in this type of input.</p> </li> <li> <p> <code>application/vnd.openxmlformats-officedocument.wordprocessingml.document</code>: The input data consists of one or more Word documents (.docx).</p> </li> <li> <p> <code>application/vnd.openxmlformats-officedocument.presentationml.presentation</code>: The input data consists of one or more PowerPoint Presentation files (.pptx).</p> </li> <li> <p> <code>application/vnd.openxmlformats-officedocument.spreadsheetml.sheet</code>: The input data consists of one or more Excel Workbook files (.xlsx).</p> </li> <li> <p> <code>application/x-xliff+xml</code>: The input data consists of one or more XML Localization Interchange File Format (XLIFF) files (.xlf). Amazon Translate supports only XLIFF version 1.2.</p> </li> </ul> <important> <p>If you structure your input data as HTML, ensure that you set this parameter to <code>text/html</code>. By doing so, you cut costs by limiting the translation to the contents of the <code>html</code> element in each file. Otherwise, if you set this parameter to <code>text/plain</code>, your costs will cover the translation of every character.</p> </important>',
        ),
      ),
    ]),
  }),
  v.description('The input configuration properties for requesting a batch translation job.'),
)

export type InputDataConfig = v.InferOutput<typeof InputDataConfigSchema>

export const OutputDataConfigSchema = v.pipe(
  v.object({
    S3Uri: v.intersect([
      S3UriSchema,
      v.pipe(
        v.any(),
        v.description(
          "The URI of the S3 folder that contains a translation job's output file. The folder must be in the same Region as the API endpoint that you are calling.",
        ),
      ),
    ]),
    EncryptionKey: v.optional(EncryptionKeySchema),
  }),
  v.description('The output configuration properties for a batch translation job.'),
)

export type OutputDataConfig = v.InferOutput<typeof OutputDataConfigSchema>

export const IamRoleArnSchema = v.pipe(
  v.string(),
  v.regex(/arn:aws(-[^:]+)?:iam::[0-9]{12}:role\/.+/),
  v.minCodePoints(20),
  v.maxCodePoints(2048),
)

export type IamRoleArn = v.InferOutput<typeof IamRoleArnSchema>

export const FormalitySchema = v.picklist(['FORMAL', 'INFORMAL'])

export type Formality = v.InferOutput<typeof FormalitySchema>

export const ProfanitySchema = v.literal('MASK')

export type Profanity = v.InferOutput<typeof ProfanitySchema>

export const TranslationSettingsSchema = v.pipe(
  v.partial(
    v.object({
      Formality: v.intersect([
        FormalitySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>You can optionally specify the desired level of formality for translations to supported target languages. The formality setting controls the level of formal language usage (also known as <a href="https://en.wikipedia.org/wiki/Register_(sociolinguistics)">register</a>) in the translation output. You can set the value to informal or formal. If you don\'t specify a value for formality, or if the target language doesn\'t support formality, the translation will ignore the formality setting.</p> <p> If you specify multiple target languages for the job, translate ignores the formality setting for any unsupported target language.</p> <p>For a list of target languages that support formality, see <a href="https://docs.aws.amazon.com/translate/latest/dg/customizing-translations-formality.html#customizing-translations-formality-languages">Supported languages</a> in the Amazon Translate Developer Guide.</p>',
          ),
        ),
      ]),
      Profanity: v.intersect([
        ProfanitySchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Enable the profanity setting if you want Amazon Translate to mask profane words and phrases in your translation output.</p> <p>To mask profane words and phrases, Amazon Translate replaces them with the grawlix string “?$#@$“. This 5-character sequence is used for each profane word or phrase, regardless of the length or number of words.</p> <p>Amazon Translate doesn't detect profanity in all of its supported languages. For languages that don't support profanity detection, see <a href=\"https://docs.aws.amazon.com/translate/latest/dg/customizing-translations-profanity.html#customizing-translations-profanity-languages\">Unsupported languages</a> in the Amazon Translate Developer Guide.</p> <p>If you specify multiple target languages for the job, all the target languages must support profanity masking. If any of the target languages don't support profanity masking, the translation job won't mask profanity for any target language.</p>",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Settings to configure your translation output, including the option to set the formality level of the output text and the option to mask profane words and phrases.',
  ),
)

export type TranslationSettings = v.InferOutput<typeof TranslationSettingsSchema>

export const TextTranslationJobPropertiesSchema = v.pipe(
  v.partial(
    v.object({
      JobId: v.intersect([
        JobIdSchema,
        v.pipe(v.any(), v.description('The ID of the translation job.')),
      ]),
      JobName: v.intersect([
        JobNameSchema,
        v.pipe(v.any(), v.description('The user-defined name of the translation job.')),
      ]),
      JobStatus: v.intersect([
        JobStatusSchema,
        v.pipe(v.any(), v.description('The status of the translation job.')),
      ]),
      JobDetails: v.intersect([
        JobDetailsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of documents successfully and unsuccessfully processed during the translation job.',
          ),
        ),
      ]),
      SourceLanguageCode: v.intersect([
        LanguageCodeStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The language code of the language of the source text. The language must be a language supported by Amazon Translate.',
          ),
        ),
      ]),
      TargetLanguageCodes: v.intersect([
        TargetLanguageCodeStringListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The language code of the language of the target text. The language must be a language supported by Amazon Translate.',
          ),
        ),
      ]),
      TerminologyNames: v.intersect([
        ResourceNameListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list containing the names of the terminologies applied to a translation job. Only one terminology can be applied per <a>StartTextTranslationJob</a> request at this time.',
          ),
        ),
      ]),
      ParallelDataNames: v.intersect([
        ResourceNameListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list containing the names of the parallel data resources applied to the translation job.',
          ),
        ),
      ]),
      Message: v.intersect([
        UnboundedLengthStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'An explanation of any errors that may have occurred during the translation job.',
          ),
        ),
      ]),
      SubmittedTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time at which the translation job was submitted.')),
      ]),
      EndTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time at which the translation job ended.')),
      ]),
      InputDataConfig: v.intersect([
        InputDataConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'The input configuration properties that were specified when the job was requested.',
          ),
        ),
      ]),
      OutputDataConfig: v.intersect([
        OutputDataConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'The output configuration properties that were specified when the job was requested.',
          ),
        ),
      ]),
      DataAccessRoleArn: v.intersect([
        IamRoleArnSchema,
        v.pipe(
          v.any(),
          v.description(
            "The Amazon Resource Name (ARN) of an AWS Identity Access and Management (IAM) role that granted Amazon Translate read access to the job's input data.",
          ),
        ),
      ]),
      Settings: v.intersect([
        TranslationSettingsSchema,
        v.pipe(v.any(), v.description('Settings that modify the translation output.')),
      ]),
    }),
  ),
  v.description('Provides information about a translation job.'),
)

export type TextTranslationJobProperties = v.InferOutput<typeof TextTranslationJobPropertiesSchema>

export const DescribeTextTranslationJobResponseSchema = v.partial(
  v.object({
    TextTranslationJobProperties: v.intersect([
      TextTranslationJobPropertiesSchema,
      v.pipe(
        v.any(),
        v.description(
          'An object that contains the properties associated with an asynchronous batch translation job.',
        ),
      ),
    ]),
  }),
)

export type DescribeTextTranslationJobResponse = v.InferOutput<
  typeof DescribeTextTranslationJobResponseSchema
>

export const DescribeTextTranslationJobRequestSchema = v.object({
  JobId: v.intersect([
    JobIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The identifier that Amazon Translate generated for the job. The <a>StartTextTranslationJob</a> operation returns this identifier in its response.',
      ),
    ),
  ]),
})

export type DescribeTextTranslationJobRequest = v.InferOutput<
  typeof DescribeTextTranslationJobRequestSchema
>

export const ParallelDataArnSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(512))

export type ParallelDataArn = v.InferOutput<typeof ParallelDataArnSchema>

export const LanguageCodeStringListSchema = v.array(LanguageCodeStringSchema)

export type LanguageCodeStringList = v.InferOutput<typeof LanguageCodeStringListSchema>

export const LongSchema = v.pipe(v.number(), v.integer())

export type Long = v.InferOutput<typeof LongSchema>

export const ParallelDataPropertiesSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        ResourceNameSchema,
        v.pipe(v.any(), v.description('The custom name assigned to the parallel data resource.')),
      ]),
      Arn: v.intersect([
        ParallelDataArnSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the parallel data resource.'),
        ),
      ]),
      Description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('The description assigned to the parallel data resource.')),
      ]),
      Status: v.intersect([
        ParallelDataStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The status of the parallel data resource. When the parallel data is ready for you to use, the status is <code>ACTIVE</code>.',
          ),
        ),
      ]),
      SourceLanguageCode: v.intersect([
        LanguageCodeStringSchema,
        v.pipe(
          v.any(),
          v.description('The source language of the translations in the parallel data file.'),
        ),
      ]),
      TargetLanguageCodes: v.intersect([
        LanguageCodeStringListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The language codes for the target languages available in the parallel data file. All possible target languages are returned as an array.',
          ),
        ),
      ]),
      ParallelDataConfig: v.intersect([
        ParallelDataConfigSchema,
        v.pipe(
          v.any(),
          v.description('Specifies the format and S3 location of the parallel data input file.'),
        ),
      ]),
      Message: v.intersect([
        UnboundedLengthStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Additional information from Amazon Translate about the parallel data resource. ',
          ),
        ),
      ]),
      ImportedDataSize: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of UTF-8 characters that Amazon Translate imported from the parallel data input file. This number includes only the characters in your translation examples. It does not include characters that are used to format your file. For example, if you provided a Translation Memory Exchange (.tmx) file, this number does not include the tags.',
          ),
        ),
      ]),
      ImportedRecordCount: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of records successfully imported from the parallel data input file.',
          ),
        ),
      ]),
      FailedRecordCount: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of records unsuccessfully imported from the parallel data input file.',
          ),
        ),
      ]),
      SkippedRecordCount: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of items in the input file that Amazon Translate skipped when you created or updated the parallel data resource. For example, Amazon Translate skips empty records, empty target texts, and empty lines.',
          ),
        ),
      ]),
      EncryptionKey: EncryptionKeySchema,
      CreatedAt: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time at which the parallel data resource was created.')),
      ]),
      LastUpdatedAt: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The time at which the parallel data resource was last updated.'),
        ),
      ]),
      LatestUpdateAttemptStatus: v.intersect([
        ParallelDataStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The status of the most recent update attempt for the parallel data resource.',
          ),
        ),
      ]),
      LatestUpdateAttemptAt: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time that the most recent update was attempted.')),
      ]),
    }),
  ),
  v.description('The properties of a parallel data resource.'),
)

export type ParallelDataProperties = v.InferOutput<typeof ParallelDataPropertiesSchema>

export const StringSchema = v.pipe(
  v.string(),
  v.regex(/[\P{M}\p{M}]{0,10000}/u),
  v.maxCodePoints(10000),
)

export type String = v.InferOutput<typeof StringSchema>

export const ParallelDataDataLocationSchema = v.pipe(
  v.object({
    RepositoryType: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('Describes the repository that contains the parallel data input file.'),
      ),
    ]),
    Location: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The Amazon S3 location of the parallel data input file. The location is returned as a presigned URL to that has a 30-minute expiration.</p> <important> <p>Amazon Translate doesn't scan all input files for the risk of CSV injection attacks. </p> <p>CSV injection occurs when a .csv or .tsv file is altered so that a record contains malicious code. The record begins with a special character, such as =, +, -, or @. When the file is opened in a spreadsheet program, the program might interpret the record as a formula and run the code within it.</p> <p>Before you download an input file from Amazon S3, ensure that you recognize the file and trust its creator.</p> </important>",
        ),
      ),
    ]),
  }),
  v.description(
    'The location of the most recent parallel data input file that was successfully imported into Amazon Translate.',
  ),
)

export type ParallelDataDataLocation = v.InferOutput<typeof ParallelDataDataLocationSchema>

export const GetParallelDataResponseSchema = v.partial(
  v.object({
    ParallelDataProperties: v.intersect([
      ParallelDataPropertiesSchema,
      v.pipe(
        v.any(),
        v.description('The properties of the parallel data resource that is being retrieved.'),
      ),
    ]),
    DataLocation: v.intersect([
      ParallelDataDataLocationSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The Amazon S3 location of the most recent parallel data input file that was successfully imported into Amazon Translate. The location is returned as a presigned URL that has a 30-minute expiration.</p> <important> <p>Amazon Translate doesn't scan all input files for the risk of CSV injection attacks. </p> <p>CSV injection occurs when a .csv or .tsv file is altered so that a record contains malicious code. The record begins with a special character, such as =, +, -, or @. When the file is opened in a spreadsheet program, the program might interpret the record as a formula and run the code within it.</p> <p>Before you download an input file from Amazon S3, ensure that you recognize the file and trust its creator.</p> </important>",
        ),
      ),
    ]),
    AuxiliaryDataLocation: v.intersect([
      ParallelDataDataLocationSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon S3 location of a file that provides any errors or warnings that were produced by your input file. This file was created when Amazon Translate attempted to create a parallel data resource. The location is returned as a presigned URL to that has a 30-minute expiration.',
        ),
      ),
    ]),
    LatestUpdateAttemptAuxiliaryDataLocation: v.intersect([
      ParallelDataDataLocationSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon S3 location of a file that provides any errors or warnings that were produced by your input file. This file was created when Amazon Translate attempted to update a parallel data resource. The location is returned as a presigned URL to that has a 30-minute expiration.',
        ),
      ),
    ]),
  }),
)

export type GetParallelDataResponse = v.InferOutput<typeof GetParallelDataResponseSchema>

export const GetParallelDataRequestSchema = v.object({
  Name: v.intersect([
    ResourceNameSchema,
    v.pipe(
      v.any(),
      v.description('The name of the parallel data resource that is being retrieved.'),
    ),
  ]),
})

export type GetParallelDataRequest = v.InferOutput<typeof GetParallelDataRequestSchema>

export const TerminologyArnSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(512))

export type TerminologyArn = v.InferOutput<typeof TerminologyArnSchema>

export const DirectionalitySchema = v.picklist(['UNI', 'MULTI'])

export type Directionality = v.InferOutput<typeof DirectionalitySchema>

export const TerminologyDataFormatSchema = v.picklist(['CSV', 'TMX', 'TSV'])

export type TerminologyDataFormat = v.InferOutput<typeof TerminologyDataFormatSchema>

export const TerminologyPropertiesSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        ResourceNameSchema,
        v.pipe(v.any(), v.description('The name of the custom terminology.')),
      ]),
      Description: v.intersect([
        DescriptionSchema,
        v.pipe(v.any(), v.description('The description of the custom terminology properties.')),
      ]),
      Arn: v.intersect([
        TerminologyArnSchema,
        v.pipe(
          v.any(),
          v.description(' The Amazon Resource Name (ARN) of the custom terminology. '),
        ),
      ]),
      SourceLanguageCode: v.intersect([
        LanguageCodeStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The language code for the source text of the translation request for which the custom terminology is being used.',
          ),
        ),
      ]),
      TargetLanguageCodes: v.intersect([
        LanguageCodeStringListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The language codes for the target languages available with the custom terminology resource. All possible target languages are returned in array.',
          ),
        ),
      ]),
      EncryptionKey: v.intersect([
        EncryptionKeySchema,
        v.pipe(v.any(), v.description('The encryption key for the custom terminology.')),
      ]),
      SizeBytes: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description('The size of the file used when importing a custom terminology.'),
        ),
      ]),
      TermCount: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The number of terms included in the custom terminology.')),
      ]),
      CreatedAt: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time at which the custom terminology was created, based on the timestamp.',
          ),
        ),
      ]),
      LastUpdatedAt: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time at which the custom terminology was last update, based on the timestamp.',
          ),
        ),
      ]),
      Directionality: v.intersect([
        DirectionalitySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The directionality of your terminology resource indicates whether it has one source language (uni-directional) or multiple (multi-directional). </p> <dl> <dt>UNI</dt> <dd> <p>The terminology resource has one source language (the first column in a CSV file), and all of its other languages are target languages.</p> </dd> <dt>MULTI</dt> <dd> <p>Any language in the terminology resource can be the source language.</p> </dd> </dl>',
          ),
        ),
      ]),
      Message: v.intersect([
        UnboundedLengthStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Additional information from Amazon Translate about the terminology resource.',
          ),
        ),
      ]),
      SkippedTermCount: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of terms in the input file that Amazon Translate skipped when you created or updated the terminology resource.',
          ),
        ),
      ]),
      Format: v.intersect([
        TerminologyDataFormatSchema,
        v.pipe(v.any(), v.description('The format of the custom terminology input file.')),
      ]),
    }),
  ),
  v.description('The properties of the custom terminology.'),
)

export type TerminologyProperties = v.InferOutput<typeof TerminologyPropertiesSchema>

export const TerminologyDataLocationSchema = v.pipe(
  v.object({
    RepositoryType: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The repository type for the custom terminology data.')),
    ]),
    Location: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The Amazon S3 location of the most recent custom terminology input file that was successfully imported into Amazon Translate. The location is returned as a presigned URL that has a 30-minute expiration .</p> <important> <p>Amazon Translate doesn't scan all input files for the risk of CSV injection attacks. </p> <p>CSV injection occurs when a .csv or .tsv file is altered so that a record contains malicious code. The record begins with a special character, such as =, +, -, or @. When the file is opened in a spreadsheet program, the program might interpret the record as a formula and run the code within it.</p> <p>Before you download an input file from Amazon S3, ensure that you recognize the file and trust its creator.</p> </important>",
        ),
      ),
    ]),
  }),
  v.description('The location of the custom terminology data.'),
)

export type TerminologyDataLocation = v.InferOutput<typeof TerminologyDataLocationSchema>

export const GetTerminologyResponseSchema = v.partial(
  v.object({
    TerminologyProperties: v.intersect([
      TerminologyPropertiesSchema,
      v.pipe(v.any(), v.description('The properties of the custom terminology being retrieved.')),
    ]),
    TerminologyDataLocation: v.intersect([
      TerminologyDataLocationSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The Amazon S3 location of the most recent custom terminology input file that was successfully imported into Amazon Translate. The location is returned as a presigned URL that has a 30-minute expiration.</p> <important> <p>Amazon Translate doesn't scan all input files for the risk of CSV injection attacks. </p> <p>CSV injection occurs when a .csv or .tsv file is altered so that a record contains malicious code. The record begins with a special character, such as =, +, -, or @. When the file is opened in a spreadsheet program, the program might interpret the record as a formula and run the code within it.</p> <p>Before you download an input file from Amazon S3, ensure that you recognize the file and trust its creator.</p> </important>",
        ),
      ),
    ]),
    AuxiliaryDataLocation: v.intersect([
      TerminologyDataLocationSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon S3 location of a file that provides any errors or warnings that were produced by your input file. This file was created when Amazon Translate attempted to create a terminology resource. The location is returned as a presigned URL to that has a 30-minute expiration.',
        ),
      ),
    ]),
  }),
)

export type GetTerminologyResponse = v.InferOutput<typeof GetTerminologyResponseSchema>

export const GetTerminologyRequestSchema = v.object({
  Name: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('The name of the custom terminology being retrieved.')),
  ]),
  TerminologyDataFormat: v.optional(
    v.intersect([
      TerminologyDataFormatSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The data format of the custom terminology being retrieved.</p> <p>If you don't specify this parameter, Amazon Translate returns a file with the same format as the file that was imported to create the terminology. </p> <p>If you specify this parameter when you retrieve a multi-directional terminology resource, you must specify the same format as the input file that was imported to create it. Otherwise, Amazon Translate throws an error.</p>",
        ),
      ),
    ]),
  ),
})

export type GetTerminologyRequest = v.InferOutput<typeof GetTerminologyRequestSchema>

export const ImportTerminologyResponseSchema = v.partial(
  v.object({
    TerminologyProperties: v.intersect([
      TerminologyPropertiesSchema,
      v.pipe(v.any(), v.description('The properties of the custom terminology being imported.')),
    ]),
    AuxiliaryDataLocation: v.intersect([
      TerminologyDataLocationSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon S3 location of a file that provides any errors or warnings that were produced by your input file. This file was created when Amazon Translate attempted to create a terminology resource. The location is returned as a presigned URL to that has a 30 minute expiration.',
        ),
      ),
    ]),
  }),
)

export type ImportTerminologyResponse = v.InferOutput<typeof ImportTerminologyResponseSchema>

export const MergeStrategySchema = v.literal('OVERWRITE')

export type MergeStrategy = v.InferOutput<typeof MergeStrategySchema>

export const TerminologyFileSchema = v.pipe(v.string(), v.maxCodePoints(10485760))

export type TerminologyFile = v.InferOutput<typeof TerminologyFileSchema>

export const TerminologyDataSchema = v.pipe(
  v.object({
    File: v.intersect([
      TerminologyFileSchema,
      v.pipe(
        v.any(),
        v.description(
          'The file containing the custom terminology data. Your version of the AWS SDK performs a Base64-encoding on this field before sending a request to the AWS service. Users of the SDK should not perform Base64-encoding themselves.',
        ),
      ),
    ]),
    Format: v.intersect([
      TerminologyDataFormatSchema,
      v.pipe(v.any(), v.description('The data format of the custom terminology.')),
    ]),
    Directionality: v.optional(
      v.intersect([
        DirectionalitySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The directionality of your terminology resource indicates whether it has one source language (uni-directional) or multiple (multi-directional).</p> <dl> <dt>UNI</dt> <dd> <p>The terminology resource has one source language (for example, the first column in a CSV file), and all of its other languages are target languages. </p> </dd> <dt>MULTI</dt> <dd> <p>Any language in the terminology resource can be the source language or a target language. A single multi-directional terminology resource can be used for jobs that translate different language pairs. For example, if the terminology contains English and Spanish terms, it can be used for jobs that translate English to Spanish and Spanish to English.</p> </dd> </dl> <p>When you create a custom terminology resource without specifying the directionality, it behaves as uni-directional terminology, although this parameter will have a null value.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'The data associated with the custom terminology. For information about the custom terminology file, see <a href="https://docs.aws.amazon.com/translate/latest/dg/creating-custom-terminology.html"> Creating a Custom Terminology</a>.',
  ),
)

export type TerminologyData = v.InferOutput<typeof TerminologyDataSchema>

export const ImportTerminologyRequestSchema = v.object({
  Name: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('The name of the custom terminology being imported.')),
  ]),
  MergeStrategy: v.intersect([
    MergeStrategySchema,
    v.pipe(
      v.any(),
      v.description(
        'The merge strategy of the custom terminology being imported. Currently, only the OVERWRITE merge strategy is supported. In this case, the imported terminology will overwrite an existing terminology of the same name.',
      ),
    ),
  ]),
  Description: v.optional(
    v.intersect([
      DescriptionSchema,
      v.pipe(v.any(), v.description('The description of the custom terminology being imported.')),
    ]),
  ),
  TerminologyData: v.intersect([
    TerminologyDataSchema,
    v.pipe(
      v.any(),
      v.description('The terminology data for the custom terminology being imported.'),
    ),
  ]),
  EncryptionKey: v.optional(
    v.intersect([
      EncryptionKeySchema,
      v.pipe(
        v.any(),
        v.description('The encryption key for the custom terminology being imported.'),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Tags to be associated with this resource. A tag is a key-value pair that adds metadata to a resource. Each tag key for the resource must be unique. For more information, see <a href="https://docs.aws.amazon.com/translate/latest/dg/tagging.html"> Tagging your resources</a>.',
        ),
      ),
    ]),
  ),
})

export type ImportTerminologyRequest = v.InferOutput<typeof ImportTerminologyRequestSchema>

export const LocalizedNameStringSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type LocalizedNameString = v.InferOutput<typeof LocalizedNameStringSchema>

export const LanguageSchema = v.pipe(
  v.object({
    LanguageName: v.intersect([
      LocalizedNameStringSchema,
      v.pipe(v.any(), v.description('Language name of the supported language.')),
    ]),
    LanguageCode: v.intersect([
      LanguageCodeStringSchema,
      v.pipe(v.any(), v.description('Language code for the supported language.')),
    ]),
  }),
  v.description('A supported language.'),
)

export type Language = v.InferOutput<typeof LanguageSchema>

export const LanguagesListSchema = v.array(LanguageSchema)

export type LanguagesList = v.InferOutput<typeof LanguagesListSchema>

export const DisplayLanguageCodeSchema = v.picklist([
  'de',
  'en',
  'es',
  'fr',
  'it',
  'ja',
  'ko',
  'pt',
  'zh',
  'zh-TW',
])

export type DisplayLanguageCode = v.InferOutput<typeof DisplayLanguageCodeSchema>

export const NextTokenSchema = v.pipe(
  v.string(),
  v.regex(/\p{ASCII}{0,8192}/u),
  v.maxCodePoints(8192),
)

export type NextToken = v.InferOutput<typeof NextTokenSchema>

export const ListLanguagesResponseSchema = v.partial(
  v.object({
    Languages: v.intersect([
      LanguagesListSchema,
      v.pipe(v.any(), v.description('The list of supported languages.')),
    ]),
    DisplayLanguageCode: v.intersect([
      DisplayLanguageCodeSchema,
      v.pipe(v.any(), v.description('The language code passed in with the request.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          ' If the response does not include all remaining results, use the NextToken in the next request to fetch the next group of supported languages.',
        ),
      ),
    ]),
  }),
)

export type ListLanguagesResponse = v.InferOutput<typeof ListLanguagesResponseSchema>

export const MaxResultsIntegerSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(500),
)

export type MaxResultsInteger = v.InferOutput<typeof MaxResultsIntegerSchema>

export const ListLanguagesRequestSchema = v.partial(
  v.object({
    DisplayLanguageCode: v.intersect([
      DisplayLanguageCodeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The language code for the language to use to display the language names in the response. The language code is <code>en</code> by default. ',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'Include the NextToken value to fetch the next group of supported languages. ',
        ),
      ),
    ]),
    MaxResults: v.intersect([
      MaxResultsIntegerSchema,
      v.pipe(v.any(), v.description('The maximum number of results to return in each response.')),
    ]),
  }),
)

export type ListLanguagesRequest = v.InferOutput<typeof ListLanguagesRequestSchema>

export const UnsupportedDisplayLanguageCodeExceptionSchema = v.any()

export type UnsupportedDisplayLanguageCodeException = v.InferOutput<
  typeof UnsupportedDisplayLanguageCodeExceptionSchema
>

export const ParallelDataPropertiesListSchema = v.array(ParallelDataPropertiesSchema)

export type ParallelDataPropertiesList = v.InferOutput<typeof ParallelDataPropertiesListSchema>

export const ListParallelDataResponseSchema = v.partial(
  v.object({
    ParallelDataPropertiesList: v.intersect([
      ParallelDataPropertiesListSchema,
      v.pipe(
        v.any(),
        v.description('The properties of the parallel data resources returned by this request.'),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null if there are no additional pages.',
        ),
      ),
    ]),
  }),
)

export type ListParallelDataResponse = v.InferOutput<typeof ListParallelDataResponseSchema>

export const ListParallelDataRequestSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A string that specifies the next page of results to return in a paginated response.',
        ),
      ),
    ]),
    MaxResults: v.intersect([
      MaxResultsIntegerSchema,
      v.pipe(
        v.any(),
        v.description('The maximum number of parallel data resources returned for each request.'),
      ),
    ]),
  }),
)

export type ListParallelDataRequest = v.InferOutput<typeof ListParallelDataRequestSchema>

export const ListTagsForResourceResponseSchema = v.partial(
  v.object({
    Tags: v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Tags associated with the Amazon Translate resource being queried. A tag is a key-value pair that adds as a metadata to a resource used by Amazon Translate. For example, a tag with "Sales" as the key might be added to a resource to indicate its use by the sales department. ',
        ),
      ),
    ]),
  }),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const ResourceArnSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(512))

export type ResourceArn = v.InferOutput<typeof ResourceArnSchema>

export const ListTagsForResourceRequestSchema = v.object({
  ResourceArn: v.intersect([
    ResourceArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the given Amazon Translate resource you are querying. ',
      ),
    ),
  ]),
})

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const TerminologyPropertiesListSchema = v.array(TerminologyPropertiesSchema)

export type TerminologyPropertiesList = v.InferOutput<typeof TerminologyPropertiesListSchema>

export const ListTerminologiesResponseSchema = v.partial(
  v.object({
    TerminologyPropertiesList: v.intersect([
      TerminologyPropertiesListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The properties list of the custom terminologies returned on the list request.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          ' If the response to the ListTerminologies was truncated, the NextToken fetches the next group of custom terminologies.',
        ),
      ),
    ]),
  }),
)

export type ListTerminologiesResponse = v.InferOutput<typeof ListTerminologiesResponseSchema>

export const ListTerminologiesRequestSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'If the result of the request to ListTerminologies was truncated, include the NextToken to fetch the next group of custom terminologies. ',
        ),
      ),
    ]),
    MaxResults: v.intersect([
      MaxResultsIntegerSchema,
      v.pipe(
        v.any(),
        v.description('The maximum number of custom terminologies returned per list request.'),
      ),
    ]),
  }),
)

export type ListTerminologiesRequest = v.InferOutput<typeof ListTerminologiesRequestSchema>

export const TextTranslationJobPropertiesListSchema = v.array(TextTranslationJobPropertiesSchema)

export type TextTranslationJobPropertiesList = v.InferOutput<
  typeof TextTranslationJobPropertiesListSchema
>

export const ListTextTranslationJobsResponseSchema = v.partial(
  v.object({
    TextTranslationJobPropertiesList: v.intersect([
      TextTranslationJobPropertiesListSchema,
      v.pipe(
        v.any(),
        v.description('A list containing the properties of each job that is returned.'),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token to use to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
        ),
      ),
    ]),
  }),
)

export type ListTextTranslationJobsResponse = v.InferOutput<
  typeof ListTextTranslationJobsResponseSchema
>

export const TextTranslationJobFilterSchema = v.pipe(
  v.partial(
    v.object({
      JobName: v.intersect([
        JobNameSchema,
        v.pipe(v.any(), v.description('Filters the list of jobs by name.')),
      ]),
      JobStatus: v.intersect([
        JobStatusSchema,
        v.pipe(v.any(), v.description('Filters the list of jobs based by job status.')),
      ]),
      SubmittedBeforeTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'Filters the list of jobs based on the time that the job was submitted for processing and returns only the jobs submitted before the specified time. Jobs are returned in ascending order, oldest to newest.',
          ),
        ),
      ]),
      SubmittedAfterTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'Filters the list of jobs based on the time that the job was submitted for processing and returns only the jobs submitted after the specified time. Jobs are returned in descending order, newest to oldest.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Provides information for filtering a list of translation jobs. For more information, see <a>ListTextTranslationJobs</a>.',
  ),
)

export type TextTranslationJobFilter = v.InferOutput<typeof TextTranslationJobFilterSchema>

export const ListTextTranslationJobsRequestSchema = v.partial(
  v.object({
    Filter: v.intersect([
      TextTranslationJobFilterSchema,
      v.pipe(
        v.any(),
        v.description(
          'The parameters that specify which batch translation jobs to retrieve. Filters include job name, job status, and submission time. You can only set one filter at a time.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(v.any(), v.description('The token to request the next page of results.')),
    ]),
    MaxResults: v.intersect([
      MaxResultsIntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of results to return in each page. The default value is 100.',
        ),
      ),
    ]),
  }),
)

export type ListTextTranslationJobsRequest = v.InferOutput<
  typeof ListTextTranslationJobsRequestSchema
>

export const InvalidFilterExceptionSchema = v.any()

export type InvalidFilterException = v.InferOutput<typeof InvalidFilterExceptionSchema>

export const StartTextTranslationJobResponseSchema = v.partial(
  v.object({
    JobId: v.intersect([
      JobIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The identifier generated for the job. To get the status of a job, use this ID with the <a>DescribeTextTranslationJob</a> operation.',
        ),
      ),
    ]),
    JobStatus: v.intersect([
      JobStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The status of the job. Possible values include:</p> <ul> <li> <p> <code>SUBMITTED</code> - The job has been received and is queued for processing.</p> </li> <li> <p> <code>IN_PROGRESS</code> - Amazon Translate is processing the job.</p> </li> <li> <p> <code>COMPLETED</code> - The job was successfully completed and the output is available.</p> </li> <li> <p> <code>COMPLETED_WITH_ERROR</code> - The job was completed with errors. The errors can be analyzed in the job's output.</p> </li> <li> <p> <code>FAILED</code> - The job did not complete. To get details, use the <a>DescribeTextTranslationJob</a> operation.</p> </li> <li> <p> <code>STOP_REQUESTED</code> - The user who started the job has requested that it be stopped.</p> </li> <li> <p> <code>STOPPED</code> - The job has been stopped.</p> </li> </ul>",
        ),
      ),
    ]),
  }),
)

export type StartTextTranslationJobResponse = v.InferOutput<
  typeof StartTextTranslationJobResponseSchema
>

export const StartTextTranslationJobRequestSchema = v.object({
  JobName: v.optional(
    v.intersect([
      JobNameSchema,
      v.pipe(v.any(), v.description('The name of the batch translation job to be performed.')),
    ]),
  ),
  InputDataConfig: v.intersect([
    InputDataConfigSchema,
    v.pipe(
      v.any(),
      v.description(
        'Specifies the format and location of the input documents for the translation job.',
      ),
    ),
  ]),
  OutputDataConfig: v.intersect([
    OutputDataConfigSchema,
    v.pipe(
      v.any(),
      v.description('Specifies the S3 folder to which your job output will be saved. '),
    ),
  ]),
  DataAccessRoleArn: v.intersect([
    IamRoleArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of an AWS Identity Access and Management (IAM) role that grants Amazon Translate read access to your input data. For more information, see <a href="https://docs.aws.amazon.com/translate/latest/dg/identity-and-access-management.html">Identity and access management </a>.',
      ),
    ),
  ]),
  SourceLanguageCode: v.intersect([
    LanguageCodeStringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The language code of the input language. Specify the language if all input documents share the same language. If you don\'t know the language of the source files, or your input documents contains different source languages, select <code>auto</code>. Amazon Translate auto detects the source language for each input document. For a list of supported language codes, see <a href="https://docs.aws.amazon.com/translate/latest/dg/what-is-languages.html">Supported languages</a>.',
      ),
    ),
  ]),
  TargetLanguageCodes: v.intersect([
    TargetLanguageCodeStringListSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The target languages of the translation job. Enter up to 10 language codes. Each input file is translated into each target language.</p> <p>Each language code is 2 or 5 characters long. For a list of language codes, see <a href="https://docs.aws.amazon.com/translate/latest/dg/what-is-languages.html">Supported languages</a>.</p>',
      ),
    ),
  ]),
  TerminologyNames: v.optional(
    v.intersect([
      ResourceNameListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of a custom terminology resource to add to the translation job. This resource lists examples source terms and the desired translation for each term.</p> <p>This parameter accepts only one custom terminology resource.</p> <p>If you specify multiple target languages for the job, translate uses the designated terminology for each requested target language that has an entry for the source term in the terminology file.</p> <p>For a list of available custom terminology resources, use the <a>ListTerminologies</a> operation.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/translate/latest/dg/how-custom-terminology.html">Custom terminology</a>.</p>',
        ),
      ),
    ]),
  ),
  ParallelDataNames: v.optional(
    v.intersect([
      ResourceNameListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of a parallel data resource to add to the translation job. This resource consists of examples that show how you want segments of text to be translated. If you specify multiple target languages for the job, the parallel data file must include translations for all the target languages.</p> <p>When you add parallel data to a translation job, you create an <i>Active Custom Translation</i> job. </p> <p>This parameter accepts only one parallel data resource.</p> <note> <p>Active Custom Translation jobs are priced at a higher rate than other jobs that don\'t use parallel data. For more information, see <a href="http://aws.amazon.com/translate/pricing/">Amazon Translate pricing</a>.</p> </note> <p>For a list of available parallel data resources, use the <a>ListParallelData</a> operation.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/translate/latest/dg/customizing-translations-parallel-data.html"> Customizing your translations with parallel data</a>.</p>',
        ),
      ),
    ]),
  ),
  ClientToken: v.intersect([
    ClientTokenStringSchema,
    v.pipe(
      v.any(),
      v.description(
        'A unique identifier for the request. This token is generated for you when using the Amazon Translate SDK.',
      ),
    ),
  ]),
  Settings: v.optional(
    v.intersect([
      TranslationSettingsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Settings to configure your translation output, including the option to set the formality level of the output text and the option to mask profane words and phrases.',
        ),
      ),
    ]),
  ),
})

export type StartTextTranslationJobRequest = v.InferOutput<
  typeof StartTextTranslationJobRequestSchema
>

export const UnsupportedLanguagePairExceptionSchema = v.any()

export type UnsupportedLanguagePairException = v.InferOutput<
  typeof UnsupportedLanguagePairExceptionSchema
>

export const StopTextTranslationJobResponseSchema = v.partial(
  v.object({
    JobId: v.intersect([
      JobIdSchema,
      v.pipe(v.any(), v.description('The job ID of the stopped batch translation job.')),
    ]),
    JobStatus: v.intersect([
      JobStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          "The status of the designated job. Upon successful completion, the job's status will be <code>STOPPED</code>.",
        ),
      ),
    ]),
  }),
)

export type StopTextTranslationJobResponse = v.InferOutput<
  typeof StopTextTranslationJobResponseSchema
>

export const StopTextTranslationJobRequestSchema = v.object({
  JobId: v.intersect([
    JobIdSchema,
    v.pipe(v.any(), v.description('The job ID of the job to be stopped.')),
  ]),
})

export type StopTextTranslationJobRequest = v.InferOutput<
  typeof StopTextTranslationJobRequestSchema
>

export const TagResourceResponseSchema = v.partial(v.object({}))

export type TagResourceResponse = v.InferOutput<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = v.object({
  ResourceArn: v.intersect([
    ResourceArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the given Amazon Translate resource to which you want to associate the tags. ',
      ),
    ),
  ]),
  Tags: v.intersect([
    TagListSchema,
    v.pipe(
      v.any(),
      v.description(
        'Tags being associated with a specific Amazon Translate resource. There can be a maximum of 50 tags (both existing and pending) associated with a specific resource.',
      ),
    ),
  ]),
})

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const TranslatedDocumentContentSchema = v.string()

export type TranslatedDocumentContent = v.InferOutput<typeof TranslatedDocumentContentSchema>

export const TranslatedDocumentSchema = v.pipe(
  v.object({
    Content: v.intersect([
      TranslatedDocumentContentSchema,
      v.pipe(v.any(), v.description('The document containing the translated content.')),
    ]),
  }),
  v.description('The translated content.'),
)

export type TranslatedDocument = v.InferOutput<typeof TranslatedDocumentSchema>

export const TermSchema = v.pipe(
  v.partial(
    v.object({
      SourceText: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The source text of the term being translated by the custom terminology.'),
        ),
      ]),
      TargetText: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The target text of the term being translated by the custom terminology.'),
        ),
      ]),
    }),
  ),
  v.description('The term being translated by the custom terminology.'),
)

export type Term = v.InferOutput<typeof TermSchema>

export const TermListSchema = v.array(TermSchema)

export type TermList = v.InferOutput<typeof TermListSchema>

export const AppliedTerminologySchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        ResourceNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the custom terminology applied to the input text by Amazon Translate for the translated text response.',
          ),
        ),
      ]),
      Terms: v.intersect([
        TermListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The specific terms of the custom terminology applied to the input text by Amazon Translate for the translated text response. A maximum of 250 terms will be returned, and the specific terms applied will be the first 250 terms in the source text. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The custom terminology applied to the input text by Amazon Translate for the translated text response. This is optional in the response and will only be present if you specified terminology input in the request. Currently, only one terminology can be applied per TranslateText request.',
  ),
)

export type AppliedTerminology = v.InferOutput<typeof AppliedTerminologySchema>

export const AppliedTerminologyListSchema = v.array(AppliedTerminologySchema)

export type AppliedTerminologyList = v.InferOutput<typeof AppliedTerminologyListSchema>

export const TranslateDocumentResponseSchema = v.object({
  TranslatedDocument: v.intersect([
    TranslatedDocumentSchema,
    v.pipe(
      v.any(),
      v.description(
        'The document containing the translated content. The document format matches the source document format.',
      ),
    ),
  ]),
  SourceLanguageCode: v.intersect([
    LanguageCodeStringSchema,
    v.pipe(v.any(), v.description('The language code of the source document.')),
  ]),
  TargetLanguageCode: v.intersect([
    LanguageCodeStringSchema,
    v.pipe(v.any(), v.description('The language code of the translated document. ')),
  ]),
  AppliedTerminologies: v.optional(
    v.intersect([
      AppliedTerminologyListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The names of the custom terminologies applied to the input text by Amazon Translate to produce the translated text document.',
        ),
      ),
    ]),
  ),
  AppliedSettings: v.optional(TranslationSettingsSchema),
})

export type TranslateDocumentResponse = v.InferOutput<typeof TranslateDocumentResponseSchema>

export const DocumentContentSchema = v.pipe(v.string(), v.maxCodePoints(102400))

export type DocumentContent = v.InferOutput<typeof DocumentContentSchema>

export const DocumentSchema = v.pipe(
  v.object({
    Content: v.intersect([
      DocumentContentSchema,
      v.pipe(
        v.any(),
        v.description(
          'The <code>Content</code>field type is Binary large object (blob). This object contains the document content converted into base64-encoded binary data. If you use one of the AWS SDKs, the SDK performs the Base64-encoding on this field before sending the request. ',
        ),
      ),
    ]),
    ContentType: v.intersect([
      ContentTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Describes the format of the document. You can specify one of the following:</p> <ul> <li> <p> <code>text/html</code> - The input data consists of HTML content. Amazon Translate translates only the text in the HTML element.</p> </li> <li> <p> <code>text/plain</code> - The input data consists of unformatted text. Amazon Translate translates every character in the content. </p> </li> <li> <p> <code>application/vnd.openxmlformats-officedocument.wordprocessingml.document</code> - The input data consists of a Word document (.docx).</p> </li> </ul>',
        ),
      ),
    ]),
  }),
  v.description('The content and content type of a document.'),
)

export type Document = v.InferOutput<typeof DocumentSchema>

export const TranslateDocumentRequestSchema = v.object({
  Document: v.intersect([
    DocumentSchema,
    v.pipe(
      v.any(),
      v.description(
        'The content and content type for the document to be translated. The document size must not exceed 100 KB.',
      ),
    ),
  ]),
  TerminologyNames: v.optional(
    v.intersect([
      ResourceNameListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of a terminology list file to add to the translation job. This file provides source terms and the desired translation for each term. A terminology list can contain a maximum of 256 terms. You can use one custom terminology resource in your translation request.</p> <p>Use the <a>ListTerminologies</a> operation to get the available terminology lists.</p> <p>For more information about custom terminology lists, see <a href="https://docs.aws.amazon.com/translate/latest/dg/how-custom-terminology.html">Custom terminology</a>.</p>',
        ),
      ),
    ]),
  ),
  SourceLanguageCode: v.intersect([
    LanguageCodeStringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The language code for the language of the source text. Do not use <code>auto</code>, because <code>TranslateDocument</code> does not support language auto-detection. For a list of supported language codes, see <a href="https://docs.aws.amazon.com/translate/latest/dg/what-is-languages.html">Supported languages</a>.',
      ),
    ),
  ]),
  TargetLanguageCode: v.intersect([
    LanguageCodeStringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The language code requested for the translated document. For a list of supported language codes, see <a href="https://docs.aws.amazon.com/translate/latest/dg/what-is-languages.html">Supported languages</a>.',
      ),
    ),
  ]),
  Settings: v.optional(TranslationSettingsSchema),
})

export type TranslateDocumentRequest = v.InferOutput<typeof TranslateDocumentRequestSchema>

export const ServiceUnavailableExceptionSchema = v.any()

export type ServiceUnavailableException = v.InferOutput<typeof ServiceUnavailableExceptionSchema>

export const TranslatedTextStringSchema = v.pipe(
  v.string(),
  v.regex(/[\P{M}\p{M}]{0,20000}/u),
  v.maxCodePoints(20000),
)

export type TranslatedTextString = v.InferOutput<typeof TranslatedTextStringSchema>

export const TranslateTextResponseSchema = v.object({
  TranslatedText: v.intersect([
    TranslatedTextStringSchema,
    v.pipe(v.any(), v.description('The translated text.')),
  ]),
  SourceLanguageCode: v.intersect([
    LanguageCodeStringSchema,
    v.pipe(v.any(), v.description('The language code for the language of the source text.')),
  ]),
  TargetLanguageCode: v.intersect([
    LanguageCodeStringSchema,
    v.pipe(v.any(), v.description('The language code for the language of the target text. ')),
  ]),
  AppliedTerminologies: v.optional(
    v.intersect([
      AppliedTerminologyListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The names of the custom terminologies applied to the input text by Amazon Translate for the translated text response.',
        ),
      ),
    ]),
  ),
  AppliedSettings: v.optional(
    v.intersect([
      TranslationSettingsSchema,
      v.pipe(v.any(), v.description('Optional settings that modify the translation output.')),
    ]),
  ),
})

export type TranslateTextResponse = v.InferOutput<typeof TranslateTextResponseSchema>

export const BoundedLengthStringSchema = v.pipe(
  v.string(),
  v.regex(/[\P{M}\p{M}]{1,10000}/u),
  v.minCodePoints(1),
  v.maxCodePoints(10000),
)

export type BoundedLengthString = v.InferOutput<typeof BoundedLengthStringSchema>

export const TranslateTextRequestSchema = v.object({
  Text: v.intersect([
    BoundedLengthStringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The text to translate. The text string can be a maximum of 10,000 bytes long. Depending on your character set, this may be fewer than 10,000 characters.',
      ),
    ),
  ]),
  TerminologyNames: v.optional(
    v.intersect([
      ResourceNameListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of a terminology list file to add to the translation job. This file provides source terms and the desired translation for each term. A terminology list can contain a maximum of 256 terms. You can use one custom terminology resource in your translation request.</p> <p>Use the <a>ListTerminologies</a> operation to get the available terminology lists.</p> <p>For more information about custom terminology lists, see <a href="https://docs.aws.amazon.com/translate/latest/dg/how-custom-terminology.html">Custom terminology</a>.</p>',
        ),
      ),
    ]),
  ),
  SourceLanguageCode: v.intersect([
    LanguageCodeStringSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The language code for the language of the source text. For a list of language codes, see <a href="https://docs.aws.amazon.com/translate/latest/dg/what-is-languages.html">Supported languages</a>.</p> <p>To have Amazon Translate determine the source language of your text, you can specify <code>auto</code> in the <code>SourceLanguageCode</code> field. If you specify <code>auto</code>, Amazon Translate will call <a href="https://docs.aws.amazon.com/comprehend/latest/dg/comprehend-general.html">Amazon Comprehend</a> to determine the source language.</p> <note> <p>If you specify <code>auto</code>, you must send the <code>TranslateText</code> request in a region that supports Amazon Comprehend. Otherwise, the request returns an error indicating that autodetect is not supported. </p> </note>',
      ),
    ),
  ]),
  TargetLanguageCode: v.intersect([
    LanguageCodeStringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The language code requested for the language of the target text. For a list of language codes, see <a href="https://docs.aws.amazon.com/translate/latest/dg/what-is-languages.html">Supported languages</a>.',
      ),
    ),
  ]),
  Settings: v.optional(
    v.intersect([
      TranslationSettingsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Settings to configure your translation output, including the option to set the formality level of the output text and the option to mask profane words and phrases.',
        ),
      ),
    ]),
  ),
})

export type TranslateTextRequest = v.InferOutput<typeof TranslateTextRequestSchema>

export const TextSizeLimitExceededExceptionSchema = v.any()

export type TextSizeLimitExceededException = v.InferOutput<
  typeof TextSizeLimitExceededExceptionSchema
>

export const DetectedLanguageLowConfidenceExceptionSchema = v.any()

export type DetectedLanguageLowConfidenceException = v.InferOutput<
  typeof DetectedLanguageLowConfidenceExceptionSchema
>

export const UntagResourceResponseSchema = v.partial(v.object({}))

export type UntagResourceResponse = v.InferOutput<typeof UntagResourceResponseSchema>

export const TagKeyListSchema = v.pipe(v.array(TagKeySchema), v.minLength(0), v.maxLength(200))

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = v.object({
  ResourceArn: v.intersect([
    ResourceArnSchema,
    v.pipe(
      v.any(),
      v.description(
        ' The Amazon Resource Name (ARN) of the given Amazon Translate resource from which you want to remove the tags. ',
      ),
    ),
  ]),
  TagKeys: v.intersect([
    TagKeyListSchema,
    v.pipe(
      v.any(),
      v.description(
        'The initial part of a key-value pair that forms a tag being removed from a given resource. Keys must be unique and cannot be duplicated for a particular resource. ',
      ),
    ),
  ]),
})

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateParallelDataResponseSchema = v.partial(
  v.object({
    Name: v.intersect([
      ResourceNameSchema,
      v.pipe(v.any(), v.description('The name of the parallel data resource being updated.')),
    ]),
    Status: v.intersect([
      ParallelDataStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          'The status of the parallel data resource that you are attempting to update. Your update request is accepted only if this status is either <code>ACTIVE</code> or <code>FAILED</code>.',
        ),
      ),
    ]),
    LatestUpdateAttemptStatus: v.intersect([
      ParallelDataStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          'The status of the parallel data update attempt. When the updated parallel data resource is ready for you to use, the status is <code>ACTIVE</code>.',
        ),
      ),
    ]),
    LatestUpdateAttemptAt: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The time that the most recent update was attempted.')),
    ]),
  }),
)

export type UpdateParallelDataResponse = v.InferOutput<typeof UpdateParallelDataResponseSchema>

export const UpdateParallelDataRequestSchema = v.object({
  Name: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('The name of the parallel data resource being updated.')),
  ]),
  Description: v.optional(
    v.intersect([
      DescriptionSchema,
      v.pipe(
        v.any(),
        v.description('A custom description for the parallel data resource in Amazon Translate.'),
      ),
    ]),
  ),
  ParallelDataConfig: v.intersect([
    ParallelDataConfigSchema,
    v.pipe(
      v.any(),
      v.description('Specifies the format and S3 location of the parallel data input file.'),
    ),
  ]),
  ClientToken: v.intersect([
    ClientTokenStringSchema,
    v.pipe(
      v.any(),
      v.description(
        'A unique identifier for the request. This token is automatically generated when you use Amazon Translate through an AWS SDK.',
      ),
    ),
  ]),
})

export type UpdateParallelDataRequest = v.InferOutput<typeof UpdateParallelDataRequestSchema>

export const XAmzContentSha256ParamsSchema = v.string()
export const XAmzDateParamsSchema = v.string()
export const XAmzAlgorithmParamsSchema = v.string()
export const XAmzCredentialParamsSchema = v.string()
export const XAmzSecurityTokenParamsSchema = v.string()
export const XAmzSignatureParamsSchema = v.string()
export const XAmzSignedHeadersParamsSchema = v.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetAWSShineFrontendService20170701CreateParallelDataHandler = defineHandler(
  {
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSShineFrontendService_20170701.CreateParallelData'),
    }),
    json: CreateParallelDataRequestSchema,
    response: CreateParallelDataResponseSchema,
  },
)

export const postXAmzTargetAWSShineFrontendService20170701DeleteParallelDataHandler = defineHandler(
  {
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSShineFrontendService_20170701.DeleteParallelData'),
    }),
    json: DeleteParallelDataRequestSchema,
    response: DeleteParallelDataResponseSchema,
  },
)

export const postXAmzTargetAWSShineFrontendService20170701DeleteTerminologyHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSShineFrontendService_20170701.DeleteTerminology'),
  }),
  json: DeleteTerminologyRequestSchema,
})

export const postXAmzTargetAWSShineFrontendService20170701DescribeTextTranslationJobHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSShineFrontendService_20170701.DescribeTextTranslationJob'),
    }),
    json: DescribeTextTranslationJobRequestSchema,
    response: DescribeTextTranslationJobResponseSchema,
  })

export const postXAmzTargetAWSShineFrontendService20170701GetParallelDataHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSShineFrontendService_20170701.GetParallelData'),
  }),
  json: GetParallelDataRequestSchema,
  response: GetParallelDataResponseSchema,
})

export const postXAmzTargetAWSShineFrontendService20170701GetTerminologyHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSShineFrontendService_20170701.GetTerminology'),
  }),
  json: GetTerminologyRequestSchema,
  response: GetTerminologyResponseSchema,
})

export const postXAmzTargetAWSShineFrontendService20170701ImportTerminologyHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSShineFrontendService_20170701.ImportTerminology'),
  }),
  json: ImportTerminologyRequestSchema,
  response: ImportTerminologyResponseSchema,
})

export const postXAmzTargetAWSShineFrontendService20170701ListLanguagesHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSShineFrontendService_20170701.ListLanguages'),
  }),
  json: ListLanguagesRequestSchema,
  response: ListLanguagesResponseSchema,
})

export const postXAmzTargetAWSShineFrontendService20170701ListParallelDataHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSShineFrontendService_20170701.ListParallelData'),
  }),
  json: ListParallelDataRequestSchema,
  response: ListParallelDataResponseSchema,
})

export const postXAmzTargetAWSShineFrontendService20170701ListTagsForResourceHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSShineFrontendService_20170701.ListTagsForResource'),
    }),
    json: ListTagsForResourceRequestSchema,
    response: ListTagsForResourceResponseSchema,
  })

export const postXAmzTargetAWSShineFrontendService20170701ListTerminologiesHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSShineFrontendService_20170701.ListTerminologies'),
  }),
  json: ListTerminologiesRequestSchema,
  response: ListTerminologiesResponseSchema,
})

export const postXAmzTargetAWSShineFrontendService20170701ListTextTranslationJobsHandler =
  defineHandler({
    query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSShineFrontendService_20170701.ListTextTranslationJobs'),
    }),
    json: ListTextTranslationJobsRequestSchema,
    response: ListTextTranslationJobsResponseSchema,
  })

export const postXAmzTargetAWSShineFrontendService20170701StartTextTranslationJobHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSShineFrontendService_20170701.StartTextTranslationJob'),
    }),
    json: StartTextTranslationJobRequestSchema,
    response: StartTextTranslationJobResponseSchema,
  })

export const postXAmzTargetAWSShineFrontendService20170701StopTextTranslationJobHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSShineFrontendService_20170701.StopTextTranslationJob'),
    }),
    json: StopTextTranslationJobRequestSchema,
    response: StopTextTranslationJobResponseSchema,
  })

export const postXAmzTargetAWSShineFrontendService20170701TagResourceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSShineFrontendService_20170701.TagResource'),
  }),
  json: TagResourceRequestSchema,
  response: TagResourceResponseSchema,
})

export const postXAmzTargetAWSShineFrontendService20170701TranslateDocumentHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSShineFrontendService_20170701.TranslateDocument'),
  }),
  json: TranslateDocumentRequestSchema,
  response: TranslateDocumentResponseSchema,
})

export const postXAmzTargetAWSShineFrontendService20170701TranslateTextHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSShineFrontendService_20170701.TranslateText'),
  }),
  json: TranslateTextRequestSchema,
  response: TranslateTextResponseSchema,
})

export const postXAmzTargetAWSShineFrontendService20170701UntagResourceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSShineFrontendService_20170701.UntagResource'),
  }),
  json: UntagResourceRequestSchema,
  response: UntagResourceResponseSchema,
})

export const postXAmzTargetAWSShineFrontendService20170701UpdateParallelDataHandler = defineHandler(
  {
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSShineFrontendService_20170701.UpdateParallelData'),
    }),
    json: UpdateParallelDataRequestSchema,
    response: UpdateParallelDataResponseSchema,
  },
)
