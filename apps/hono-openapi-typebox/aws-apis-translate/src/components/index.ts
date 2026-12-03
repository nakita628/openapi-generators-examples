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

export const ResourceNameSchema = Type.String({
  ref: 'ResourceName',
  pattern: '^([A-Za-z0-9-]_?)+$',
  minLength: 1,
  maxLength: 256,
})

export type ResourceName = Static<typeof ResourceNameSchema>

export const ParallelDataStatusSchema = Type.Union(
  [
    Type.Literal('CREATING'),
    Type.Literal('UPDATING'),
    Type.Literal('ACTIVE'),
    Type.Literal('DELETING'),
    Type.Literal('FAILED'),
  ],
  { ref: 'ParallelDataStatus' },
)

export type ParallelDataStatus = Static<typeof ParallelDataStatusSchema>

export const CreateParallelDataResponseSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({
          description: 'The custom name that you assigned to the parallel data resource.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        ParallelDataStatusSchema,
        Type.Any({
          description:
            'The status of the parallel data resource. When the resource is ready for you to use, the status is <code>ACTIVE</code>.',
        }),
      ]),
    ),
  },
  { ref: 'CreateParallelDataResponse' },
)

export type CreateParallelDataResponse = Static<typeof CreateParallelDataResponseSchema>

export const DescriptionSchema = Type.String({
  ref: 'Description',
  pattern: '[\\P{M}\\p{M}]{0,256}',
  maxLength: 256,
})

export type Description = Static<typeof DescriptionSchema>

export const S3UriSchema = Type.String({
  ref: 'S3Uri',
  pattern: 's3://[a-z0-9][\\.\\-a-z0-9]{1,61}[a-z0-9](/.*)?',
  maxLength: 1024,
})

export type S3Uri = Static<typeof S3UriSchema>

export const ParallelDataFormatSchema = Type.Union(
  [Type.Literal('TSV'), Type.Literal('CSV'), Type.Literal('TMX')],
  { ref: 'ParallelDataFormat' },
)

export type ParallelDataFormat = Static<typeof ParallelDataFormatSchema>

export const ParallelDataConfigSchema = Type.Object(
  {
    S3Uri: Type.Intersect([
      S3UriSchema,
      Type.Any({
        description:
          'The URI of the Amazon S3 folder that contains the parallel data input file. The folder must be in the same Region as the API endpoint you are calling.',
      }),
    ]),
    Format: Type.Intersect([
      ParallelDataFormatSchema,
      Type.Any({ description: 'The format of the parallel data input file.' }),
    ]),
  },
  {
    ref: 'ParallelDataConfig',
    description: 'Specifies the format and S3 location of the parallel data input file.',
  },
)

export type ParallelDataConfig = Static<typeof ParallelDataConfigSchema>

export const EncryptionKeyTypeSchema = Type.Literal('KMS', { ref: 'EncryptionKeyType' })

export type EncryptionKeyType = Static<typeof EncryptionKeyTypeSchema>

export const EncryptionKeyIDSchema = Type.String({
  ref: 'EncryptionKeyID',
  pattern:
    '(arn:aws((-us-gov)|(-iso)|(-iso-b)|(-cn))?:kms:)?([a-z]{2}-[a-z]+(-[a-z]+)?-\\d:)?(\\d{12}:)?(((key/)?[a-zA-Z0-9-_]+)|(alias/[a-zA-Z0-9:/_-]+))',
  minLength: 1,
  maxLength: 400,
})

export type EncryptionKeyID = Static<typeof EncryptionKeyIDSchema>

export const EncryptionKeySchema = Type.Object(
  {
    Type: Type.Intersect([
      EncryptionKeyTypeSchema,
      Type.Any({
        description: 'The type of encryption key used by Amazon Translate to encrypt this object.',
      }),
    ]),
    Id: Type.Intersect([
      EncryptionKeyIDSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the encryption key being used to encrypt this object.',
      }),
    ]),
  },
  { ref: 'EncryptionKey', description: 'The encryption key used to encrypt this object.' },
)

export type EncryptionKey = Static<typeof EncryptionKeySchema>

export const ClientTokenStringSchema = Type.String({
  ref: 'ClientTokenString',
  pattern: '^[a-zA-Z0-9-]+$',
  minLength: 1,
  maxLength: 64,
})

export type ClientTokenString = Static<typeof ClientTokenStringSchema>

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
          'The initial part of a key-value pair that forms a tag associated with a given resource. ',
      }),
    ]),
    Value: Type.Intersect([
      TagValueSchema,
      Type.Any({
        description:
          ' The second part of a key-value pair that forms a tag associated with a given resource.',
      }),
    ]),
  },
  {
    ref: 'Tag',
    description:
      'A key-value pair that adds as a metadata to a resource used by Amazon Translate. ',
  },
)

export type Tag = Static<typeof TagSchema>

export const TagListSchema = Type.Array(TagSchema, { ref: 'TagList', minItems: 0, maxItems: 200 })

export type TagList = Static<typeof TagListSchema>

export const CreateParallelDataRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      ResourceNameSchema,
      Type.Any({
        description:
          'A custom name for the parallel data resource in Amazon Translate. You must assign a name that is unique in the account and region.',
      }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({
          description: 'A custom description for the parallel data resource in Amazon Translate.',
        }),
      ]),
    ),
    ParallelDataConfig: Type.Intersect([
      ParallelDataConfigSchema,
      Type.Any({
        description: 'Specifies the format and S3 location of the parallel data input file.',
      }),
    ]),
    EncryptionKey: Type.Optional(EncryptionKeySchema),
    ClientToken: Type.Intersect([
      ClientTokenStringSchema,
      Type.Any({
        description:
          'A unique identifier for the request. This token is automatically generated when you use Amazon Translate through an AWS SDK.',
      }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'Tags to be associated with this resource. A tag is a key-value pair that adds metadata to a resource. Each tag key for the resource must be unique. For more information, see <a href="https://docs.aws.amazon.com/translate/latest/dg/tagging.html"> Tagging your resources</a>.',
        }),
      ]),
    ),
  },
  { ref: 'CreateParallelDataRequest' },
)

export type CreateParallelDataRequest = Static<typeof CreateParallelDataRequestSchema>

export const InvalidParameterValueExceptionSchema = Type.Any({
  ref: 'InvalidParameterValueException',
})

export type InvalidParameterValueException = Static<typeof InvalidParameterValueExceptionSchema>

export const InvalidRequestExceptionSchema = Type.Any({ ref: 'InvalidRequestException' })

export type InvalidRequestException = Static<typeof InvalidRequestExceptionSchema>

export const LimitExceededExceptionSchema = Type.Any({ ref: 'LimitExceededException' })

export type LimitExceededException = Static<typeof LimitExceededExceptionSchema>

export const TooManyRequestsExceptionSchema = Type.Any({ ref: 'TooManyRequestsException' })

export type TooManyRequestsException = Static<typeof TooManyRequestsExceptionSchema>

export const TooManyTagsExceptionSchema = Type.Any({ ref: 'TooManyTagsException' })

export type TooManyTagsException = Static<typeof TooManyTagsExceptionSchema>

export const ConflictExceptionSchema = Type.Any({ ref: 'ConflictException' })

export type ConflictException = Static<typeof ConflictExceptionSchema>

export const ConcurrentModificationExceptionSchema = Type.Any({
  ref: 'ConcurrentModificationException',
})

export type ConcurrentModificationException = Static<typeof ConcurrentModificationExceptionSchema>

export const InternalServerExceptionSchema = Type.Any({ ref: 'InternalServerException' })

export type InternalServerException = Static<typeof InternalServerExceptionSchema>

export const DeleteParallelDataResponseSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({ description: 'The name of the parallel data resource that is being deleted.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        ParallelDataStatusSchema,
        Type.Any({ description: 'The status of the parallel data deletion.' }),
      ]),
    ),
  },
  { ref: 'DeleteParallelDataResponse' },
)

export type DeleteParallelDataResponse = Static<typeof DeleteParallelDataResponseSchema>

export const DeleteParallelDataRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the parallel data resource that is being deleted.' }),
    ]),
  },
  { ref: 'DeleteParallelDataRequest' },
)

export type DeleteParallelDataRequest = Static<typeof DeleteParallelDataRequestSchema>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const DeleteTerminologyRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the custom terminology being deleted. ' }),
    ]),
  },
  { ref: 'DeleteTerminologyRequest' },
)

export type DeleteTerminologyRequest = Static<typeof DeleteTerminologyRequestSchema>

export const JobIdSchema = Type.String({
  ref: 'JobId',
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-%@]*)$',
  minLength: 1,
  maxLength: 32,
})

