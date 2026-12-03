import { Elysia } from 'elysia'
import {
  BadRequestExceptionSchema,
  ConflictExceptionSchema,
  CreateVocabularyRequestSchema,
  CreateVocabularyResponseSchema,
  DataAccessRoleArnSchema,
  DateTimeSchema,
  FailureReasonSchema,
  InternalFailureExceptionSchema,
  LanguageCodeSchema,
  LimitExceededExceptionSchema,
  PhraseSchema,
  PhrasesSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
  UriSchema,
  VocabularyNameSchema,
  VocabularyStateSchema,
} from '../../components/schemas'
import { XAmzTargetTranscribeCreatevocabularyModel } from './model'

export const xAmzTargetTranscribeCreatevocabulary = new Elysia()
  .model({
    BadRequestException: BadRequestExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    CreateVocabularyRequest: CreateVocabularyRequestSchema,
    CreateVocabularyResponse: CreateVocabularyResponseSchema,
    DataAccessRoleArn: DataAccessRoleArnSchema,
    DateTime: DateTimeSchema,
    FailureReason: FailureReasonSchema,
    InternalFailureException: InternalFailureExceptionSchema,
    LanguageCode: LanguageCodeSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    Phrase: PhraseSchema,
    Phrases: PhrasesSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
    Uri: UriSchema,
    VocabularyName: VocabularyNameSchema,
    VocabularyState: VocabularyStateSchema,
  })
  .post('/#X-Amz-Target=Transcribe.CreateVocabulary', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetTranscribeCreatevocabularyModel.CreateVocabularyHeaders,
    body: 'CreateVocabularyRequest',
    response: {
      200: 'CreateVocabularyResponse',
      480: 'BadRequestException',
      481: 'LimitExceededException',
      482: 'InternalFailureException',
      483: 'ConflictException',
    },
    detail: {
      tags: [],
      description:
        '<p>Creates a new custom vocabulary.</p> <p>When creating a new custom vocabulary, you can either upload a text file that contains your new entries, phrases, and terms into an Amazon S3 bucket and include the URI in your request. Or you can include a list of terms directly in your request using the <code>Phrases</code> flag.</p> <p>Each language has a character set that contains all allowed characters for that specific language. If you use unsupported characters, your custom vocabulary request fails. Refer to <a href="https://docs.aws.amazon.com/transcribe/latest/dg/charsets.html">Character Sets for Custom Vocabularies</a> to get the character set for your language.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/transcribe/latest/dg/custom-vocabulary.html">Custom vocabularies</a>.</p>',
      operationId: 'CreateVocabulary',
    },
  })
