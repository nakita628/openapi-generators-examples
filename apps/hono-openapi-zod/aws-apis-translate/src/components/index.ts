import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const ResourceNameSchema = z
  .string()
  .regex(/^([A-Za-z0-9-]_?)+$/)
  .min(1)
  .max(256)
  .meta({ ref: 'ResourceName' })

export type ResourceName = z.infer<typeof ResourceNameSchema>

export const ParallelDataStatusSchema = z
  .enum(['CREATING', 'UPDATING', 'ACTIVE', 'DELETING', 'FAILED'])
  .meta({ ref: 'ParallelDataStatus' })

export type ParallelDataStatus = z.infer<typeof ParallelDataStatusSchema>

export const CreateParallelDataResponseSchema = z
  .object({
    Name: z
      .intersection(
        ResourceNameSchema,
        z
          .any()
          .meta({
            description: 'The custom name that you assigned to the parallel data resource.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        ParallelDataStatusSchema,
        z
          .any()
          .meta({
            description:
              'The status of the parallel data resource. When the resource is ready for you to use, the status is <code>ACTIVE</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateParallelDataResponse' })

export type CreateParallelDataResponse = z.infer<typeof CreateParallelDataResponseSchema>

export const DescriptionSchema = z
  .string()
  .regex(/[\P{M}\p{M}]{0,256}/u)
  .max(256)
  .meta({ ref: 'Description' })

export type Description = z.infer<typeof DescriptionSchema>

export const S3UriSchema = z
  .string()
  .regex(/s3:\/\/[a-z0-9][\.\-a-z0-9]{1,61}[a-z0-9](\/.*)?/)
  .max(1024)
  .meta({ ref: 'S3Uri' })

export type S3Uri = z.infer<typeof S3UriSchema>

export const ParallelDataFormatSchema = z
  .enum(['TSV', 'CSV', 'TMX'])
  .meta({ ref: 'ParallelDataFormat' })

export type ParallelDataFormat = z.infer<typeof ParallelDataFormatSchema>

export const ParallelDataConfigSchema = z
  .object({
    S3Uri: z.intersection(
      S3UriSchema,
      z
        .any()
        .meta({
          description:
            'The URI of the Amazon S3 folder that contains the parallel data input file. The folder must be in the same Region as the API endpoint you are calling.',
        }),
    ),
    Format: z.intersection(
      ParallelDataFormatSchema,
      z.any().meta({ description: 'The format of the parallel data input file.' }),
    ),
  })
  .meta({ description: 'Specifies the format and S3 location of the parallel data input file.' })
  .meta({ ref: 'ParallelDataConfig' })

export type ParallelDataConfig = z.infer<typeof ParallelDataConfigSchema>

export const EncryptionKeyTypeSchema = z.literal('KMS').meta({ ref: 'EncryptionKeyType' })

export type EncryptionKeyType = z.infer<typeof EncryptionKeyTypeSchema>

export const EncryptionKeyIDSchema = z
  .string()
  .regex(
    /(arn:aws((-us-gov)|(-iso)|(-iso-b)|(-cn))?:kms:)?([a-z]{2}-[a-z]+(-[a-z]+)?-\d:)?(\d{12}:)?(((key\/)?[a-zA-Z0-9-_]+)|(alias\/[a-zA-Z0-9:\/_-]+))/,
  )
  .min(1)
  .max(400)
  .meta({ ref: 'EncryptionKeyID' })

export type EncryptionKeyID = z.infer<typeof EncryptionKeyIDSchema>

export const EncryptionKeySchema = z
  .object({
    Type: z.intersection(
      EncryptionKeyTypeSchema,
      z
        .any()
        .meta({
          description:
            'The type of encryption key used by Amazon Translate to encrypt this object.',
        }),
    ),
    Id: z.intersection(
      EncryptionKeyIDSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the encryption key being used to encrypt this object.',
        }),
    ),
  })
  .meta({ description: 'The encryption key used to encrypt this object.' })
  .meta({ ref: 'EncryptionKey' })

export type EncryptionKey = z.infer<typeof EncryptionKeySchema>

export const ClientTokenStringSchema = z
  .string()
  .regex(/^[a-zA-Z0-9-]+$/)
  .min(1)
  .max(64)
  .meta({ ref: 'ClientTokenString' })

export type ClientTokenString = z.infer<typeof ClientTokenStringSchema>

export const TagKeySchema = z.string().min(1).max(128).meta({ ref: 'TagKey' })

export type TagKey = z.infer<typeof TagKeySchema>

export const TagValueSchema = z.string().min(0).max(256).meta({ ref: 'TagValue' })

export type TagValue = z.infer<typeof TagValueSchema>

export const TagSchema = z
  .object({
    Key: z.intersection(
      TagKeySchema,
      z
        .any()
        .meta({
          description:
            'The initial part of a key-value pair that forms a tag associated with a given resource. ',
        }),
    ),
    Value: z.intersection(
      TagValueSchema,
      z
        .any()
        .meta({
          description:
            ' The second part of a key-value pair that forms a tag associated with a given resource.',
        }),
    ),
  })
  .meta({
    description:
      'A key-value pair that adds as a metadata to a resource used by Amazon Translate. ',
  })
  .meta({ ref: 'Tag' })

export type Tag = z.infer<typeof TagSchema>

export const TagListSchema = z.array(TagSchema).min(0).max(200).meta({ ref: 'TagList' })

export type TagList = z.infer<typeof TagListSchema>

export const CreateParallelDataRequestSchema = z
  .object({
    Name: z.intersection(
      ResourceNameSchema,
      z
        .any()
        .meta({
          description:
            'A custom name for the parallel data resource in Amazon Translate. You must assign a name that is unique in the account and region.',
        }),
    ),
    Description: z
      .intersection(
        DescriptionSchema,
        z
          .any()
          .meta({
            description: 'A custom description for the parallel data resource in Amazon Translate.',
          }),
      )
      .exactOptional(),
    ParallelDataConfig: z.intersection(
      ParallelDataConfigSchema,
      z
        .any()
        .meta({
          description: 'Specifies the format and S3 location of the parallel data input file.',
        }),
    ),
    EncryptionKey: EncryptionKeySchema.exactOptional(),
    ClientToken: z.intersection(
      ClientTokenStringSchema,
      z
        .any()
        .meta({
          description:
            'A unique identifier for the request. This token is automatically generated when you use Amazon Translate through an AWS SDK.',
        }),
    ),
    Tags: z
      .intersection(
        TagListSchema,
        z
          .any()
          .meta({
            description:
              'Tags to be associated with this resource. A tag is a key-value pair that adds metadata to a resource. Each tag key for the resource must be unique. For more information, see <a href="https://docs.aws.amazon.com/translate/latest/dg/tagging.html"> Tagging your resources</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateParallelDataRequest' })

export type CreateParallelDataRequest = z.infer<typeof CreateParallelDataRequestSchema>

export const InvalidParameterValueExceptionSchema = z
  .any()
  .meta({ ref: 'InvalidParameterValueException' })

export type InvalidParameterValueException = z.infer<typeof InvalidParameterValueExceptionSchema>

export const InvalidRequestExceptionSchema = z.any().meta({ ref: 'InvalidRequestException' })

export type InvalidRequestException = z.infer<typeof InvalidRequestExceptionSchema>

export const LimitExceededExceptionSchema = z.any().meta({ ref: 'LimitExceededException' })

export type LimitExceededException = z.infer<typeof LimitExceededExceptionSchema>

export const TooManyRequestsExceptionSchema = z.any().meta({ ref: 'TooManyRequestsException' })

export type TooManyRequestsException = z.infer<typeof TooManyRequestsExceptionSchema>

export const TooManyTagsExceptionSchema = z.any().meta({ ref: 'TooManyTagsException' })

export type TooManyTagsException = z.infer<typeof TooManyTagsExceptionSchema>

export const ConflictExceptionSchema = z.any().meta({ ref: 'ConflictException' })

export type ConflictException = z.infer<typeof ConflictExceptionSchema>

export const ConcurrentModificationExceptionSchema = z
  .any()
  .meta({ ref: 'ConcurrentModificationException' })

export type ConcurrentModificationException = z.infer<typeof ConcurrentModificationExceptionSchema>

export const InternalServerExceptionSchema = z.any().meta({ ref: 'InternalServerException' })

export type InternalServerException = z.infer<typeof InternalServerExceptionSchema>

export const DeleteParallelDataResponseSchema = z
  .object({
    Name: z
      .intersection(
        ResourceNameSchema,
        z
          .any()
          .meta({ description: 'The name of the parallel data resource that is being deleted.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        ParallelDataStatusSchema,
        z.any().meta({ description: 'The status of the parallel data deletion.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DeleteParallelDataResponse' })

export type DeleteParallelDataResponse = z.infer<typeof DeleteParallelDataResponseSchema>

export const DeleteParallelDataRequestSchema = z
  .object({
    Name: z.intersection(
      ResourceNameSchema,
      z
        .any()
        .meta({ description: 'The name of the parallel data resource that is being deleted.' }),
    ),
  })
  .meta({ ref: 'DeleteParallelDataRequest' })

export type DeleteParallelDataRequest = z.infer<typeof DeleteParallelDataRequestSchema>

export const ResourceNotFoundExceptionSchema = z.any().meta({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const DeleteTerminologyRequestSchema = z
  .object({
    Name: z.intersection(
      ResourceNameSchema,
      z.any().meta({ description: 'The name of the custom terminology being deleted. ' }),
    ),
  })
  .meta({ ref: 'DeleteTerminologyRequest' })

export type DeleteTerminologyRequest = z.infer<typeof DeleteTerminologyRequestSchema>

export const JobIdSchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-%@]*)$/u)
  .min(1)
  .max(32)
  .meta({ ref: 'JobId' })

export type JobId = z.infer<typeof JobIdSchema>

export const JobNameSchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-%@]*)$/u)
  .min(1)
  .max(256)
  .meta({ ref: 'JobName' })

export type JobName = z.infer<typeof JobNameSchema>

export const JobStatusSchema = z
  .enum([
    'SUBMITTED',
    'IN_PROGRESS',
    'COMPLETED',
    'COMPLETED_WITH_ERROR',
    'FAILED',
    'STOP_REQUESTED',
    'STOPPED',
  ])
  .meta({ ref: 'JobStatus' })

export type JobStatus = z.infer<typeof JobStatusSchema>

export const IntegerSchema = z.int().meta({ ref: 'Integer' })

export type Integer = z.infer<typeof IntegerSchema>

export const JobDetailsSchema = z
  .object({
    TranslatedDocumentsCount: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description: 'The number of documents successfully processed during a translation job.',
          }),
      )
      .exactOptional(),
    DocumentsWithErrorsCount: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The number of documents that could not be processed during a translation job.',
          }),
      )
      .exactOptional(),
    InputDocumentsCount: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({ description: 'The number of documents used as input in a translation job.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The number of documents successfully and unsuccessfully processed during a translation job.',
  })
  .meta({ ref: 'JobDetails' })

export type JobDetails = z.infer<typeof JobDetailsSchema>

export const LanguageCodeStringSchema = z.string().min(2).max(5).meta({ ref: 'LanguageCodeString' })

export type LanguageCodeString = z.infer<typeof LanguageCodeStringSchema>

export const TargetLanguageCodeStringListSchema = z
  .array(LanguageCodeStringSchema)
  .min(1)
  .meta({ ref: 'TargetLanguageCodeStringList' })

export type TargetLanguageCodeStringList = z.infer<typeof TargetLanguageCodeStringListSchema>

export const ResourceNameListSchema = z.array(ResourceNameSchema).meta({ ref: 'ResourceNameList' })

export type ResourceNameList = z.infer<typeof ResourceNameListSchema>

export const UnboundedLengthStringSchema = z.string().meta({ ref: 'UnboundedLengthString' })

export type UnboundedLengthString = z.infer<typeof UnboundedLengthStringSchema>

export const TimestampSchema = z.iso.datetime({ offset: true }).meta({ ref: 'Timestamp' })

export type Timestamp = z.infer<typeof TimestampSchema>

export const ContentTypeSchema = z
  .string()
  .regex(/^[-\w.]+\/[-\w.+]+$/)
  .max(256)
  .meta({ ref: 'ContentType' })

export type ContentType = z.infer<typeof ContentTypeSchema>

export const InputDataConfigSchema = z
  .object({
    S3Uri: z.intersection(
      S3UriSchema,
      z
        .any()
        .meta({
          description:
            'The URI of the AWS S3 folder that contains the input files. Amazon Translate translates all the files in the folder and all its sub-folders. The folder must be in the same Region as the API endpoint you are calling.',
        }),
    ),
    ContentType: z.intersection(
      ContentTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>Describes the format of the data that you submit to Amazon Translate as input. You can specify one of the following multipurpose internet mail extension (MIME) types:</p> <ul> <li> <p> <code>text/html</code>: The input data consists of one or more HTML files. Amazon Translate translates only the text that resides in the <code>html</code> element in each file.</p> </li> <li> <p> <code>text/plain</code>: The input data consists of one or more unformatted text files. Amazon Translate translates every character in this type of input.</p> </li> <li> <p> <code>application/vnd.openxmlformats-officedocument.wordprocessingml.document</code>: The input data consists of one or more Word documents (.docx).</p> </li> <li> <p> <code>application/vnd.openxmlformats-officedocument.presentationml.presentation</code>: The input data consists of one or more PowerPoint Presentation files (.pptx).</p> </li> <li> <p> <code>application/vnd.openxmlformats-officedocument.spreadsheetml.sheet</code>: The input data consists of one or more Excel Workbook files (.xlsx).</p> </li> <li> <p> <code>application/x-xliff+xml</code>: The input data consists of one or more XML Localization Interchange File Format (XLIFF) files (.xlf). Amazon Translate supports only XLIFF version 1.2.</p> </li> </ul> <important> <p>If you structure your input data as HTML, ensure that you set this parameter to <code>text/html</code>. By doing so, you cut costs by limiting the translation to the contents of the <code>html</code> element in each file. Otherwise, if you set this parameter to <code>text/plain</code>, your costs will cover the translation of every character.</p> </important>',
        }),
    ),
  })
  .meta({
    description: 'The input configuration properties for requesting a batch translation job.',
  })
  .meta({ ref: 'InputDataConfig' })

export type InputDataConfig = z.infer<typeof InputDataConfigSchema>

export const OutputDataConfigSchema = z
  .object({
    S3Uri: z.intersection(
      S3UriSchema,
      z
        .any()
        .meta({
          description:
            "The URI of the S3 folder that contains a translation job's output file. The folder must be in the same Region as the API endpoint that you are calling.",
        }),
    ),
    EncryptionKey: EncryptionKeySchema.exactOptional(),
  })
  .meta({ description: 'The output configuration properties for a batch translation job.' })
  .meta({ ref: 'OutputDataConfig' })

export type OutputDataConfig = z.infer<typeof OutputDataConfigSchema>

export const IamRoleArnSchema = z
  .string()
  .regex(/arn:aws(-[^:]+)?:iam::[0-9]{12}:role\/.+/)
  .min(20)
  .max(2048)
  .meta({ ref: 'IamRoleArn' })

export type IamRoleArn = z.infer<typeof IamRoleArnSchema>

export const FormalitySchema = z.enum(['FORMAL', 'INFORMAL']).meta({ ref: 'Formality' })

export type Formality = z.infer<typeof FormalitySchema>

export const ProfanitySchema = z.literal('MASK').meta({ ref: 'Profanity' })

export type Profanity = z.infer<typeof ProfanitySchema>

export const TranslationSettingsSchema = z
  .object({
    Formality: z
      .intersection(
        FormalitySchema,
        z
          .any()
          .meta({
            description:
              '<p>You can optionally specify the desired level of formality for translations to supported target languages. The formality setting controls the level of formal language usage (also known as <a href="https://en.wikipedia.org/wiki/Register_(sociolinguistics)">register</a>) in the translation output. You can set the value to informal or formal. If you don\'t specify a value for formality, or if the target language doesn\'t support formality, the translation will ignore the formality setting.</p> <p> If you specify multiple target languages for the job, translate ignores the formality setting for any unsupported target language.</p> <p>For a list of target languages that support formality, see <a href="https://docs.aws.amazon.com/translate/latest/dg/customizing-translations-formality.html#customizing-translations-formality-languages">Supported languages</a> in the Amazon Translate Developer Guide.</p>',
          }),
      )
      .exactOptional(),
    Profanity: z
      .intersection(
        ProfanitySchema,
        z
          .any()
          .meta({
            description:
              "<p>Enable the profanity setting if you want Amazon Translate to mask profane words and phrases in your translation output.</p> <p>To mask profane words and phrases, Amazon Translate replaces them with the grawlix string “?$#@$“. This 5-character sequence is used for each profane word or phrase, regardless of the length or number of words.</p> <p>Amazon Translate doesn't detect profanity in all of its supported languages. For languages that don't support profanity detection, see <a href=\"https://docs.aws.amazon.com/translate/latest/dg/customizing-translations-profanity.html#customizing-translations-profanity-languages\">Unsupported languages</a> in the Amazon Translate Developer Guide.</p> <p>If you specify multiple target languages for the job, all the target languages must support profanity masking. If any of the target languages don't support profanity masking, the translation job won't mask profanity for any target language.</p>",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Settings to configure your translation output, including the option to set the formality level of the output text and the option to mask profane words and phrases.',
  })
  .meta({ ref: 'TranslationSettings' })

export type TranslationSettings = z.infer<typeof TranslationSettingsSchema>

export const TextTranslationJobPropertiesSchema = z
  .object({
    JobId: z
      .intersection(JobIdSchema, z.any().meta({ description: 'The ID of the translation job.' }))
      .exactOptional(),
    JobName: z
      .intersection(
        JobNameSchema,
        z.any().meta({ description: 'The user-defined name of the translation job.' }),
      )
      .exactOptional(),
    JobStatus: z
      .intersection(
        JobStatusSchema,
        z.any().meta({ description: 'The status of the translation job.' }),
      )
      .exactOptional(),
    JobDetails: z
      .intersection(
        JobDetailsSchema,
        z
          .any()
          .meta({
            description:
              'The number of documents successfully and unsuccessfully processed during the translation job.',
          }),
      )
      .exactOptional(),
    SourceLanguageCode: z
      .intersection(
        LanguageCodeStringSchema,
        z
          .any()
          .meta({
            description:
              'The language code of the language of the source text. The language must be a language supported by Amazon Translate.',
          }),
      )
      .exactOptional(),
    TargetLanguageCodes: z
      .intersection(
        TargetLanguageCodeStringListSchema,
        z
          .any()
          .meta({
            description:
              'The language code of the language of the target text. The language must be a language supported by Amazon Translate.',
          }),
      )
      .exactOptional(),
    TerminologyNames: z
      .intersection(
        ResourceNameListSchema,
        z
          .any()
          .meta({
            description:
              'A list containing the names of the terminologies applied to a translation job. Only one terminology can be applied per <a>StartTextTranslationJob</a> request at this time.',
          }),
      )
      .exactOptional(),
    ParallelDataNames: z
      .intersection(
        ResourceNameListSchema,
        z
          .any()
          .meta({
            description:
              'A list containing the names of the parallel data resources applied to the translation job.',
          }),
      )
      .exactOptional(),
    Message: z
      .intersection(
        UnboundedLengthStringSchema,
        z
          .any()
          .meta({
            description:
              'An explanation of any errors that may have occurred during the translation job.',
          }),
      )
      .exactOptional(),
    SubmittedTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time at which the translation job was submitted.' }),
      )
      .exactOptional(),
    EndTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time at which the translation job ended.' }),
      )
      .exactOptional(),
    InputDataConfig: z
      .intersection(
        InputDataConfigSchema,
        z
          .any()
          .meta({
            description:
              'The input configuration properties that were specified when the job was requested.',
          }),
      )
      .exactOptional(),
    OutputDataConfig: z
      .intersection(
        OutputDataConfigSchema,
        z
          .any()
          .meta({
            description:
              'The output configuration properties that were specified when the job was requested.',
          }),
      )
      .exactOptional(),
    DataAccessRoleArn: z
      .intersection(
        IamRoleArnSchema,
        z
          .any()
          .meta({
            description:
              "The Amazon Resource Name (ARN) of an AWS Identity Access and Management (IAM) role that granted Amazon Translate read access to the job's input data.",
          }),
      )
      .exactOptional(),
    Settings: z
      .intersection(
        TranslationSettingsSchema,
        z.any().meta({ description: 'Settings that modify the translation output.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Provides information about a translation job.' })
  .meta({ ref: 'TextTranslationJobProperties' })

export type TextTranslationJobProperties = z.infer<typeof TextTranslationJobPropertiesSchema>

export const DescribeTextTranslationJobResponseSchema = z
  .object({
    TextTranslationJobProperties: z
      .intersection(
        TextTranslationJobPropertiesSchema,
        z
          .any()
          .meta({
            description:
              'An object that contains the properties associated with an asynchronous batch translation job.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeTextTranslationJobResponse' })

export type DescribeTextTranslationJobResponse = z.infer<
  typeof DescribeTextTranslationJobResponseSchema
>

export const DescribeTextTranslationJobRequestSchema = z
  .object({
    JobId: z.intersection(
      JobIdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier that Amazon Translate generated for the job. The <a>StartTextTranslationJob</a> operation returns this identifier in its response.',
        }),
    ),
  })
  .meta({ ref: 'DescribeTextTranslationJobRequest' })

export type DescribeTextTranslationJobRequest = z.infer<
  typeof DescribeTextTranslationJobRequestSchema
>

export const ParallelDataArnSchema = z.string().min(1).max(512).meta({ ref: 'ParallelDataArn' })

export type ParallelDataArn = z.infer<typeof ParallelDataArnSchema>

export const LanguageCodeStringListSchema = z
  .array(LanguageCodeStringSchema)
  .meta({ ref: 'LanguageCodeStringList' })

export type LanguageCodeStringList = z.infer<typeof LanguageCodeStringListSchema>

export const LongSchema = z.int().meta({ ref: 'Long' })

export type Long = z.infer<typeof LongSchema>

export const ParallelDataPropertiesSchema = z
  .object({
    Name: z
      .intersection(
        ResourceNameSchema,
        z.any().meta({ description: 'The custom name assigned to the parallel data resource.' }),
      )
      .exactOptional(),
    Arn: z
      .intersection(
        ParallelDataArnSchema,
        z
          .any()
          .meta({ description: 'The Amazon Resource Name (ARN) of the parallel data resource.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'The description assigned to the parallel data resource.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        ParallelDataStatusSchema,
        z
          .any()
          .meta({
            description:
              'The status of the parallel data resource. When the parallel data is ready for you to use, the status is <code>ACTIVE</code>.',
          }),
      )
      .exactOptional(),
    SourceLanguageCode: z
      .intersection(
        LanguageCodeStringSchema,
        z
          .any()
          .meta({
            description: 'The source language of the translations in the parallel data file.',
          }),
      )
      .exactOptional(),
    TargetLanguageCodes: z
      .intersection(
        LanguageCodeStringListSchema,
        z
          .any()
          .meta({
            description:
              'The language codes for the target languages available in the parallel data file. All possible target languages are returned as an array.',
          }),
      )
      .exactOptional(),
    ParallelDataConfig: z
      .intersection(
        ParallelDataConfigSchema,
        z
          .any()
          .meta({
            description: 'Specifies the format and S3 location of the parallel data input file.',
          }),
      )
      .exactOptional(),
    Message: z
      .intersection(
        UnboundedLengthStringSchema,
        z
          .any()
          .meta({
            description:
              'Additional information from Amazon Translate about the parallel data resource. ',
          }),
      )
      .exactOptional(),
    ImportedDataSize: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              'The number of UTF-8 characters that Amazon Translate imported from the parallel data input file. This number includes only the characters in your translation examples. It does not include characters that are used to format your file. For example, if you provided a Translation Memory Exchange (.tmx) file, this number does not include the tags.',
          }),
      )
      .exactOptional(),
    ImportedRecordCount: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              'The number of records successfully imported from the parallel data input file.',
          }),
      )
      .exactOptional(),
    FailedRecordCount: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              'The number of records unsuccessfully imported from the parallel data input file.',
          }),
      )
      .exactOptional(),
    SkippedRecordCount: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              'The number of items in the input file that Amazon Translate skipped when you created or updated the parallel data resource. For example, Amazon Translate skips empty records, empty target texts, and empty lines.',
          }),
      )
      .exactOptional(),
    EncryptionKey: EncryptionKeySchema.exactOptional(),
    CreatedAt: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time at which the parallel data resource was created.' }),
      )
      .exactOptional(),
    LastUpdatedAt: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({ description: 'The time at which the parallel data resource was last updated.' }),
      )
      .exactOptional(),
    LatestUpdateAttemptStatus: z
      .intersection(
        ParallelDataStatusSchema,
        z
          .any()
          .meta({
            description:
              'The status of the most recent update attempt for the parallel data resource.',
          }),
      )
      .exactOptional(),
    LatestUpdateAttemptAt: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time that the most recent update was attempted.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The properties of a parallel data resource.' })
  .meta({ ref: 'ParallelDataProperties' })