export type JobId = Static<typeof JobIdSchema>

export const JobNameSchema = Type.String({
  ref: 'JobName',
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-%@]*)$',
  minLength: 1,
  maxLength: 256,
})

export type JobName = Static<typeof JobNameSchema>

export const JobStatusSchema = Type.Union(
  [
    Type.Literal('SUBMITTED'),
    Type.Literal('IN_PROGRESS'),
    Type.Literal('COMPLETED'),
    Type.Literal('COMPLETED_WITH_ERROR'),
    Type.Literal('FAILED'),
    Type.Literal('STOP_REQUESTED'),
    Type.Literal('STOPPED'),
  ],
  { ref: 'JobStatus' },
)

export type JobStatus = Static<typeof JobStatusSchema>

export const IntegerSchema = Type.Integer({ ref: 'Integer' })

export type Integer = Static<typeof IntegerSchema>

export const JobDetailsSchema = Type.Object(
  {
    TranslatedDocumentsCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description: 'The number of documents successfully processed during a translation job.',
        }),
      ]),
    ),
    DocumentsWithErrorsCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The number of documents that could not be processed during a translation job.',
        }),
      ]),
    ),
    InputDocumentsCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The number of documents used as input in a translation job.' }),
      ]),
    ),
  },
  {
    ref: 'JobDetails',
    description:
      'The number of documents successfully and unsuccessfully processed during a translation job.',
  },
)

export type JobDetails = Static<typeof JobDetailsSchema>

export const LanguageCodeStringSchema = Type.String({
  ref: 'LanguageCodeString',
  minLength: 2,
  maxLength: 5,
})

export type LanguageCodeString = Static<typeof LanguageCodeStringSchema>

export const TargetLanguageCodeStringListSchema = Type.Array(LanguageCodeStringSchema, {
  ref: 'TargetLanguageCodeStringList',
  minItems: 1,
})

export type TargetLanguageCodeStringList = Static<typeof TargetLanguageCodeStringListSchema>

export const ResourceNameListSchema = Type.Array(ResourceNameSchema, { ref: 'ResourceNameList' })

export type ResourceNameList = Static<typeof ResourceNameListSchema>

export const UnboundedLengthStringSchema = Type.String({ ref: 'UnboundedLengthString' })

export type UnboundedLengthString = Static<typeof UnboundedLengthStringSchema>

export const TimestampSchema = Type.String({ ref: 'Timestamp', format: 'date-time' })

export type Timestamp = Static<typeof TimestampSchema>

export const ContentTypeSchema = Type.String({
  ref: 'ContentType',
  pattern: '^[-\\w.]+\\/[-\\w.+]+$',
  maxLength: 256,
})

export type ContentType = Static<typeof ContentTypeSchema>

export const InputDataConfigSchema = Type.Object(
  {
    S3Uri: Type.Intersect([
      S3UriSchema,
      Type.Any({
        description:
          'The URI of the AWS S3 folder that contains the input files. Amazon Translate translates all the files in the folder and all its sub-folders. The folder must be in the same Region as the API endpoint you are calling.',
      }),
    ]),
    ContentType: Type.Intersect([
      ContentTypeSchema,
      Type.Any({
        description:
          '<p>Describes the format of the data that you submit to Amazon Translate as input. You can specify one of the following multipurpose internet mail extension (MIME) types:</p> <ul> <li> <p> <code>text/html</code>: The input data consists of one or more HTML files. Amazon Translate translates only the text that resides in the <code>html</code> element in each file.</p> </li> <li> <p> <code>text/plain</code>: The input data consists of one or more unformatted text files. Amazon Translate translates every character in this type of input.</p> </li> <li> <p> <code>application/vnd.openxmlformats-officedocument.wordprocessingml.document</code>: The input data consists of one or more Word documents (.docx).</p> </li> <li> <p> <code>application/vnd.openxmlformats-officedocument.presentationml.presentation</code>: The input data consists of one or more PowerPoint Presentation files (.pptx).</p> </li> <li> <p> <code>application/vnd.openxmlformats-officedocument.spreadsheetml.sheet</code>: The input data consists of one or more Excel Workbook files (.xlsx).</p> </li> <li> <p> <code>application/x-xliff+xml</code>: The input data consists of one or more XML Localization Interchange File Format (XLIFF) files (.xlf). Amazon Translate supports only XLIFF version 1.2.</p> </li> </ul> <important> <p>If you structure your input data as HTML, ensure that you set this parameter to <code>text/html</code>. By doing so, you cut costs by limiting the translation to the contents of the <code>html</code> element in each file. Otherwise, if you set this parameter to <code>text/plain</code>, your costs will cover the translation of every character.</p> </important>',
      }),
    ]),
  },
  {
    ref: 'InputDataConfig',
    description: 'The input configuration properties for requesting a batch translation job.',
  },
)

export type InputDataConfig = Static<typeof InputDataConfigSchema>

export const OutputDataConfigSchema = Type.Object(
  {
    S3Uri: Type.Intersect([
      S3UriSchema,
      Type.Any({
        description:
          "The URI of the S3 folder that contains a translation job's output file. The folder must be in the same Region as the API endpoint that you are calling.",
      }),
    ]),
    EncryptionKey: Type.Optional(EncryptionKeySchema),
  },
  {
    ref: 'OutputDataConfig',
    description: 'The output configuration properties for a batch translation job.',
  },
)

export type OutputDataConfig = Static<typeof OutputDataConfigSchema>

export const IamRoleArnSchema = Type.String({
  ref: 'IamRoleArn',
  pattern: 'arn:aws(-[^:]+)?:iam::[0-9]{12}:role/.+',
  minLength: 20,
  maxLength: 2048,
})

export type IamRoleArn = Static<typeof IamRoleArnSchema>

export const FormalitySchema = Type.Union([Type.Literal('FORMAL'), Type.Literal('INFORMAL')], {
  ref: 'Formality',
})

export type Formality = Static<typeof FormalitySchema>

export const ProfanitySchema = Type.Literal('MASK', { ref: 'Profanity' })

export type Profanity = Static<typeof ProfanitySchema>

export const TranslationSettingsSchema = Type.Object(
  {
    Formality: Type.Optional(
      Type.Intersect([
        FormalitySchema,
        Type.Any({
          description:
            '<p>You can optionally specify the desired level of formality for translations to supported target languages. The formality setting controls the level of formal language usage (also known as <a href="https://en.wikipedia.org/wiki/Register_(sociolinguistics)">register</a>) in the translation output. You can set the value to informal or formal. If you don\'t specify a value for formality, or if the target language doesn\'t support formality, the translation will ignore the formality setting.</p> <p> If you specify multiple target languages for the job, translate ignores the formality setting for any unsupported target language.</p> <p>For a list of target languages that support formality, see <a href="https://docs.aws.amazon.com/translate/latest/dg/customizing-translations-formality.html#customizing-translations-formality-languages">Supported languages</a> in the Amazon Translate Developer Guide.</p>',
        }),
      ]),
    ),
    Profanity: Type.Optional(
      Type.Intersect([
        ProfanitySchema,
        Type.Any({
          description:
            "<p>Enable the profanity setting if you want Amazon Translate to mask profane words and phrases in your translation output.</p> <p>To mask profane words and phrases, Amazon Translate replaces them with the grawlix string “?$#@$“. This 5-character sequence is used for each profane word or phrase, regardless of the length or number of words.</p> <p>Amazon Translate doesn't detect profanity in all of its supported languages. For languages that don't support profanity detection, see <a href=\"https://docs.aws.amazon.com/translate/latest/dg/customizing-translations-profanity.html#customizing-translations-profanity-languages\">Unsupported languages</a> in the Amazon Translate Developer Guide.</p> <p>If you specify multiple target languages for the job, all the target languages must support profanity masking. If any of the target languages don't support profanity masking, the translation job won't mask profanity for any target language.</p>",
        }),
      ]),
    ),
  },
  {
    ref: 'TranslationSettings',
    description:
      'Settings to configure your translation output, including the option to set the formality level of the output text and the option to mask profane words and phrases.',
  },
)

export type TranslationSettings = Static<typeof TranslationSettingsSchema>

