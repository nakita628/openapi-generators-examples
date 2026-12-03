import { Elysia } from 'elysia'
import {
  CustomerInputStringSchema,
  DetectTargetedSentimentRequestSchema,
  DetectTargetedSentimentResponseSchema,
  FloatSchema,
  IntegerSchema,
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  LanguageCodeSchema,
  ListOfDescriptiveMentionIndicesSchema,
  ListOfMentionsSchema,
  ListOfTargetedSentimentEntitiesSchema,
  MentionSentimentSchema,
  SentimentScoreSchema,
  SentimentTypeSchema,
  StringSchema,
  TargetedSentimentEntitySchema,
  TargetedSentimentEntityTypeSchema,
  TargetedSentimentMentionSchema,
  TextSizeLimitExceededExceptionSchema,
  UnsupportedLanguageExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetComprehend20171127DetecttargetedsentimentModel } from './model'

export const xAmzTargetComprehend20171127Detecttargetedsentiment = new Elysia()
  .model({
    CustomerInputString: CustomerInputStringSchema,
    DetectTargetedSentimentRequest: DetectTargetedSentimentRequestSchema,
    DetectTargetedSentimentResponse: DetectTargetedSentimentResponseSchema,
    Float: FloatSchema,
    Integer: IntegerSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    LanguageCode: LanguageCodeSchema,
    ListOfDescriptiveMentionIndices: ListOfDescriptiveMentionIndicesSchema,
    ListOfMentions: ListOfMentionsSchema,
    ListOfTargetedSentimentEntities: ListOfTargetedSentimentEntitiesSchema,
    MentionSentiment: MentionSentimentSchema,
    SentimentScore: SentimentScoreSchema,
    SentimentType: SentimentTypeSchema,
    String: StringSchema,
    TargetedSentimentEntity: TargetedSentimentEntitySchema,
    TargetedSentimentEntityType: TargetedSentimentEntityTypeSchema,
    TargetedSentimentMention: TargetedSentimentMentionSchema,
    TextSizeLimitExceededException: TextSizeLimitExceededExceptionSchema,
    UnsupportedLanguageException: UnsupportedLanguageExceptionSchema,
  })
  .post('/#X-Amz-Target=Comprehend_20171127.DetectTargetedSentiment', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetComprehend20171127DetecttargetedsentimentModel.DetectTargetedSentimentHeaders,
    body: 'DetectTargetedSentimentRequest',
    response: {
      200: 'DetectTargetedSentimentResponse',
      480: 'InvalidRequestException',
      481: 'TextSizeLimitExceededException',
      482: 'UnsupportedLanguageException',
      483: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        '<p>Inspects the input text and returns a sentiment analysis for each entity identified in the text.</p> <p>For more information about targeted sentiment, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/how-targeted-sentiment.html">Targeted sentiment</a>.</p>',
      operationId: 'DetectTargetedSentiment',
    },
  })