export type ParallelDataProperties = z.infer<typeof ParallelDataPropertiesSchema>

export const StringSchema = z
  .string()
  .regex(/[\P{M}\p{M}]{0,10000}/u)
  .max(10000)
  .meta({ ref: 'String' })

export type String = z.infer<typeof StringSchema>

export const ParallelDataDataLocationSchema = z
  .object({
    RepositoryType: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'Describes the repository that contains the parallel data input file.',
        }),
    ),
    Location: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "<p>The Amazon S3 location of the parallel data input file. The location is returned as a presigned URL to that has a 30-minute expiration.</p> <important> <p>Amazon Translate doesn't scan all input files for the risk of CSV injection attacks. </p> <p>CSV injection occurs when a .csv or .tsv file is altered so that a record contains malicious code. The record begins with a special character, such as =, +, -, or @. When the file is opened in a spreadsheet program, the program might interpret the record as a formula and run the code within it.</p> <p>Before you download an input file from Amazon S3, ensure that you recognize the file and trust its creator.</p> </important>",
        }),
    ),
  })
  .meta({
    description:
      'The location of the most recent parallel data input file that was successfully imported into Amazon Translate.',
  })
  .meta({ ref: 'ParallelDataDataLocation' })

export type ParallelDataDataLocation = z.infer<typeof ParallelDataDataLocationSchema>