export const TextTranslationJobPropertiesSchema = Type.Object(
  {
    JobId: Type.Optional(
      Type.Intersect([JobIdSchema, Type.Any({ description: 'The ID of the translation job.' })]),
    ),
    JobName: Type.Optional(
      Type.Intersect([
        JobNameSchema,
        Type.Any({ description: 'The user-defined name of the translation job.' }),
      ]),
    ),
    JobStatus: Type.Optional(
      Type.Intersect([
        JobStatusSchema,
        Type.Any({ description: 'The status of the translation job.' }),
      ]),
    ),
    JobDetails: Type.Optional(
      Type.Intersect([
        JobDetailsSchema,
        Type.Any({
          description:
            'The number of documents successfully and unsuccessfully processed during the translation job.',
        }),
      ]),
    ),
    SourceLanguageCode: Type.Optional(
      Type.Intersect([
        LanguageCodeStringSchema,
        Type.Any({
          description:
            'The language code of the language of the source text. The language must be a language supported by Amazon Translate.',
        }),
      ]),
    ),
    TargetLanguageCodes: Type.Optional(
      Type.Intersect([
        TargetLanguageCodeStringListSchema,
        Type.Any({
          description:
            'The language code of the language of the target text. The language must be a language supported by Amazon Translate.',
        }),
      ]),
    ),
    TerminologyNames: Type.Optional(
      Type.Intersect([
        ResourceNameListSchema,
        Type.Any({
          description:
            'A list containing the names of the terminologies applied to a translation job. Only one terminology can be applied per <a>StartTextTranslationJob</a> request at this time.',
        }),
      ]),
    ),
    ParallelDataNames: Type.Optional(
      Type.Intersect([
        ResourceNameListSchema,
        Type.Any({
          description:
            'A list containing the names of the parallel data resources applied to the translation job.',
        }),
      ]),
    ),
    Message: Type.Optional(
      Type.Intersect([
        UnboundedLengthStringSchema,
        Type.Any({
          description:
            'An explanation of any errors that may have occurred during the translation job.',
        }),
      ]),
    ),
    SubmittedTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time at which the translation job was submitted.' }),
      ]),
    ),
    EndTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time at which the translation job ended.' }),
      ]),
    ),
    InputDataConfig: Type.Optional(
      Type.Intersect([
        InputDataConfigSchema,
        Type.Any({
          description:
            'The input configuration properties that were specified when the job was requested.',
        }),
      ]),
    ),
    OutputDataConfig: Type.Optional(
      Type.Intersect([
        OutputDataConfigSchema,
        Type.Any({
          description:
            'The output configuration properties that were specified when the job was requested.',
        }),
      ]),
    ),
    DataAccessRoleArn: Type.Optional(
      Type.Intersect([
        IamRoleArnSchema,
        Type.Any({
          description:
            "The Amazon Resource Name (ARN) of an AWS Identity Access and Management (IAM) role that granted Amazon Translate read access to the job's input data.",
        }),
      ]),
    ),
    Settings: Type.Optional(
      Type.Intersect([
        TranslationSettingsSchema,
        Type.Any({ description: 'Settings that modify the translation output.' }),
      ]),
    ),
  },
  {
    ref: 'TextTranslationJobProperties',
    description: 'Provides information about a translation job.',
  },
)

export type TextTranslationJobProperties = Static<typeof TextTranslationJobPropertiesSchema>

export const DescribeTextTranslationJobResponseSchema = Type.Object(
  {
    TextTranslationJobProperties: Type.Optional(
      Type.Intersect([
        TextTranslationJobPropertiesSchema,
        Type.Any({
          description:
            'An object that contains the properties associated with an asynchronous batch translation job.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeTextTranslationJobResponse' },
)

export type DescribeTextTranslationJobResponse = Static<
  typeof DescribeTextTranslationJobResponseSchema
>

export const DescribeTextTranslationJobRequestSchema = Type.Object(
  {
    JobId: Type.Intersect([
      JobIdSchema,
      Type.Any({
        description:
          'The identifier that Amazon Translate generated for the job. The <a>StartTextTranslationJob</a> operation returns this identifier in its response.',
      }),
    ]),
  },
  { ref: 'DescribeTextTranslationJobRequest' },
)

export type DescribeTextTranslationJobRequest = Static<
  typeof DescribeTextTranslationJobRequestSchema
>

export const ParallelDataArnSchema = Type.String({
  ref: 'ParallelDataArn',
  minLength: 1,
  maxLength: 512,
})

export type ParallelDataArn = Static<typeof ParallelDataArnSchema>

export const LanguageCodeStringListSchema = Type.Array(LanguageCodeStringSchema, {
  ref: 'LanguageCodeStringList',
})

export type LanguageCodeStringList = Static<typeof LanguageCodeStringListSchema>

export const LongSchema = Type.Integer({ ref: 'Long' })

export type Long = Static<typeof LongSchema>

export const ParallelDataPropertiesSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({ description: 'The custom name assigned to the parallel data resource.' }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        ParallelDataArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the parallel data resource.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The description assigned to the parallel data resource.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        ParallelDataStatusSchema,
        Type.Any({
          description:
            'The status of the parallel data resource. When the parallel data is ready for you to use, the status is <code>ACTIVE</code>.',
        }),
      ]),
    ),
    SourceLanguageCode: Type.Optional(
      Type.Intersect([
        LanguageCodeStringSchema,
        Type.Any({
          description: 'The source language of the translations in the parallel data file.',
        }),
      ]),
    ),
    TargetLanguageCodes: Type.Optional(
      Type.Intersect([
        LanguageCodeStringListSchema,
        Type.Any({
          description:
            'The language codes for the target languages available in the parallel data file. All possible target languages are returned as an array.',
        }),
      ]),
    ),
    ParallelDataConfig: Type.Optional(
      Type.Intersect([
        ParallelDataConfigSchema,
        Type.Any({
          description: 'Specifies the format and S3 location of the parallel data input file.',
        }),
      ]),
    ),
    Message: Type.Optional(
      Type.Intersect([
        UnboundedLengthStringSchema,
        Type.Any({
          description:
            'Additional information from Amazon Translate about the parallel data resource. ',
        }),
      ]),
    ),
    ImportedDataSize: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The number of UTF-8 characters that Amazon Translate imported from the parallel data input file. This number includes only the characters in your translation examples. It does not include characters that are used to format your file. For example, if you provided a Translation Memory Exchange (.tmx) file, this number does not include the tags.',
        }),
      ]),
    ),
    ImportedRecordCount: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The number of records successfully imported from the parallel data input file.',
        }),
      ]),
    ),
    FailedRecordCount: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The number of records unsuccessfully imported from the parallel data input file.',
        }),
      ]),
    ),
    SkippedRecordCount: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The number of items in the input file that Amazon Translate skipped when you created or updated the parallel data resource. For example, Amazon Translate skips empty records, empty target texts, and empty lines.',
        }),
      ]),
    ),
    EncryptionKey: Type.Optional(EncryptionKeySchema),
    CreatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time at which the parallel data resource was created.' }),
      ]),
    ),
    LastUpdatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time at which the parallel data resource was last updated.' }),
      ]),
    ),
    LatestUpdateAttemptStatus: Type.Optional(
      Type.Intersect([
        ParallelDataStatusSchema,
        Type.Any({
          description:
            'The status of the most recent update attempt for the parallel data resource.',
        }),
      ]),
    ),
    LatestUpdateAttemptAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time that the most recent update was attempted.' }),
      ]),
    ),
  },
  { ref: 'ParallelDataProperties', description: 'The properties of a parallel data resource.' },
)

export type ParallelDataProperties = Static<typeof ParallelDataPropertiesSchema>

export const StringSchema = Type.String({
  ref: 'String',
  pattern: '[\\P{M}\\p{M}]{0,10000}',
  maxLength: 10000,
})

export type String = Static<typeof StringSchema>

export const ParallelDataDataLocationSchema = Type.Object(
  {
    RepositoryType: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'Describes the repository that contains the parallel data input file.',
      }),
    ]),
    Location: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "<p>The Amazon S3 location of the parallel data input file. The location is returned as a presigned URL to that has a 30-minute expiration.</p> <important> <p>Amazon Translate doesn't scan all input files for the risk of CSV injection attacks. </p> <p>CSV injection occurs when a .csv or .tsv file is altered so that a record contains malicious code. The record begins with a special character, such as =, +, -, or @. When the file is opened in a spreadsheet program, the program might interpret the record as a formula and run the code within it.</p> <p>Before you download an input file from Amazon S3, ensure that you recognize the file and trust its creator.</p> </important>",
      }),
    ]),
  },
  {
    ref: 'ParallelDataDataLocation',
    description:
      'The location of the most recent parallel data input file that was successfully imported into Amazon Translate.',
  },
)

export type ParallelDataDataLocation = Static<typeof ParallelDataDataLocationSchema>

