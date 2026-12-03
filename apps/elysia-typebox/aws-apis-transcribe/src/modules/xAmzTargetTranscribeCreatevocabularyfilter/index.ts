import { Elysia } from 'elysia'
import {
  BadRequestExceptionSchema,
  ConflictExceptionSchema,
  CreateVocabularyFilterRequestSchema,
  CreateVocabularyFilterResponseSchema,
  DataAccessRoleArnSchema,
  DateTimeSchema,
  InternalFailureExceptionSchema,
  LanguageCodeSchema,
  LimitExceededExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
  UriSchema,
  VocabularyFilterNameSchema,
  WordSchema,
  WordsSchema,
} from '../../components/schemas'
import { XAmzTargetTranscribeCreatevocabularyfilterModel } from './model'

export const xAmzTargetTranscribeCreatevocabularyfilter = new Elysia()
  .model({
    BadRequestException: BadRequestExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    CreateVocabularyFilterRequest: CreateVocabularyFilterRequestSchema,
    CreateVocabularyFilterResponse: CreateVocabularyFilterResponseSchema,
    DataAccessRoleArn: DataAccessRoleArnSchema,
    DateTime: DateTimeSchema,
    InternalFailureException: InternalFailureExceptionSchema,
    LanguageCode: LanguageCodeSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
    Uri: UriSchema,
    VocabularyFilterName: VocabularyFilterNameSchema,
    Word: WordSchema,
    Words: WordsSchema,
  })
  .post('/#X-Amz-Target=Transcribe.CreateVocabularyFilter', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetTranscribeCreatevocabularyfilterModel.CreateVocabularyFilterHeaders,
    body: 'CreateVocabularyFilterRequest',
    response: {
      200: 'CreateVocabularyFilterResponse',
      480: 'BadRequestException',
      481: 'LimitExceededException',
      482: 'InternalFailureException',
      483: 'ConflictException',
    },
    detail: {
      tags: [],
      description:
        '<p>Creates a new custom vocabulary filter.</p> <p>You can use custom vocabulary filters to mask, delete, or flag specific words from your transcript. Custom vocabulary filters are commonly used to mask profanity in transcripts.</p> <p>Each language has a character set that contains all allowed characters for that specific language. If you use unsupported characters, your custom vocabulary filter request fails. Refer to <a href="https://docs.aws.amazon.com/transcribe/latest/dg/charsets.html">Character Sets for Custom Vocabularies</a> to get the character set for your language.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/transcribe/latest/dg/vocabulary-filtering.html">Vocabulary filtering</a>.</p>',
      operationId: 'CreateVocabularyFilter',
    },
  })