export const GetParallelDataResponseSchema = z
  .object({
    ParallelDataProperties: z
      .intersection(
        ParallelDataPropertiesSchema,
        z
          .any()
          .meta({
            description: 'The properties of the parallel data resource that is being retrieved.',
          }),
      )
      .exactOptional(),
    DataLocation: z
      .intersection(
        ParallelDataDataLocationSchema,
        z
          .any()
          .meta({
            description:
              "<p>The Amazon S3 location of the most recent parallel data input file that was successfully imported into Amazon Translate. The location is returned as a presigned URL that has a 30-minute expiration.</p> <important> <p>Amazon Translate doesn't scan all input files for the risk of CSV injection attacks. </p> <p>CSV injection occurs when a .csv or .tsv file is altered so that a record contains malicious code. The record begins with a special character, such as =, +, -, or @. When the file is opened in a spreadsheet program, the program might interpret the record as a formula and run the code within it.</p> <p>Before you download an input file from Amazon S3, ensure that you recognize the file and trust its creator.</p> </important>",
          }),
      )
      .exactOptional(),
    AuxiliaryDataLocation: z
      .intersection(
        ParallelDataDataLocationSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon S3 location of a file that provides any errors or warnings that were produced by your input file. This file was created when Amazon Translate attempted to create a parallel data resource. The location is returned as a presigned URL to that has a 30-minute expiration.',
          }),
      )
      .exactOptional(),
    LatestUpdateAttemptAuxiliaryDataLocation: z
      .intersection(
        ParallelDataDataLocationSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon S3 location of a file that provides any errors or warnings that were produced by your input file. This file was created when Amazon Translate attempted to update a parallel data resource. The location is returned as a presigned URL to that has a 30-minute expiration.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetParallelDataResponse' })

export type GetParallelDataResponse = z.infer<typeof GetParallelDataResponseSchema>

export const GetParallelDataRequestSchema = z
  .object({
    Name: z.intersection(
      ResourceNameSchema,
      z
        .any()
        .meta({ description: 'The name of the parallel data resource that is being retrieved.' }),
    ),
  })
  .meta({ ref: 'GetParallelDataRequest' })

export type GetParallelDataRequest = z.infer<typeof GetParallelDataRequestSchema>

export const TerminologyArnSchema = z.string().min(1).max(512).meta({ ref: 'TerminologyArn' })

export type TerminologyArn = z.infer<typeof TerminologyArnSchema>

export const DirectionalitySchema = z.enum(['UNI', 'MULTI']).meta({ ref: 'Directionality' })

export type Directionality = z.infer<typeof DirectionalitySchema>

export const TerminologyDataFormatSchema = z
  .enum(['CSV', 'TMX', 'TSV'])
  .meta({ ref: 'TerminologyDataFormat' })

export type TerminologyDataFormat = z.infer<typeof TerminologyDataFormatSchema>

export const TerminologyPropertiesSchema = z
  .object({
    Name: z
      .intersection(
        ResourceNameSchema,
        z.any().meta({ description: 'The name of the custom terminology.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'The description of the custom terminology properties.' }),
      )
      .exactOptional(),
    Arn: z
      .intersection(
        TerminologyArnSchema,
        z
          .any()
          .meta({ description: ' The Amazon Resource Name (ARN) of the custom terminology. ' }),
      )
      .exactOptional(),
    SourceLanguageCode: z
      .intersection(
        LanguageCodeStringSchema,
        z
          .any()
          .meta({
            description:
              'The language code for the source text of the translation request for which the custom terminology is being used.',
          }),
      )
      .exactOptional(),
    TargetLanguageCodes: z
      .intersection(
        LanguageCodeStringListSchema,
        z
          .any()
          .meta({
            description:
              'The language codes for the target languages available with the custom terminology resource. All possible target languages are returned in array.',
          }),
      )
      .exactOptional(),
    EncryptionKey: z
      .intersection(
        EncryptionKeySchema,
        z.any().meta({ description: 'The encryption key for the custom terminology.' }),
      )
      .exactOptional(),
    SizeBytes: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({ description: 'The size of the file used when importing a custom terminology.' }),
      )
      .exactOptional(),
    TermCount: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The number of terms included in the custom terminology.' }),
      )
      .exactOptional(),
    CreatedAt: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The time at which the custom terminology was created, based on the timestamp.',
          }),
      )
      .exactOptional(),
    LastUpdatedAt: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The time at which the custom terminology was last update, based on the timestamp.',
          }),
      )
      .exactOptional(),
    Directionality: z
      .intersection(
        DirectionalitySchema,
        z
          .any()
          .meta({
            description:
              '<p>The directionality of your terminology resource indicates whether it has one source language (uni-directional) or multiple (multi-directional). </p> <dl> <dt>UNI</dt> <dd> <p>The terminology resource has one source language (the first column in a CSV file), and all of its other languages are target languages.</p> </dd> <dt>MULTI</dt> <dd> <p>Any language in the terminology resource can be the source language.</p> </dd> </dl>',
          }),
      )
      .exactOptional(),
    Message: z
      .intersection(
        UnboundedLengthStringSchema,
        z
          .any()
          .meta({
            description:
              'Additional information from Amazon Translate about the terminology resource.',
          }),
      )
      .exactOptional(),
    SkippedTermCount: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'The number of terms in the input file that Amazon Translate skipped when you created or updated the terminology resource.',
          }),
      )
      .exactOptional(),
    Format: z
      .intersection(
        TerminologyDataFormatSchema,
        z.any().meta({ description: 'The format of the custom terminology input file.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The properties of the custom terminology.' })
  .meta({ ref: 'TerminologyProperties' })

export type TerminologyProperties = z.infer<typeof TerminologyPropertiesSchema>

export const TerminologyDataLocationSchema = z
  .object({
    RepositoryType: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The repository type for the custom terminology data.' }),
    ),
    Location: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "<p>The Amazon S3 location of the most recent custom terminology input file that was successfully imported into Amazon Translate. The location is returned as a presigned URL that has a 30-minute expiration .</p> <important> <p>Amazon Translate doesn't scan all input files for the risk of CSV injection attacks. </p> <p>CSV injection occurs when a .csv or .tsv file is altered so that a record contains malicious code. The record begins with a special character, such as =, +, -, or @. When the file is opened in a spreadsheet program, the program might interpret the record as a formula and run the code within it.</p> <p>Before you download an input file from Amazon S3, ensure that you recognize the file and trust its creator.</p> </important>",
        }),
    ),
  })
  .meta({ description: 'The location of the custom terminology data.' })
  .meta({ ref: 'TerminologyDataLocation' })