export const GetParallelDataResponseSchema = Type.Object(
  {
    ParallelDataProperties: Type.Optional(
      Type.Intersect([
        ParallelDataPropertiesSchema,
        Type.Any({
          description: 'The properties of the parallel data resource that is being retrieved.',
        }),
      ]),
    ),
    DataLocation: Type.Optional(
      Type.Intersect([
        ParallelDataDataLocationSchema,
        Type.Any({
          description:
            "<p>The Amazon S3 location of the most recent parallel data input file that was successfully imported into Amazon Translate. The location is returned as a presigned URL that has a 30-minute expiration.</p> <important> <p>Amazon Translate doesn't scan all input files for the risk of CSV injection attacks. </p> <p>CSV injection occurs when a .csv or .tsv file is altered so that a record contains malicious code. The record begins with a special character, such as =, +, -, or @. When the file is opened in a spreadsheet program, the program might interpret the record as a formula and run the code within it.</p> <p>Before you download an input file from Amazon S3, ensure that you recognize the file and trust its creator.</p> </important>",
        }),
      ]),
    ),
    AuxiliaryDataLocation: Type.Optional(
      Type.Intersect([
        ParallelDataDataLocationSchema,
        Type.Any({
          description:
            'The Amazon S3 location of a file that provides any errors or warnings that were produced by your input file. This file was created when Amazon Translate attempted to create a parallel data resource. The location is returned as a presigned URL to that has a 30-minute expiration.',
        }),
      ]),
    ),
    LatestUpdateAttemptAuxiliaryDataLocation: Type.Optional(
      Type.Intersect([
        ParallelDataDataLocationSchema,
        Type.Any({
          description:
            'The Amazon S3 location of a file that provides any errors or warnings that were produced by your input file. This file was created when Amazon Translate attempted to update a parallel data resource. The location is returned as a presigned URL to that has a 30-minute expiration.',
        }),
      ]),
    ),
  },
  { ref: 'GetParallelDataResponse' },
)

export type GetParallelDataResponse = Static<typeof GetParallelDataResponseSchema>

export const GetParallelDataRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the parallel data resource that is being retrieved.' }),
    ]),
  },
  { ref: 'GetParallelDataRequest' },
)

export type GetParallelDataRequest = Static<typeof GetParallelDataRequestSchema>

export const TerminologyArnSchema = Type.String({
  ref: 'TerminologyArn',
  minLength: 1,
  maxLength: 512,
})

export type TerminologyArn = Static<typeof TerminologyArnSchema>

export const DirectionalitySchema = Type.Union([Type.Literal('UNI'), Type.Literal('MULTI')], {
  ref: 'Directionality',
})

export type Directionality = Static<typeof DirectionalitySchema>

export const TerminologyDataFormatSchema = Type.Union(
  [Type.Literal('CSV'), Type.Literal('TMX'), Type.Literal('TSV')],
  { ref: 'TerminologyDataFormat' },
)

export type TerminologyDataFormat = Static<typeof TerminologyDataFormatSchema>

export const TerminologyPropertiesSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({ description: 'The name of the custom terminology.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The description of the custom terminology properties.' }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        TerminologyArnSchema,
        Type.Any({ description: ' The Amazon Resource Name (ARN) of the custom terminology. ' }),
      ]),
    ),
    SourceLanguageCode: Type.Optional(
      Type.Intersect([
        LanguageCodeStringSchema,
        Type.Any({
          description:
            'The language code for the source text of the translation request for which the custom terminology is being used.',
        }),
      ]),
    ),
    TargetLanguageCodes: Type.Optional(
      Type.Intersect([
        LanguageCodeStringListSchema,
        Type.Any({
          description:
            'The language codes for the target languages available with the custom terminology resource. All possible target languages are returned in array.',
        }),
      ]),
    ),
    EncryptionKey: Type.Optional(
      Type.Intersect([
        EncryptionKeySchema,
        Type.Any({ description: 'The encryption key for the custom terminology.' }),
      ]),
    ),
    SizeBytes: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The size of the file used when importing a custom terminology.' }),
      ]),
    ),
    TermCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The number of terms included in the custom terminology.' }),
      ]),
    ),
    CreatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The time at which the custom terminology was created, based on the timestamp.',
        }),
      ]),
    ),
    LastUpdatedAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The time at which the custom terminology was last update, based on the timestamp.',
        }),
      ]),
    ),
    Directionality: Type.Optional(
      Type.Intersect([
        DirectionalitySchema,
        Type.Any({
          description:
            '<p>The directionality of your terminology resource indicates whether it has one source language (uni-directional) or multiple (multi-directional). </p> <dl> <dt>UNI</dt> <dd> <p>The terminology resource has one source language (the first column in a CSV file), and all of its other languages are target languages.</p> </dd> <dt>MULTI</dt> <dd> <p>Any language in the terminology resource can be the source language.</p> </dd> </dl>',
        }),
      ]),
    ),
    Message: Type.Optional(
      Type.Intersect([
        UnboundedLengthStringSchema,
        Type.Any({
          description:
            'Additional information from Amazon Translate about the terminology resource.',
        }),
      ]),
    ),
    SkippedTermCount: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'The number of terms in the input file that Amazon Translate skipped when you created or updated the terminology resource.',
        }),
      ]),
    ),
    Format: Type.Optional(
      Type.Intersect([
        TerminologyDataFormatSchema,
        Type.Any({ description: 'The format of the custom terminology input file.' }),
      ]),
    ),
  },
  { ref: 'TerminologyProperties', description: 'The properties of the custom terminology.' },
)

export type TerminologyProperties = Static<typeof TerminologyPropertiesSchema>

export const TerminologyDataLocationSchema = Type.Object(
  {
    RepositoryType: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The repository type for the custom terminology data.' }),
    ]),
    Location: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "<p>The Amazon S3 location of the most recent custom terminology input file that was successfully imported into Amazon Translate. The location is returned as a presigned URL that has a 30-minute expiration .</p> <important> <p>Amazon Translate doesn't scan all input files for the risk of CSV injection attacks. </p> <p>CSV injection occurs when a .csv or .tsv file is altered so that a record contains malicious code. The record begins with a special character, such as =, +, -, or @. When the file is opened in a spreadsheet program, the program might interpret the record as a formula and run the code within it.</p> <p>Before you download an input file from Amazon S3, ensure that you recognize the file and trust its creator.</p> </important>",
      }),
    ]),
  },
  { ref: 'TerminologyDataLocation', description: 'The location of the custom terminology data.' },
)

export type TerminologyDataLocation = Static<typeof TerminologyDataLocationSchema>

export const GetTerminologyResponseSchema = Type.Object(
  {
    TerminologyProperties: Type.Optional(
      Type.Intersect([
        TerminologyPropertiesSchema,
        Type.Any({ description: 'The properties of the custom terminology being retrieved.' }),
      ]),
    ),
    TerminologyDataLocation: Type.Optional(
      Type.Intersect([
        TerminologyDataLocationSchema,
        Type.Any({
          description:
            "<p>The Amazon S3 location of the most recent custom terminology input file that was successfully imported into Amazon Translate. The location is returned as a presigned URL that has a 30-minute expiration.</p> <important> <p>Amazon Translate doesn't scan all input files for the risk of CSV injection attacks. </p> <p>CSV injection occurs when a .csv or .tsv file is altered so that a record contains malicious code. The record begins with a special character, such as =, +, -, or @. When the file is opened in a spreadsheet program, the program might interpret the record as a formula and run the code within it.</p> <p>Before you download an input file from Amazon S3, ensure that you recognize the file and trust its creator.</p> </important>",
        }),
      ]),
    ),
    AuxiliaryDataLocation: Type.Optional(
      Type.Intersect([
        TerminologyDataLocationSchema,
        Type.Any({
          description:
            'The Amazon S3 location of a file that provides any errors or warnings that were produced by your input file. This file was created when Amazon Translate attempted to create a terminology resource. The location is returned as a presigned URL to that has a 30-minute expiration.',
        }),
      ]),
    ),
  },
  { ref: 'GetTerminologyResponse' },
)

export type GetTerminologyResponse = Static<typeof GetTerminologyResponseSchema>

export const GetTerminologyRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the custom terminology being retrieved.' }),
    ]),
    TerminologyDataFormat: Type.Optional(
      Type.Intersect([
        TerminologyDataFormatSchema,
        Type.Any({
          description:
            "<p>The data format of the custom terminology being retrieved.</p> <p>If you don't specify this parameter, Amazon Translate returns a file with the same format as the file that was imported to create the terminology. </p> <p>If you specify this parameter when you retrieve a multi-directional terminology resource, you must specify the same format as the input file that was imported to create it. Otherwise, Amazon Translate throws an error.</p>",
        }),
      ]),
    ),
  },
  { ref: 'GetTerminologyRequest' },
)

export type GetTerminologyRequest = Static<typeof GetTerminologyRequestSchema>

export const ImportTerminologyResponseSchema = Type.Object(
  {
    TerminologyProperties: Type.Optional(
      Type.Intersect([
        TerminologyPropertiesSchema,
        Type.Any({ description: 'The properties of the custom terminology being imported.' }),
      ]),
    ),
    AuxiliaryDataLocation: Type.Optional(
      Type.Intersect([
        TerminologyDataLocationSchema,
        Type.Any({
          description:
            'The Amazon S3 location of a file that provides any errors or warnings that were produced by your input file. This file was created when Amazon Translate attempted to create a terminology resource. The location is returned as a presigned URL to that has a 30 minute expiration.',
        }),
      ]),
    ),
  },
  { ref: 'ImportTerminologyResponse' },
)

export type ImportTerminologyResponse = Static<typeof ImportTerminologyResponseSchema>

export const MergeStrategySchema = Type.Literal('OVERWRITE', { ref: 'MergeStrategy' })

export type MergeStrategy = Static<typeof MergeStrategySchema>

export const TerminologyFileSchema = Type.String({ ref: 'TerminologyFile', maxLength: 10485760 })

export type TerminologyFile = Static<typeof TerminologyFileSchema>

export const TerminologyDataSchema = Type.Object(
  {
    File: Type.Intersect([
      TerminologyFileSchema,
      Type.Any({
        description:
          'The file containing the custom terminology data. Your version of the AWS SDK performs a Base64-encoding on this field before sending a request to the AWS service. Users of the SDK should not perform Base64-encoding themselves.',
      }),
    ]),
    Format: Type.Intersect([
      TerminologyDataFormatSchema,
      Type.Any({ description: 'The data format of the custom terminology.' }),
    ]),
    Directionality: Type.Optional(
      Type.Intersect([
        DirectionalitySchema,
        Type.Any({
          description:
            '<p>The directionality of your terminology resource indicates whether it has one source language (uni-directional) or multiple (multi-directional).</p> <dl> <dt>UNI</dt> <dd> <p>The terminology resource has one source language (for example, the first column in a CSV file), and all of its other languages are target languages. </p> </dd> <dt>MULTI</dt> <dd> <p>Any language in the terminology resource can be the source language or a target language. A single multi-directional terminology resource can be used for jobs that translate different language pairs. For example, if the terminology contains English and Spanish terms, it can be used for jobs that translate English to Spanish and Spanish to English.</p> </dd> </dl> <p>When you create a custom terminology resource without specifying the directionality, it behaves as uni-directional terminology, although this parameter will have a null value.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'TerminologyData',
    description:
      'The data associated with the custom terminology. For information about the custom terminology file, see <a href="https://docs.aws.amazon.com/translate/latest/dg/creating-custom-terminology.html"> Creating a Custom Terminology</a>.',
  },
)

export type TerminologyData = Static<typeof TerminologyDataSchema>

export const ImportTerminologyRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the custom terminology being imported.' }),
    ]),
    MergeStrategy: Type.Intersect([
      MergeStrategySchema,
      Type.Any({
        description:
          'The merge strategy of the custom terminology being imported. Currently, only the OVERWRITE merge strategy is supported. In this case, the imported terminology will overwrite an existing terminology of the same name.',
      }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The description of the custom terminology being imported.' }),
      ]),
    ),
    TerminologyData: Type.Intersect([
      TerminologyDataSchema,
      Type.Any({ description: 'The terminology data for the custom terminology being imported.' }),
    ]),
    EncryptionKey: Type.Optional(
      Type.Intersect([
        EncryptionKeySchema,
        Type.Any({ description: 'The encryption key for the custom terminology being imported.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'Tags to be associated with this resource. A tag is a key-value pair that adds metadata to a resource. Each tag key for the resource must be unique. For more information, see <a href="https://docs.aws.amazon.com/translate/latest/dg/tagging.html"> Tagging your resources</a>.',
        }),
      ]),
    ),
  },
  { ref: 'ImportTerminologyRequest' },
)

export type ImportTerminologyRequest = Static<typeof ImportTerminologyRequestSchema>

export const LocalizedNameStringSchema = Type.String({
  ref: 'LocalizedNameString',
  minLength: 1,
  maxLength: 256,
})

export type LocalizedNameString = Static<typeof LocalizedNameStringSchema>

export const LanguageSchema = Type.Object(
  {
    LanguageName: Type.Intersect([
      LocalizedNameStringSchema,
      Type.Any({ description: 'Language name of the supported language.' }),
    ]),
    LanguageCode: Type.Intersect([
      LanguageCodeStringSchema,
      Type.Any({ description: 'Language code for the supported language.' }),
    ]),
  },
  { ref: 'Language', description: 'A supported language.' },
)

export type Language = Static<typeof LanguageSchema>

export const LanguagesListSchema = Type.Array(LanguageSchema, { ref: 'LanguagesList' })

export type LanguagesList = Static<typeof LanguagesListSchema>

export const DisplayLanguageCodeSchema = Type.Union(
  [
    Type.Literal('de'),
    Type.Literal('en'),
    Type.Literal('es'),
    Type.Literal('fr'),
    Type.Literal('it'),
    Type.Literal('ja'),
    Type.Literal('ko'),
    Type.Literal('pt'),
    Type.Literal('zh'),
    Type.Literal('zh-TW'),
  ],
  { ref: 'DisplayLanguageCode' },
)

export type DisplayLanguageCode = Static<typeof DisplayLanguageCodeSchema>

export const NextTokenSchema = Type.String({
  ref: 'NextToken',
  pattern: '\\p{ASCII}{0,8192}',
  maxLength: 8192,
})

export type NextToken = Static<typeof NextTokenSchema>

export const ListLanguagesResponseSchema = Type.Object(
  {
    Languages: Type.Optional(
      Type.Intersect([
        LanguagesListSchema,
        Type.Any({ description: 'The list of supported languages.' }),
      ]),
    ),
    DisplayLanguageCode: Type.Optional(
      Type.Intersect([
        DisplayLanguageCodeSchema,
        Type.Any({ description: 'The language code passed in with the request.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            ' If the response does not include all remaining results, use the NextToken in the next request to fetch the next group of supported languages.',
        }),
      ]),
    ),
  },
  { ref: 'ListLanguagesResponse' },
)

export type ListLanguagesResponse = Static<typeof ListLanguagesResponseSchema>

export const MaxResultsIntegerSchema = Type.Integer({
  ref: 'MaxResultsInteger',
  minimum: 1,
  maximum: 500,
})

export type MaxResultsInteger = Static<typeof MaxResultsIntegerSchema>

export const ListLanguagesRequestSchema = Type.Object(
  {
    DisplayLanguageCode: Type.Optional(
      Type.Intersect([
        DisplayLanguageCodeSchema,
        Type.Any({
          description:
            'The language code for the language to use to display the language names in the response. The language code is <code>en</code> by default. ',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'Include the NextToken value to fetch the next group of supported languages. ',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsIntegerSchema,
        Type.Any({ description: 'The maximum number of results to return in each response.' }),
      ]),
    ),
  },
  { ref: 'ListLanguagesRequest' },
)

export type ListLanguagesRequest = Static<typeof ListLanguagesRequestSchema>

export const UnsupportedDisplayLanguageCodeExceptionSchema = Type.Any({
  ref: 'UnsupportedDisplayLanguageCodeException',
})

export type UnsupportedDisplayLanguageCodeException = Static<
  typeof UnsupportedDisplayLanguageCodeExceptionSchema
>

export const ParallelDataPropertiesListSchema = Type.Array(ParallelDataPropertiesSchema, {
  ref: 'ParallelDataPropertiesList',
})

export type ParallelDataPropertiesList = Static<typeof ParallelDataPropertiesListSchema>

export const ListParallelDataResponseSchema = Type.Object(
  {
    ParallelDataPropertiesList: Type.Optional(
      Type.Intersect([
        ParallelDataPropertiesListSchema,
        Type.Any({
          description: 'The properties of the parallel data resources returned by this request.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null if there are no additional pages.',
        }),
      ]),
    ),
  },
  { ref: 'ListParallelDataResponse' },
)

export type ListParallelDataResponse = Static<typeof ListParallelDataResponseSchema>

export const ListParallelDataRequestSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A string that specifies the next page of results to return in a paginated response.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsIntegerSchema,
        Type.Any({
          description: 'The maximum number of parallel data resources returned for each request.',
        }),
      ]),
    ),
  },
  { ref: 'ListParallelDataRequest' },
)

export type ListParallelDataRequest = Static<typeof ListParallelDataRequestSchema>