export type TerminologyDataLocation = z.infer<typeof TerminologyDataLocationSchema>

export const GetTerminologyResponseSchema = z
  .object({
    TerminologyProperties: z
      .intersection(
        TerminologyPropertiesSchema,
        z.any().meta({ description: 'The properties of the custom terminology being retrieved.' }),
      )
      .exactOptional(),
    TerminologyDataLocation: z
      .intersection(
        TerminologyDataLocationSchema,
        z
          .any()
          .meta({
            description:
              "<p>The Amazon S3 location of the most recent custom terminology input file that was successfully imported into Amazon Translate. The location is returned as a presigned URL that has a 30-minute expiration.</p> <important> <p>Amazon Translate doesn't scan all input files for the risk of CSV injection attacks. </p> <p>CSV injection occurs when a .csv or .tsv file is altered so that a record contains malicious code. The record begins with a special character, such as =, +, -, or @. When the file is opened in a spreadsheet program, the program might interpret the record as a formula and run the code within it.</p> <p>Before you download an input file from Amazon S3, ensure that you recognize the file and trust its creator.</p> </important>",
          }),
      )
      .exactOptional(),
    AuxiliaryDataLocation: z
      .intersection(
        TerminologyDataLocationSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon S3 location of a file that provides any errors or warnings that were produced by your input file. This file was created when Amazon Translate attempted to create a terminology resource. The location is returned as a presigned URL to that has a 30-minute expiration.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetTerminologyResponse' })

export type GetTerminologyResponse = z.infer<typeof GetTerminologyResponseSchema>

export const GetTerminologyRequestSchema = z
  .object({
    Name: z.intersection(
      ResourceNameSchema,
      z.any().meta({ description: 'The name of the custom terminology being retrieved.' }),
    ),
    TerminologyDataFormat: z
      .intersection(
        TerminologyDataFormatSchema,
        z
          .any()
          .meta({
            description:
              "<p>The data format of the custom terminology being retrieved.</p> <p>If you don't specify this parameter, Amazon Translate returns a file with the same format as the file that was imported to create the terminology. </p> <p>If you specify this parameter when you retrieve a multi-directional terminology resource, you must specify the same format as the input file that was imported to create it. Otherwise, Amazon Translate throws an error.</p>",
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetTerminologyRequest' })

export type GetTerminologyRequest = z.infer<typeof GetTerminologyRequestSchema>

export const ImportTerminologyResponseSchema = z
  .object({
    TerminologyProperties: z
      .intersection(
        TerminologyPropertiesSchema,
        z.any().meta({ description: 'The properties of the custom terminology being imported.' }),
      )
      .exactOptional(),
    AuxiliaryDataLocation: z
      .intersection(
        TerminologyDataLocationSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon S3 location of a file that provides any errors or warnings that were produced by your input file. This file was created when Amazon Translate attempted to create a terminology resource. The location is returned as a presigned URL to that has a 30 minute expiration.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ImportTerminologyResponse' })

export type ImportTerminologyResponse = z.infer<typeof ImportTerminologyResponseSchema>

export const MergeStrategySchema = z.literal('OVERWRITE').meta({ ref: 'MergeStrategy' })

export type MergeStrategy = z.infer<typeof MergeStrategySchema>

export const TerminologyFileSchema = z.string().max(10485760).meta({ ref: 'TerminologyFile' })

export type TerminologyFile = z.infer<typeof TerminologyFileSchema>

export const TerminologyDataSchema = z
  .object({
    File: z.intersection(
      TerminologyFileSchema,
      z
        .any()
        .meta({
          description:
            'The file containing the custom terminology data. Your version of the AWS SDK performs a Base64-encoding on this field before sending a request to the AWS service. Users of the SDK should not perform Base64-encoding themselves.',
        }),
    ),
    Format: z.intersection(
      TerminologyDataFormatSchema,
      z.any().meta({ description: 'The data format of the custom terminology.' }),
    ),
    Directionality: z
      .intersection(
        DirectionalitySchema,
        z
          .any()
          .meta({
            description:
              '<p>The directionality of your terminology resource indicates whether it has one source language (uni-directional) or multiple (multi-directional).</p> <dl> <dt>UNI</dt> <dd> <p>The terminology resource has one source language (for example, the first column in a CSV file), and all of its other languages are target languages. </p> </dd> <dt>MULTI</dt> <dd> <p>Any language in the terminology resource can be the source language or a target language. A single multi-directional terminology resource can be used for jobs that translate different language pairs. For example, if the terminology contains English and Spanish terms, it can be used for jobs that translate English to Spanish and Spanish to English.</p> </dd> </dl> <p>When you create a custom terminology resource without specifying the directionality, it behaves as uni-directional terminology, although this parameter will have a null value.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The data associated with the custom terminology. For information about the custom terminology file, see <a href="https://docs.aws.amazon.com/translate/latest/dg/creating-custom-terminology.html"> Creating a Custom Terminology</a>.',
  })
  .meta({ ref: 'TerminologyData' })

export type TerminologyData = z.infer<typeof TerminologyDataSchema>

export const ImportTerminologyRequestSchema = z
  .object({
    Name: z.intersection(
      ResourceNameSchema,
      z.any().meta({ description: 'The name of the custom terminology being imported.' }),
    ),
    MergeStrategy: z.intersection(
      MergeStrategySchema,
      z
        .any()
        .meta({
          description:
            'The merge strategy of the custom terminology being imported. Currently, only the OVERWRITE merge strategy is supported. In this case, the imported terminology will overwrite an existing terminology of the same name.',
        }),
    ),
    Description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'The description of the custom terminology being imported.' }),
      )
      .exactOptional(),
    TerminologyData: z.intersection(
      TerminologyDataSchema,
      z
        .any()
        .meta({ description: 'The terminology data for the custom terminology being imported.' }),
    ),
    EncryptionKey: z
      .intersection(
        EncryptionKeySchema,
        z
          .any()
          .meta({ description: 'The encryption key for the custom terminology being imported.' }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagListSchema,
        z
          .any()
          .meta({
            description:
              'Tags to be associated with this resource. A tag is a key-value pair that adds metadata to a resource. Each tag key for the resource must be unique. For more information, see <a href="https://docs.aws.amazon.com/translate/latest/dg/tagging.html"> Tagging your resources</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ImportTerminologyRequest' })

export type ImportTerminologyRequest = z.infer<typeof ImportTerminologyRequestSchema>

export const LocalizedNameStringSchema = z
  .string()
  .min(1)
  .max(256)
  .meta({ ref: 'LocalizedNameString' })

export type LocalizedNameString = z.infer<typeof LocalizedNameStringSchema>

export const LanguageSchema = z
  .object({
    LanguageName: z.intersection(
      LocalizedNameStringSchema,
      z.any().meta({ description: 'Language name of the supported language.' }),
    ),
    LanguageCode: z.intersection(
      LanguageCodeStringSchema,
      z.any().meta({ description: 'Language code for the supported language.' }),
    ),
  })
  .meta({ description: 'A supported language.' })
  .meta({ ref: 'Language' })

export type Language = z.infer<typeof LanguageSchema>

export const LanguagesListSchema = z.array(LanguageSchema).meta({ ref: 'LanguagesList' })

export type LanguagesList = z.infer<typeof LanguagesListSchema>

export const DisplayLanguageCodeSchema = z
  .enum(['de', 'en', 'es', 'fr', 'it', 'ja', 'ko', 'pt', 'zh', 'zh-TW'])
  .meta({ ref: 'DisplayLanguageCode' })

export type DisplayLanguageCode = z.infer<typeof DisplayLanguageCodeSchema>

export const NextTokenSchema = z
  .string()
  .regex(/\p{ASCII}{0,8192}/u)
  .max(8192)
  .meta({ ref: 'NextToken' })

export type NextToken = z.infer<typeof NextTokenSchema>

export const ListLanguagesResponseSchema = z
  .object({
    Languages: z
      .intersection(
        LanguagesListSchema,
        z.any().meta({ description: 'The list of supported languages.' }),
      )
      .exactOptional(),
    DisplayLanguageCode: z
      .intersection(
        DisplayLanguageCodeSchema,
        z.any().meta({ description: 'The language code passed in with the request.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              ' If the response does not include all remaining results, use the NextToken in the next request to fetch the next group of supported languages.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListLanguagesResponse' })

export type ListLanguagesResponse = z.infer<typeof ListLanguagesResponseSchema>

export const MaxResultsIntegerSchema = z.int().min(1).max(500).meta({ ref: 'MaxResultsInteger' })

export type MaxResultsInteger = z.infer<typeof MaxResultsIntegerSchema>

export const ListLanguagesRequestSchema = z
  .object({
    DisplayLanguageCode: z
      .intersection(
        DisplayLanguageCodeSchema,
        z
          .any()
          .meta({
            description:
              'The language code for the language to use to display the language names in the response. The language code is <code>en</code> by default. ',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'Include the NextToken value to fetch the next group of supported languages. ',
          }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        MaxResultsIntegerSchema,
        z.any().meta({ description: 'The maximum number of results to return in each response.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListLanguagesRequest' })

export type ListLanguagesRequest = z.infer<typeof ListLanguagesRequestSchema>

export const UnsupportedDisplayLanguageCodeExceptionSchema = z
  .any()
  .meta({ ref: 'UnsupportedDisplayLanguageCodeException' })

export type UnsupportedDisplayLanguageCodeException = z.infer<
  typeof UnsupportedDisplayLanguageCodeExceptionSchema
>

export const ParallelDataPropertiesListSchema = z
  .array(ParallelDataPropertiesSchema)
  .meta({ ref: 'ParallelDataPropertiesList' })

export type ParallelDataPropertiesList = z.infer<typeof ParallelDataPropertiesListSchema>

export const ListParallelDataResponseSchema = z
  .object({
    ParallelDataPropertiesList: z
      .intersection(
        ParallelDataPropertiesListSchema,
        z
          .any()
          .meta({
            description: 'The properties of the parallel data resources returned by this request.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The string to use in a subsequent request to get the next page of results in a paginated response. This value is null if there are no additional pages.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListParallelDataResponse' })

export type ListParallelDataResponse = z.infer<typeof ListParallelDataResponseSchema>

export const ListParallelDataRequestSchema = z
  .object({
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'A string that specifies the next page of results to return in a paginated response.',
          }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        MaxResultsIntegerSchema,
        z
          .any()
          .meta({
            description: 'The maximum number of parallel data resources returned for each request.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListParallelDataRequest' })

export type ListParallelDataRequest = z.infer<typeof ListParallelDataRequestSchema>

export const ListTagsForResourceResponseSchema = z
  .object({
    Tags: z
      .intersection(
        TagListSchema,
        z
          .any()
          .meta({
            description:
              'Tags associated with the Amazon Translate resource being queried. A tag is a key-value pair that adds as a metadata to a resource used by Amazon Translate. For example, a tag with "Sales" as the key might be added to a resource to indicate its use by the sales department. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListTagsForResourceResponse' })

export type ListTagsForResourceResponse = z.infer<typeof ListTagsForResourceResponseSchema>

export const ResourceArnSchema = z.string().min(1).max(512).meta({ ref: 'ResourceArn' })

export type ResourceArn = z.infer<typeof ResourceArnSchema>

export const ListTagsForResourceRequestSchema = z
  .object({
    ResourceArn: z.intersection(
      ResourceArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the given Amazon Translate resource you are querying. ',
        }),
    ),
  })
  .meta({ ref: 'ListTagsForResourceRequest' })

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const TerminologyPropertiesListSchema = z
  .array(TerminologyPropertiesSchema)
  .meta({ ref: 'TerminologyPropertiesList' })

export type TerminologyPropertiesList = z.infer<typeof TerminologyPropertiesListSchema>

export const ListTerminologiesResponseSchema = z
  .object({
    TerminologyPropertiesList: z
      .intersection(
        TerminologyPropertiesListSchema,
        z
          .any()
          .meta({
            description:
              'The properties list of the custom terminologies returned on the list request.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              ' If the response to the ListTerminologies was truncated, the NextToken fetches the next group of custom terminologies.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListTerminologiesResponse' })

export type ListTerminologiesResponse = z.infer<typeof ListTerminologiesResponseSchema>

export const ListTerminologiesRequestSchema = z
  .object({
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'If the result of the request to ListTerminologies was truncated, include the NextToken to fetch the next group of custom terminologies. ',
          }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        MaxResultsIntegerSchema,
        z
          .any()
          .meta({
            description: 'The maximum number of custom terminologies returned per list request.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListTerminologiesRequest' })

export type ListTerminologiesRequest = z.infer<typeof ListTerminologiesRequestSchema>

export const TextTranslationJobPropertiesListSchema = z
  .array(TextTranslationJobPropertiesSchema)
  .meta({ ref: 'TextTranslationJobPropertiesList' })

export type TextTranslationJobPropertiesList = z.infer<
  typeof TextTranslationJobPropertiesListSchema
>

export const ListTextTranslationJobsResponseSchema = z
  .object({
    TextTranslationJobPropertiesList: z
      .intersection(
        TextTranslationJobPropertiesListSchema,
        z
          .any()
          .meta({ description: 'A list containing the properties of each job that is returned.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The token to use to retrieve the next page of results. This value is <code>null</code> when there are no more results to return.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListTextTranslationJobsResponse' })

export type ListTextTranslationJobsResponse = z.infer<typeof ListTextTranslationJobsResponseSchema>

export const TextTranslationJobFilterSchema = z
  .object({
    JobName: z
      .intersection(
        JobNameSchema,
        z.any().meta({ description: 'Filters the list of jobs by name.' }),
      )
      .exactOptional(),
    JobStatus: z
      .intersection(
        JobStatusSchema,
        z.any().meta({ description: 'Filters the list of jobs based by job status.' }),
      )
      .exactOptional(),
    SubmittedBeforeTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'Filters the list of jobs based on the time that the job was submitted for processing and returns only the jobs submitted before the specified time. Jobs are returned in ascending order, oldest to newest.',
          }),
      )
      .exactOptional(),
    SubmittedAfterTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'Filters the list of jobs based on the time that the job was submitted for processing and returns only the jobs submitted after the specified time. Jobs are returned in descending order, newest to oldest.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides information for filtering a list of translation jobs. For more information, see <a>ListTextTranslationJobs</a>.',
  })
  .meta({ ref: 'TextTranslationJobFilter' })

export type TextTranslationJobFilter = z.infer<typeof TextTranslationJobFilterSchema>

export const ListTextTranslationJobsRequestSchema = z
  .object({
    Filter: z
      .intersection(
        TextTranslationJobFilterSchema,
        z
          .any()
          .meta({
            description:
              'The parameters that specify which batch translation jobs to retrieve. Filters include job name, job status, and submission time. You can only set one filter at a time.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z.any().meta({ description: 'The token to request the next page of results.' }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        MaxResultsIntegerSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of results to return in each page. The default value is 100.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListTextTranslationJobsRequest' })

export type ListTextTranslationJobsRequest = z.infer<typeof ListTextTranslationJobsRequestSchema>

export const InvalidFilterExceptionSchema = z.any().meta({ ref: 'InvalidFilterException' })

export type InvalidFilterException = z.infer<typeof InvalidFilterExceptionSchema>

export const StartTextTranslationJobResponseSchema = z
  .object({
    JobId: z
      .intersection(
        JobIdSchema,
        z
          .any()
          .meta({
            description:
              'The identifier generated for the job. To get the status of a job, use this ID with the <a>DescribeTextTranslationJob</a> operation.',
          }),
      )
      .exactOptional(),
    JobStatus: z
      .intersection(
        JobStatusSchema,
        z
          .any()
          .meta({
            description:
              "<p>The status of the job. Possible values include:</p> <ul> <li> <p> <code>SUBMITTED</code> - The job has been received and is queued for processing.</p> </li> <li> <p> <code>IN_PROGRESS</code> - Amazon Translate is processing the job.</p> </li> <li> <p> <code>COMPLETED</code> - The job was successfully completed and the output is available.</p> </li> <li> <p> <code>COMPLETED_WITH_ERROR</code> - The job was completed with errors. The errors can be analyzed in the job's output.</p> </li> <li> <p> <code>FAILED</code> - The job did not complete. To get details, use the <a>DescribeTextTranslationJob</a> operation.</p> </li> <li> <p> <code>STOP_REQUESTED</code> - The user who started the job has requested that it be stopped.</p> </li> <li> <p> <code>STOPPED</code> - The job has been stopped.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'StartTextTranslationJobResponse' })

export type StartTextTranslationJobResponse = z.infer<typeof StartTextTranslationJobResponseSchema>

export const StartTextTranslationJobRequestSchema = z
  .object({
    JobName: z
      .intersection(
        JobNameSchema,
        z.any().meta({ description: 'The name of the batch translation job to be performed.' }),
      )
      .exactOptional(),
    InputDataConfig: z.intersection(
      InputDataConfigSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the format and location of the input documents for the translation job.',
        }),
    ),
    OutputDataConfig: z.intersection(
      OutputDataConfigSchema,
      z
        .any()
        .meta({ description: 'Specifies the S3 folder to which your job output will be saved. ' }),
    ),
    DataAccessRoleArn: z.intersection(
      IamRoleArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of an AWS Identity Access and Management (IAM) role that grants Amazon Translate read access to your input data. For more information, see <a href="https://docs.aws.amazon.com/translate/latest/dg/identity-and-access-management.html">Identity and access management </a>.',
        }),
    ),
    SourceLanguageCode: z.intersection(
      LanguageCodeStringSchema,
      z
        .any()
        .meta({
          description:
            'The language code of the input language. Specify the language if all input documents share the same language. If you don\'t know the language of the source files, or your input documents contains different source languages, select <code>auto</code>. Amazon Translate auto detects the source language for each input document. For a list of supported language codes, see <a href="https://docs.aws.amazon.com/translate/latest/dg/what-is-languages.html">Supported languages</a>.',
        }),
    ),
    TargetLanguageCodes: z.intersection(
      TargetLanguageCodeStringListSchema,
      z
        .any()
        .meta({
          description:
            '<p>The target languages of the translation job. Enter up to 10 language codes. Each input file is translated into each target language.</p> <p>Each language code is 2 or 5 characters long. For a list of language codes, see <a href="https://docs.aws.amazon.com/translate/latest/dg/what-is-languages.html">Supported languages</a>.</p>',
        }),
    ),
    TerminologyNames: z
      .intersection(
        ResourceNameListSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of a custom terminology resource to add to the translation job. This resource lists examples source terms and the desired translation for each term.</p> <p>This parameter accepts only one custom terminology resource.</p> <p>If you specify multiple target languages for the job, translate uses the designated terminology for each requested target language that has an entry for the source term in the terminology file.</p> <p>For a list of available custom terminology resources, use the <a>ListTerminologies</a> operation.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/translate/latest/dg/how-custom-terminology.html">Custom terminology</a>.</p>',
          }),
      )
      .exactOptional(),
    ParallelDataNames: z
      .intersection(
        ResourceNameListSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of a parallel data resource to add to the translation job. This resource consists of examples that show how you want segments of text to be translated. If you specify multiple target languages for the job, the parallel data file must include translations for all the target languages.</p> <p>When you add parallel data to a translation job, you create an <i>Active Custom Translation</i> job. </p> <p>This parameter accepts only one parallel data resource.</p> <note> <p>Active Custom Translation jobs are priced at a higher rate than other jobs that don\'t use parallel data. For more information, see <a href="http://aws.amazon.com/translate/pricing/">Amazon Translate pricing</a>.</p> </note> <p>For a list of available parallel data resources, use the <a>ListParallelData</a> operation.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/translate/latest/dg/customizing-translations-parallel-data.html"> Customizing your translations with parallel data</a>.</p>',
          }),
      )
      .exactOptional(),
    ClientToken: z.intersection(
      ClientTokenStringSchema,
      z
        .any()
        .meta({
          description:
            'A unique identifier for the request. This token is generated for you when using the Amazon Translate SDK.',
        }),
    ),
    Settings: z
      .intersection(
        TranslationSettingsSchema,
        z
          .any()
          .meta({
            description:
              'Settings to configure your translation output, including the option to set the formality level of the output text and the option to mask profane words and phrases.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'StartTextTranslationJobRequest' })

export type StartTextTranslationJobRequest = z.infer<typeof StartTextTranslationJobRequestSchema>

export const UnsupportedLanguagePairExceptionSchema = z
  .any()
  .meta({ ref: 'UnsupportedLanguagePairException' })

export type UnsupportedLanguagePairException = z.infer<
  typeof UnsupportedLanguagePairExceptionSchema
>

export const StopTextTranslationJobResponseSchema = z
  .object({
    JobId: z
      .intersection(
        JobIdSchema,
        z.any().meta({ description: 'The job ID of the stopped batch translation job.' }),
      )
      .exactOptional(),
    JobStatus: z
      .intersection(
        JobStatusSchema,
        z
          .any()
          .meta({
            description:
              "The status of the designated job. Upon successful completion, the job's status will be <code>STOPPED</code>.",
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'StopTextTranslationJobResponse' })

export type StopTextTranslationJobResponse = z.infer<typeof StopTextTranslationJobResponseSchema>

export const StopTextTranslationJobRequestSchema = z
  .object({
    JobId: z.intersection(
      JobIdSchema,
      z.any().meta({ description: 'The job ID of the job to be stopped.' }),
    ),
  })
  .meta({ ref: 'StopTextTranslationJobRequest' })

export type StopTextTranslationJobRequest = z.infer<typeof StopTextTranslationJobRequestSchema>

export const TagResourceResponseSchema = z.object({}).meta({ ref: 'TagResourceResponse' })

export type TagResourceResponse = z.infer<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = z
  .object({
    ResourceArn: z.intersection(
      ResourceArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the given Amazon Translate resource to which you want to associate the tags. ',
        }),
    ),
    Tags: z.intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            'Tags being associated with a specific Amazon Translate resource. There can be a maximum of 50 tags (both existing and pending) associated with a specific resource.',
        }),
    ),
  })
  .meta({ ref: 'TagResourceRequest' })

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const TranslatedDocumentContentSchema = z.string().meta({ ref: 'TranslatedDocumentContent' })

export type TranslatedDocumentContent = z.infer<typeof TranslatedDocumentContentSchema>

export const TranslatedDocumentSchema = z
  .object({
    Content: z.intersection(
      TranslatedDocumentContentSchema,
      z.any().meta({ description: 'The document containing the translated content.' }),
    ),
  })
  .meta({ description: 'The translated content.' })
  .meta({ ref: 'TranslatedDocument' })

export type TranslatedDocument = z.infer<typeof TranslatedDocumentSchema>

export const TermSchema = z
  .object({
    SourceText: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The source text of the term being translated by the custom terminology.',
          }),
      )
      .exactOptional(),
    TargetText: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The target text of the term being translated by the custom terminology.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The term being translated by the custom terminology.' })
  .meta({ ref: 'Term' })

export type Term = z.infer<typeof TermSchema>

export const TermListSchema = z.array(TermSchema).meta({ ref: 'TermList' })

export type TermList = z.infer<typeof TermListSchema>

export const AppliedTerminologySchema = z
  .object({
    Name: z
      .intersection(
        ResourceNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the custom terminology applied to the input text by Amazon Translate for the translated text response.',
          }),
      )
      .exactOptional(),
    Terms: z
      .intersection(
        TermListSchema,
        z
          .any()
          .meta({
            description:
              'The specific terms of the custom terminology applied to the input text by Amazon Translate for the translated text response. A maximum of 250 terms will be returned, and the specific terms applied will be the first 250 terms in the source text. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The custom terminology applied to the input text by Amazon Translate for the translated text response. This is optional in the response and will only be present if you specified terminology input in the request. Currently, only one terminology can be applied per TranslateText request.',
  })
  .meta({ ref: 'AppliedTerminology' })

export type AppliedTerminology = z.infer<typeof AppliedTerminologySchema>

export const AppliedTerminologyListSchema = z
  .array(AppliedTerminologySchema)
  .meta({ ref: 'AppliedTerminologyList' })

export type AppliedTerminologyList = z.infer<typeof AppliedTerminologyListSchema>

export const TranslateDocumentResponseSchema = z
  .object({
    TranslatedDocument: z.intersection(
      TranslatedDocumentSchema,
      z
        .any()
        .meta({
          description:
            'The document containing the translated content. The document format matches the source document format.',
        }),
    ),
    SourceLanguageCode: z.intersection(
      LanguageCodeStringSchema,
      z.any().meta({ description: 'The language code of the source document.' }),
    ),
    TargetLanguageCode: z.intersection(
      LanguageCodeStringSchema,
      z.any().meta({ description: 'The language code of the translated document. ' }),
    ),
    AppliedTerminologies: z
      .intersection(
        AppliedTerminologyListSchema,
        z
          .any()
          .meta({
            description:
              'The names of the custom terminologies applied to the input text by Amazon Translate to produce the translated text document.',
          }),
      )
      .exactOptional(),
    AppliedSettings: TranslationSettingsSchema.exactOptional(),
  })
  .meta({ ref: 'TranslateDocumentResponse' })

export type TranslateDocumentResponse = z.infer<typeof TranslateDocumentResponseSchema>

export const DocumentContentSchema = z.string().max(102400).meta({ ref: 'DocumentContent' })

export type DocumentContent = z.infer<typeof DocumentContentSchema>

export const DocumentSchema = z
  .object({
    Content: z.intersection(
      DocumentContentSchema,
      z
        .any()
        .meta({
          description:
            'The <code>Content</code>field type is Binary large object (blob). This object contains the document content converted into base64-encoded binary data. If you use one of the AWS SDKs, the SDK performs the Base64-encoding on this field before sending the request. ',
        }),
    ),
    ContentType: z.intersection(
      ContentTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>Describes the format of the document. You can specify one of the following:</p> <ul> <li> <p> <code>text/html</code> - The input data consists of HTML content. Amazon Translate translates only the text in the HTML element.</p> </li> <li> <p> <code>text/plain</code> - The input data consists of unformatted text. Amazon Translate translates every character in the content. </p> </li> <li> <p> <code>application/vnd.openxmlformats-officedocument.wordprocessingml.document</code> - The input data consists of a Word document (.docx).</p> </li> </ul>',
        }),
    ),
  })
  .meta({ description: 'The content and content type of a document.' })
  .meta({ ref: 'Document' })

export type Document = z.infer<typeof DocumentSchema>

export const TranslateDocumentRequestSchema = z
  .object({
    Document: z.intersection(
      DocumentSchema,
      z
        .any()
        .meta({
          description:
            'The content and content type for the document to be translated. The document size must not exceed 100 KB.',
        }),
    ),
    TerminologyNames: z
      .intersection(
        ResourceNameListSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of a terminology list file to add to the translation job. This file provides source terms and the desired translation for each term. A terminology list can contain a maximum of 256 terms. You can use one custom terminology resource in your translation request.</p> <p>Use the <a>ListTerminologies</a> operation to get the available terminology lists.</p> <p>For more information about custom terminology lists, see <a href="https://docs.aws.amazon.com/translate/latest/dg/how-custom-terminology.html">Custom terminology</a>.</p>',
          }),
      )
      .exactOptional(),
    SourceLanguageCode: z.intersection(
      LanguageCodeStringSchema,
      z
        .any()
        .meta({
          description:
            'The language code for the language of the source text. Do not use <code>auto</code>, because <code>TranslateDocument</code> does not support language auto-detection. For a list of supported language codes, see <a href="https://docs.aws.amazon.com/translate/latest/dg/what-is-languages.html">Supported languages</a>.',
        }),
    ),
    TargetLanguageCode: z.intersection(
      LanguageCodeStringSchema,
      z
        .any()
        .meta({
          description:
            'The language code requested for the translated document. For a list of supported language codes, see <a href="https://docs.aws.amazon.com/translate/latest/dg/what-is-languages.html">Supported languages</a>.',
        }),
    ),
    Settings: TranslationSettingsSchema.exactOptional(),
  })
  .meta({ ref: 'TranslateDocumentRequest' })

export type TranslateDocumentRequest = z.infer<typeof TranslateDocumentRequestSchema>

export const ServiceUnavailableExceptionSchema = z
  .any()
  .meta({ ref: 'ServiceUnavailableException' })

export type ServiceUnavailableException = z.infer<typeof ServiceUnavailableExceptionSchema>

export const TranslatedTextStringSchema = z
  .string()
  .regex(/[\P{M}\p{M}]{0,20000}/u)
  .max(20000)
  .meta({ ref: 'TranslatedTextString' })

export type TranslatedTextString = z.infer<typeof TranslatedTextStringSchema>

export const TranslateTextResponseSchema = z
  .object({
    TranslatedText: z.intersection(
      TranslatedTextStringSchema,
      z.any().meta({ description: 'The translated text.' }),
    ),
    SourceLanguageCode: z.intersection(
      LanguageCodeStringSchema,
      z.any().meta({ description: 'The language code for the language of the source text.' }),
    ),
    TargetLanguageCode: z.intersection(
      LanguageCodeStringSchema,
      z.any().meta({ description: 'The language code for the language of the target text. ' }),
    ),
    AppliedTerminologies: z
      .intersection(
        AppliedTerminologyListSchema,
        z
          .any()
          .meta({
            description:
              'The names of the custom terminologies applied to the input text by Amazon Translate for the translated text response.',
          }),
      )
      .exactOptional(),
    AppliedSettings: z
      .intersection(
        TranslationSettingsSchema,
        z.any().meta({ description: 'Optional settings that modify the translation output.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'TranslateTextResponse' })

export type TranslateTextResponse = z.infer<typeof TranslateTextResponseSchema>

export const BoundedLengthStringSchema = z
  .string()
  .regex(/[\P{M}\p{M}]{1,10000}/u)
  .min(1)
  .max(10000)
  .meta({ ref: 'BoundedLengthString' })

export type BoundedLengthString = z.infer<typeof BoundedLengthStringSchema>

export const TranslateTextRequestSchema = z
  .object({
    Text: z.intersection(
      BoundedLengthStringSchema,
      z
        .any()
        .meta({
          description:
            'The text to translate. The text string can be a maximum of 10,000 bytes long. Depending on your character set, this may be fewer than 10,000 characters.',
        }),
    ),
    TerminologyNames: z
      .intersection(
        ResourceNameListSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of a terminology list file to add to the translation job. This file provides source terms and the desired translation for each term. A terminology list can contain a maximum of 256 terms. You can use one custom terminology resource in your translation request.</p> <p>Use the <a>ListTerminologies</a> operation to get the available terminology lists.</p> <p>For more information about custom terminology lists, see <a href="https://docs.aws.amazon.com/translate/latest/dg/how-custom-terminology.html">Custom terminology</a>.</p>',
          }),
      )
      .exactOptional(),
    SourceLanguageCode: z.intersection(
      LanguageCodeStringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The language code for the language of the source text. For a list of language codes, see <a href="https://docs.aws.amazon.com/translate/latest/dg/what-is-languages.html">Supported languages</a>.</p> <p>To have Amazon Translate determine the source language of your text, you can specify <code>auto</code> in the <code>SourceLanguageCode</code> field. If you specify <code>auto</code>, Amazon Translate will call <a href="https://docs.aws.amazon.com/comprehend/latest/dg/comprehend-general.html">Amazon Comprehend</a> to determine the source language.</p> <note> <p>If you specify <code>auto</code>, you must send the <code>TranslateText</code> request in a region that supports Amazon Comprehend. Otherwise, the request returns an error indicating that autodetect is not supported. </p> </note>',
        }),
    ),
    TargetLanguageCode: z.intersection(
      LanguageCodeStringSchema,
      z
        .any()
        .meta({
          description:
            'The language code requested for the language of the target text. For a list of language codes, see <a href="https://docs.aws.amazon.com/translate/latest/dg/what-is-languages.html">Supported languages</a>.',
        }),
    ),
    Settings: z
      .intersection(
        TranslationSettingsSchema,
        z
          .any()
          .meta({
            description:
              'Settings to configure your translation output, including the option to set the formality level of the output text and the option to mask profane words and phrases.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'TranslateTextRequest' })

export type TranslateTextRequest = z.infer<typeof TranslateTextRequestSchema>

export const TextSizeLimitExceededExceptionSchema = z
  .any()
  .meta({ ref: 'TextSizeLimitExceededException' })

export type TextSizeLimitExceededException = z.infer<typeof TextSizeLimitExceededExceptionSchema>

export const DetectedLanguageLowConfidenceExceptionSchema = z
  .any()
  .meta({ ref: 'DetectedLanguageLowConfidenceException' })

export type DetectedLanguageLowConfidenceException = z.infer<
  typeof DetectedLanguageLowConfidenceExceptionSchema
>

export const UntagResourceResponseSchema = z.object({}).meta({ ref: 'UntagResourceResponse' })

export type UntagResourceResponse = z.infer<typeof UntagResourceResponseSchema>

export const TagKeyListSchema = z.array(TagKeySchema).min(0).max(200).meta({ ref: 'TagKeyList' })

export type TagKeyList = z.infer<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = z
  .object({
    ResourceArn: z.intersection(
      ResourceArnSchema,
      z
        .any()
        .meta({
          description:
            ' The Amazon Resource Name (ARN) of the given Amazon Translate resource from which you want to remove the tags. ',
        }),
    ),
    TagKeys: z.intersection(
      TagKeyListSchema,
      z
        .any()
        .meta({
          description:
            'The initial part of a key-value pair that forms a tag being removed from a given resource. Keys must be unique and cannot be duplicated for a particular resource. ',
        }),
    ),
  })
  .meta({ ref: 'UntagResourceRequest' })

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const UpdateParallelDataResponseSchema = z
  .object({
    Name: z
      .intersection(
        ResourceNameSchema,
        z.any().meta({ description: 'The name of the parallel data resource being updated.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        ParallelDataStatusSchema,
        z
          .any()
          .meta({
            description:
              'The status of the parallel data resource that you are attempting to update. Your update request is accepted only if this status is either <code>ACTIVE</code> or <code>FAILED</code>.',
          }),
      )
      .exactOptional(),
    LatestUpdateAttemptStatus: z
      .intersection(
        ParallelDataStatusSchema,
        z
          .any()
          .meta({
            description:
              'The status of the parallel data update attempt. When the updated parallel data resource is ready for you to use, the status is <code>ACTIVE</code>.',
          }),
      )
      .exactOptional(),
    LatestUpdateAttemptAt: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time that the most recent update was attempted.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateParallelDataResponse' })

export type UpdateParallelDataResponse = z.infer<typeof UpdateParallelDataResponseSchema>

export const UpdateParallelDataRequestSchema = z
  .object({
    Name: z.intersection(
      ResourceNameSchema,
      z.any().meta({ description: 'The name of the parallel data resource being updated.' }),
    ),
    Description: z
      .intersection(
        DescriptionSchema,
        z
          .any()
          .meta({
            description: 'A custom description for the parallel data resource in Amazon Translate.',
          }),
      )
      .exactOptional(),
    ParallelDataConfig: z.intersection(
      ParallelDataConfigSchema,
      z
        .any()
        .meta({
          description: 'Specifies the format and S3 location of the parallel data input file.',
        }),
    ),
    ClientToken: z.intersection(
      ClientTokenStringSchema,
      z
        .any()
        .meta({
          description:
            'A unique identifier for the request. This token is automatically generated when you use Amazon Translate through an AWS SDK.',
        }),
    ),
  })
  .meta({ ref: 'UpdateParallelDataRequest' })

export type UpdateParallelDataRequest = z.infer<typeof UpdateParallelDataRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(z.string())
export const XAmzDateParamsSchema = resolver(z.string())
export const XAmzAlgorithmParamsSchema = resolver(z.string())
export const XAmzCredentialParamsSchema = resolver(z.string())
export const XAmzSecurityTokenParamsSchema = resolver(z.string())
export const XAmzSignatureParamsSchema = resolver(z.string())
export const XAmzSignedHeadersParamsSchema = resolver(z.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