export const ListTagsForResourceResponseSchema = Type.Object(
  {
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'Tags associated with the Amazon Translate resource being queried. A tag is a key-value pair that adds as a metadata to a resource used by Amazon Translate. For example, a tag with "Sales" as the key might be added to a resource to indicate its use by the sales department. ',
        }),
      ]),
    ),
  },
  { ref: 'ListTagsForResourceResponse' },
)

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const ResourceArnSchema = Type.String({ ref: 'ResourceArn', minLength: 1, maxLength: 512 })

export type ResourceArn = Static<typeof ResourceArnSchema>

export const ListTagsForResourceRequestSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      ResourceArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the given Amazon Translate resource you are querying. ',
      }),
    ]),
  },
  { ref: 'ListTagsForResourceRequest' },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const TerminologyPropertiesListSchema = Type.Array(TerminologyPropertiesSchema, {
  ref: 'TerminologyPropertiesList',
})

export type TerminologyPropertiesList = Static<typeof TerminologyPropertiesListSchema>

export const ListTerminologiesResponseSchema = Type.Object(
  {
    TerminologyPropertiesList: Type.Optional(
      Type.Intersect([
        TerminologyPropertiesListSchema,
        Type.Any({
          description:
            'The properties list of the custom terminologies returned on the list request.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            ' If the response to the ListTerminologies was truncated, the NextToken fetches the next group of custom terminologies.',
        }),
      ]),
    ),
  },
  { ref: 'ListTerminologiesResponse' },
)

export type ListTerminologiesResponse = Static<typeof ListTerminologiesResponseSchema>

export const ListTerminologiesRequestSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If the result of the request to ListTerminologies was truncated, include the NextToken to fetch the next group of custom terminologies. ',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsIntegerSchema,
        Type.Any({
          description: 'The maximum number of custom terminologies returned per list request.',
        }),
      ]),
    ),
  },
  { ref: 'ListTerminologiesRequest' },
)

export type ListTerminologiesRequest = Static<typeof ListTerminologiesRequestSchema>

export const TextTranslationJobPropertiesListSchema = Type.Array(
  TextTranslationJobPropertiesSchema,
  { ref: 'TextTranslationJobPropertiesList' },
)

export type TextTranslationJobPropertiesList = Static<typeof TextTranslationJobPropertiesListSchema>

export const ListTextTranslationJobsResponseSchema = Type.Object(
  {
    TextTranslationJobPropertiesList: Type.Optional(
      Type.Intersect([
        TextTranslationJobPropertiesListSchema,
        Type.Any({ description: 'A list containing the properties of each job that is returned.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token to use to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
        }),
      ]),
    ),
  },
  { ref: 'ListTextTranslationJobsResponse' },
)

export type ListTextTranslationJobsResponse = Static<typeof ListTextTranslationJobsResponseSchema>

export const TextTranslationJobFilterSchema = Type.Object(
  {
    JobName: Type.Optional(
      Type.Intersect([
        JobNameSchema,
        Type.Any({ description: 'Filters the list of jobs by name.' }),
      ]),
    ),
    JobStatus: Type.Optional(
      Type.Intersect([
        JobStatusSchema,
        Type.Any({ description: 'Filters the list of jobs based by job status.' }),
      ]),
    ),
    SubmittedBeforeTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'Filters the list of jobs based on the time that the job was submitted for processing and returns only the jobs submitted before the specified time. Jobs are returned in ascending order, oldest to newest.',
        }),
      ]),
    ),
    SubmittedAfterTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'Filters the list of jobs based on the time that the job was submitted for processing and returns only the jobs submitted after the specified time. Jobs are returned in descending order, newest to oldest.',
        }),
      ]),
    ),
  },
  {
    ref: 'TextTranslationJobFilter',
    description:
      'Provides information for filtering a list of translation jobs. For more information, see <a>ListTextTranslationJobs</a>.',
  },
)

export type TextTranslationJobFilter = Static<typeof TextTranslationJobFilterSchema>

export const ListTextTranslationJobsRequestSchema = Type.Object(
  {
    Filter: Type.Optional(
      Type.Intersect([
        TextTranslationJobFilterSchema,
        Type.Any({
          description:
            'The parameters that specify which batch translation jobs to retrieve. Filters include job name, job status, and submission time. You can only set one filter at a time.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({ description: 'The token to request the next page of results.' }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsIntegerSchema,
        Type.Any({
          description:
            'The maximum number of results to return in each page. The default value is 100.',
        }),
      ]),
    ),
  },
  { ref: 'ListTextTranslationJobsRequest' },
)

export type ListTextTranslationJobsRequest = Static<typeof ListTextTranslationJobsRequestSchema>

export const InvalidFilterExceptionSchema = Type.Any({ ref: 'InvalidFilterException' })

export type InvalidFilterException = Static<typeof InvalidFilterExceptionSchema>

export const StartTextTranslationJobResponseSchema = Type.Object(
  {
    JobId: Type.Optional(
      Type.Intersect([
        JobIdSchema,
        Type.Any({
          description:
            'The identifier generated for the job. To get the status of a job, use this ID with the <a>DescribeTextTranslationJob</a> operation.',
        }),
      ]),
    ),
    JobStatus: Type.Optional(
      Type.Intersect([
        JobStatusSchema,
        Type.Any({
          description:
            "<p>The status of the job. Possible values include:</p> <ul> <li> <p> <code>SUBMITTED</code> - The job has been received and is queued for processing.</p> </li> <li> <p> <code>IN_PROGRESS</code> - Amazon Translate is processing the job.</p> </li> <li> <p> <code>COMPLETED</code> - The job was successfully completed and the output is available.</p> </li> <li> <p> <code>COMPLETED_WITH_ERROR</code> - The job was completed with errors. The errors can be analyzed in the job's output.</p> </li> <li> <p> <code>FAILED</code> - The job did not complete. To get details, use the <a>DescribeTextTranslationJob</a> operation.</p> </li> <li> <p> <code>STOP_REQUESTED</code> - The user who started the job has requested that it be stopped.</p> </li> <li> <p> <code>STOPPED</code> - The job has been stopped.</p> </li> </ul>",
        }),
      ]),
    ),
  },
  { ref: 'StartTextTranslationJobResponse' },
)

export type StartTextTranslationJobResponse = Static<typeof StartTextTranslationJobResponseSchema>

export const StartTextTranslationJobRequestSchema = Type.Object(
  {
    JobName: Type.Optional(
      Type.Intersect([
        JobNameSchema,
        Type.Any({ description: 'The name of the batch translation job to be performed.' }),
      ]),
    ),
    InputDataConfig: Type.Intersect([
      InputDataConfigSchema,
      Type.Any({
        description:
          'Specifies the format and location of the input documents for the translation job.',
      }),
    ]),
    OutputDataConfig: Type.Intersect([
      OutputDataConfigSchema,
      Type.Any({ description: 'Specifies the S3 folder to which your job output will be saved. ' }),
    ]),
    DataAccessRoleArn: Type.Intersect([
      IamRoleArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of an AWS Identity Access and Management (IAM) role that grants Amazon Translate read access to your input data. For more information, see <a href="https://docs.aws.amazon.com/translate/latest/dg/identity-and-access-management.html">Identity and access management </a>.',
      }),
    ]),
    SourceLanguageCode: Type.Intersect([
      LanguageCodeStringSchema,
      Type.Any({
        description:
          'The language code of the input language. Specify the language if all input documents share the same language. If you don\'t know the language of the source files, or your input documents contains different source languages, select <code>auto</code>. Amazon Translate auto detects the source language for each input document. For a list of supported language codes, see <a href="https://docs.aws.amazon.com/translate/latest/dg/what-is-languages.html">Supported languages</a>.',
      }),
    ]),
    TargetLanguageCodes: Type.Intersect([
      TargetLanguageCodeStringListSchema,
      Type.Any({
        description:
          '<p>The target languages of the translation job. Enter up to 10 language codes. Each input file is translated into each target language.</p> <p>Each language code is 2 or 5 characters long. For a list of language codes, see <a href="https://docs.aws.amazon.com/translate/latest/dg/what-is-languages.html">Supported languages</a>.</p>',
      }),
    ]),
    TerminologyNames: Type.Optional(
      Type.Intersect([
        ResourceNameListSchema,
        Type.Any({
          description:
            '<p>The name of a custom terminology resource to add to the translation job. This resource lists examples source terms and the desired translation for each term.</p> <p>This parameter accepts only one custom terminology resource.</p> <p>If you specify multiple target languages for the job, translate uses the designated terminology for each requested target language that has an entry for the source term in the terminology file.</p> <p>For a list of available custom terminology resources, use the <a>ListTerminologies</a> operation.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/translate/latest/dg/how-custom-terminology.html">Custom terminology</a>.</p>',
        }),
      ]),
    ),
    ParallelDataNames: Type.Optional(
      Type.Intersect([
        ResourceNameListSchema,
        Type.Any({
          description:
            '<p>The name of a parallel data resource to add to the translation job. This resource consists of examples that show how you want segments of text to be translated. If you specify multiple target languages for the job, the parallel data file must include translations for all the target languages.</p> <p>When you add parallel data to a translation job, you create an <i>Active Custom Translation</i> job. </p> <p>This parameter accepts only one parallel data resource.</p> <note> <p>Active Custom Translation jobs are priced at a higher rate than other jobs that don\'t use parallel data. For more information, see <a href="http://aws.amazon.com/translate/pricing/">Amazon Translate pricing</a>.</p> </note> <p>For a list of available parallel data resources, use the <a>ListParallelData</a> operation.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/translate/latest/dg/customizing-translations-parallel-data.html"> Customizing your translations with parallel data</a>.</p>',
        }),
      ]),
    ),
    ClientToken: Type.Intersect([
      ClientTokenStringSchema,
      Type.Any({
        description:
          'A unique identifier for the request. This token is generated for you when using the Amazon Translate SDK.',
      }),
    ]),
    Settings: Type.Optional(
      Type.Intersect([
        TranslationSettingsSchema,
        Type.Any({
          description:
            'Settings to configure your translation output, including the option to set the formality level of the output text and the option to mask profane words and phrases.',
        }),
      ]),
    ),
  },
  { ref: 'StartTextTranslationJobRequest' },
)

export type StartTextTranslationJobRequest = Static<typeof StartTextTranslationJobRequestSchema>

export const UnsupportedLanguagePairExceptionSchema = Type.Any({
  ref: 'UnsupportedLanguagePairException',
})

export type UnsupportedLanguagePairException = Static<typeof UnsupportedLanguagePairExceptionSchema>

export const StopTextTranslationJobResponseSchema = Type.Object(
  {
    JobId: Type.Optional(
      Type.Intersect([
        JobIdSchema,
        Type.Any({ description: 'The job ID of the stopped batch translation job.' }),
      ]),
    ),
    JobStatus: Type.Optional(
      Type.Intersect([
        JobStatusSchema,
        Type.Any({
          description:
            "The status of the designated job. Upon successful completion, the job's status will be <code>STOPPED</code>.",
        }),
      ]),
    ),
  },
  { ref: 'StopTextTranslationJobResponse' },
)

export type StopTextTranslationJobResponse = Static<typeof StopTextTranslationJobResponseSchema>

export const StopTextTranslationJobRequestSchema = Type.Object(
  {
    JobId: Type.Intersect([
      JobIdSchema,
      Type.Any({ description: 'The job ID of the job to be stopped.' }),
    ]),
  },
  { ref: 'StopTextTranslationJobRequest' },
)

export type StopTextTranslationJobRequest = Static<typeof StopTextTranslationJobRequestSchema>

export const TagResourceResponseSchema = Type.Object({}, { ref: 'TagResourceResponse' })

export type TagResourceResponse = Static<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      ResourceArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the given Amazon Translate resource to which you want to associate the tags. ',
      }),
    ]),
    Tags: Type.Intersect([
      TagListSchema,
      Type.Any({
        description:
          'Tags being associated with a specific Amazon Translate resource. There can be a maximum of 50 tags (both existing and pending) associated with a specific resource.',
      }),
    ]),
  },
  { ref: 'TagResourceRequest' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const TranslatedDocumentContentSchema = Type.String({ ref: 'TranslatedDocumentContent' })

export type TranslatedDocumentContent = Static<typeof TranslatedDocumentContentSchema>

export const TranslatedDocumentSchema = Type.Object(
  {
    Content: Type.Intersect([
      TranslatedDocumentContentSchema,
      Type.Any({ description: 'The document containing the translated content.' }),
    ]),
  },
  { ref: 'TranslatedDocument', description: 'The translated content.' },
)

export type TranslatedDocument = Static<typeof TranslatedDocumentSchema>

export const TermSchema = Type.Object(
  {
    SourceText: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The source text of the term being translated by the custom terminology.',
        }),
      ]),
    ),
    TargetText: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The target text of the term being translated by the custom terminology.',
        }),
      ]),
    ),
  },
  { ref: 'Term', description: 'The term being translated by the custom terminology.' },
)

export type Term = Static<typeof TermSchema>

export const TermListSchema = Type.Array(TermSchema, { ref: 'TermList' })

export type TermList = Static<typeof TermListSchema>

export const AppliedTerminologySchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({
          description:
            'The name of the custom terminology applied to the input text by Amazon Translate for the translated text response.',
        }),
      ]),
    ),
    Terms: Type.Optional(
      Type.Intersect([
        TermListSchema,
        Type.Any({
          description:
            'The specific terms of the custom terminology applied to the input text by Amazon Translate for the translated text response. A maximum of 250 terms will be returned, and the specific terms applied will be the first 250 terms in the source text. ',
        }),
      ]),
    ),
  },
  {
    ref: 'AppliedTerminology',
    description:
      'The custom terminology applied to the input text by Amazon Translate for the translated text response. This is optional in the response and will only be present if you specified terminology input in the request. Currently, only one terminology can be applied per TranslateText request.',
  },
)

export type AppliedTerminology = Static<typeof AppliedTerminologySchema>

export const AppliedTerminologyListSchema = Type.Array(AppliedTerminologySchema, {
  ref: 'AppliedTerminologyList',
})

export type AppliedTerminologyList = Static<typeof AppliedTerminologyListSchema>

export const TranslateDocumentResponseSchema = Type.Object(
  {
    TranslatedDocument: Type.Intersect([
      TranslatedDocumentSchema,
      Type.Any({
        description:
          'The document containing the translated content. The document format matches the source document format.',
      }),
    ]),
    SourceLanguageCode: Type.Intersect([
      LanguageCodeStringSchema,
      Type.Any({ description: 'The language code of the source document.' }),
    ]),
    TargetLanguageCode: Type.Intersect([
      LanguageCodeStringSchema,
      Type.Any({ description: 'The language code of the translated document. ' }),
    ]),
    AppliedTerminologies: Type.Optional(
      Type.Intersect([
        AppliedTerminologyListSchema,
        Type.Any({
          description:
            'The names of the custom terminologies applied to the input text by Amazon Translate to produce the translated text document.',
        }),
      ]),
    ),
    AppliedSettings: Type.Optional(TranslationSettingsSchema),
  },
  { ref: 'TranslateDocumentResponse' },
)

export type TranslateDocumentResponse = Static<typeof TranslateDocumentResponseSchema>

export const DocumentContentSchema = Type.String({ ref: 'DocumentContent', maxLength: 102400 })

export type DocumentContent = Static<typeof DocumentContentSchema>

export const DocumentSchema = Type.Object(
  {
    Content: Type.Intersect([
      DocumentContentSchema,
      Type.Any({
        description:
          'The <code>Content</code>field type is Binary large object (blob). This object contains the document content converted into base64-encoded binary data. If you use one of the AWS SDKs, the SDK performs the Base64-encoding on this field before sending the request. ',
      }),
    ]),
    ContentType: Type.Intersect([
      ContentTypeSchema,
      Type.Any({
        description:
          '<p>Describes the format of the document. You can specify one of the following:</p> <ul> <li> <p> <code>text/html</code> - The input data consists of HTML content. Amazon Translate translates only the text in the HTML element.</p> </li> <li> <p> <code>text/plain</code> - The input data consists of unformatted text. Amazon Translate translates every character in the content. </p> </li> <li> <p> <code>application/vnd.openxmlformats-officedocument.wordprocessingml.document</code> - The input data consists of a Word document (.docx).</p> </li> </ul>',
      }),
    ]),
  },
  { ref: 'Document', description: 'The content and content type of a document.' },
)

export type Document = Static<typeof DocumentSchema>

export const TranslateDocumentRequestSchema = Type.Object(
  {
    Document: Type.Intersect([
      DocumentSchema,
      Type.Any({
        description:
          'The content and content type for the document to be translated. The document size must not exceed 100 KB.',
      }),
    ]),
    TerminologyNames: Type.Optional(
      Type.Intersect([
        ResourceNameListSchema,
        Type.Any({
          description:
            '<p>The name of a terminology list file to add to the translation job. This file provides source terms and the desired translation for each term. A terminology list can contain a maximum of 256 terms. You can use one custom terminology resource in your translation request.</p> <p>Use the <a>ListTerminologies</a> operation to get the available terminology lists.</p> <p>For more information about custom terminology lists, see <a href="https://docs.aws.amazon.com/translate/latest/dg/how-custom-terminology.html">Custom terminology</a>.</p>',
        }),
      ]),
    ),
    SourceLanguageCode: Type.Intersect([
      LanguageCodeStringSchema,
      Type.Any({
        description:
          'The language code for the language of the source text. Do not use <code>auto</code>, because <code>TranslateDocument</code> does not support language auto-detection. For a list of supported language codes, see <a href="https://docs.aws.amazon.com/translate/latest/dg/what-is-languages.html">Supported languages</a>.',
      }),
    ]),
    TargetLanguageCode: Type.Intersect([
      LanguageCodeStringSchema,
      Type.Any({
        description:
          'The language code requested for the translated document. For a list of supported language codes, see <a href="https://docs.aws.amazon.com/translate/latest/dg/what-is-languages.html">Supported languages</a>.',
      }),
    ]),
    Settings: Type.Optional(TranslationSettingsSchema),
  },
  { ref: 'TranslateDocumentRequest' },
)

export type TranslateDocumentRequest = Static<typeof TranslateDocumentRequestSchema>

export const ServiceUnavailableExceptionSchema = Type.Any({ ref: 'ServiceUnavailableException' })

export type ServiceUnavailableException = Static<typeof ServiceUnavailableExceptionSchema>

export const TranslatedTextStringSchema = Type.String({
  ref: 'TranslatedTextString',
  pattern: '[\\P{M}\\p{M}]{0,20000}',
  maxLength: 20000,
})

export type TranslatedTextString = Static<typeof TranslatedTextStringSchema>

export const TranslateTextResponseSchema = Type.Object(
  {
    TranslatedText: Type.Intersect([
      TranslatedTextStringSchema,
      Type.Any({ description: 'The translated text.' }),
    ]),
    SourceLanguageCode: Type.Intersect([
      LanguageCodeStringSchema,
      Type.Any({ description: 'The language code for the language of the source text.' }),
    ]),
    TargetLanguageCode: Type.Intersect([
      LanguageCodeStringSchema,
      Type.Any({ description: 'The language code for the language of the target text. ' }),
    ]),
    AppliedTerminologies: Type.Optional(
      Type.Intersect([
        AppliedTerminologyListSchema,
        Type.Any({
          description:
            'The names of the custom terminologies applied to the input text by Amazon Translate for the translated text response.',
        }),
      ]),
    ),
    AppliedSettings: Type.Optional(
      Type.Intersect([
        TranslationSettingsSchema,
        Type.Any({ description: 'Optional settings that modify the translation output.' }),
      ]),
    ),
  },
  { ref: 'TranslateTextResponse' },
)

export type TranslateTextResponse = Static<typeof TranslateTextResponseSchema>

export const BoundedLengthStringSchema = Type.String({
  ref: 'BoundedLengthString',
  pattern: '[\\P{M}\\p{M}]{1,10000}',
  minLength: 1,
  maxLength: 10000,
})

export type BoundedLengthString = Static<typeof BoundedLengthStringSchema>

export const TranslateTextRequestSchema = Type.Object(
  {
    Text: Type.Intersect([
      BoundedLengthStringSchema,
      Type.Any({
        description:
          'The text to translate. The text string can be a maximum of 10,000 bytes long. Depending on your character set, this may be fewer than 10,000 characters.',
      }),
    ]),
    TerminologyNames: Type.Optional(
      Type.Intersect([
        ResourceNameListSchema,
        Type.Any({
          description:
            '<p>The name of a terminology list file to add to the translation job. This file provides source terms and the desired translation for each term. A terminology list can contain a maximum of 256 terms. You can use one custom terminology resource in your translation request.</p> <p>Use the <a>ListTerminologies</a> operation to get the available terminology lists.</p> <p>For more information about custom terminology lists, see <a href="https://docs.aws.amazon.com/translate/latest/dg/how-custom-terminology.html">Custom terminology</a>.</p>',
        }),
      ]),
    ),
    SourceLanguageCode: Type.Intersect([
      LanguageCodeStringSchema,
      Type.Any({
        description:
          '<p>The language code for the language of the source text. For a list of language codes, see <a href="https://docs.aws.amazon.com/translate/latest/dg/what-is-languages.html">Supported languages</a>.</p> <p>To have Amazon Translate determine the source language of your text, you can specify <code>auto</code> in the <code>SourceLanguageCode</code> field. If you specify <code>auto</code>, Amazon Translate will call <a href="https://docs.aws.amazon.com/comprehend/latest/dg/comprehend-general.html">Amazon Comprehend</a> to determine the source language.</p> <note> <p>If you specify <code>auto</code>, you must send the <code>TranslateText</code> request in a region that supports Amazon Comprehend. Otherwise, the request returns an error indicating that autodetect is not supported. </p> </note>',
      }),
    ]),
    TargetLanguageCode: Type.Intersect([
      LanguageCodeStringSchema,
      Type.Any({
        description:
          'The language code requested for the language of the target text. For a list of language codes, see <a href="https://docs.aws.amazon.com/translate/latest/dg/what-is-languages.html">Supported languages</a>.',
      }),
    ]),
    Settings: Type.Optional(
      Type.Intersect([
        TranslationSettingsSchema,
        Type.Any({
          description:
            'Settings to configure your translation output, including the option to set the formality level of the output text and the option to mask profane words and phrases.',
        }),
      ]),
    ),
  },
  { ref: 'TranslateTextRequest' },
)

export type TranslateTextRequest = Static<typeof TranslateTextRequestSchema>

export const TextSizeLimitExceededExceptionSchema = Type.Any({
  ref: 'TextSizeLimitExceededException',
})

export type TextSizeLimitExceededException = Static<typeof TextSizeLimitExceededExceptionSchema>

export const DetectedLanguageLowConfidenceExceptionSchema = Type.Any({
  ref: 'DetectedLanguageLowConfidenceException',
})

export type DetectedLanguageLowConfidenceException = Static<
  typeof DetectedLanguageLowConfidenceExceptionSchema
>

export const UntagResourceResponseSchema = Type.Object({}, { ref: 'UntagResourceResponse' })

export type UntagResourceResponse = Static<typeof UntagResourceResponseSchema>

export const TagKeyListSchema = Type.Array(TagKeySchema, {
  ref: 'TagKeyList',
  minItems: 0,
  maxItems: 200,
})

export type TagKeyList = Static<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      ResourceArnSchema,
      Type.Any({
        description:
          ' The Amazon Resource Name (ARN) of the given Amazon Translate resource from which you want to remove the tags. ',
      }),
    ]),
    TagKeys: Type.Intersect([
      TagKeyListSchema,
      Type.Any({
        description:
          'The initial part of a key-value pair that forms a tag being removed from a given resource. Keys must be unique and cannot be duplicated for a particular resource. ',
      }),
    ]),
  },
  { ref: 'UntagResourceRequest' },
)

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdateParallelDataResponseSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        ResourceNameSchema,
        Type.Any({ description: 'The name of the parallel data resource being updated.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        ParallelDataStatusSchema,
        Type.Any({
          description:
            'The status of the parallel data resource that you are attempting to update. Your update request is accepted only if this status is either <code>ACTIVE</code> or <code>FAILED</code>.',
        }),
      ]),
    ),
    LatestUpdateAttemptStatus: Type.Optional(
      Type.Intersect([
        ParallelDataStatusSchema,
        Type.Any({
          description:
            'The status of the parallel data update attempt. When the updated parallel data resource is ready for you to use, the status is <code>ACTIVE</code>.',
        }),
      ]),
    ),
    LatestUpdateAttemptAt: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time that the most recent update was attempted.' }),
      ]),
    ),
  },
  { ref: 'UpdateParallelDataResponse' },
)

export type UpdateParallelDataResponse = Static<typeof UpdateParallelDataResponseSchema>

export const UpdateParallelDataRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      ResourceNameSchema,
      Type.Any({ description: 'The name of the parallel data resource being updated.' }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({
          description: 'A custom description for the parallel data resource in Amazon Translate.',
        }),
      ]),
    ),
    ParallelDataConfig: Type.Intersect([
      ParallelDataConfigSchema,
      Type.Any({
        description: 'Specifies the format and S3 location of the parallel data input file.',
      }),
    ]),
    ClientToken: Type.Intersect([
      ClientTokenStringSchema,
      Type.Any({
        description:
          'A unique identifier for the request. This token is automatically generated when you use Amazon Translate through an AWS SDK.',
      }),
    ]),
  },
  { ref: 'UpdateParallelDataRequest' },
)

export type UpdateParallelDataRequest = Static<typeof UpdateParallelDataRequestSchema>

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
