import { Elysia } from 'elysia'
import {
  BatchDetectSyntaxItemResultSchema,
  BatchDetectSyntaxRequestSchema,
  BatchDetectSyntaxResponseSchema,
  BatchItemErrorSchema,
  BatchItemErrorListSchema,
  BatchSizeLimitExceededExceptionSchema,
  CustomerInputStringSchema,
  CustomerInputStringListSchema,
  FloatSchema,
  IntegerSchema,
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  ListOfDetectSyntaxResultSchema,
  ListOfSyntaxTokensSchema,
  PartOfSpeechTagSchema,
  PartOfSpeechTagTypeSchema,
  StringSchema,
  SyntaxLanguageCodeSchema,
  SyntaxTokenSchema,
  TextSizeLimitExceededExceptionSchema,
  UnsupportedLanguageExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetComprehend20171127BatchdetectsyntaxModel } from './model'

export const xAmzTargetComprehend20171127Batchdetectsyntax = new Elysia()
  .model({
    BatchDetectSyntaxItemResult: BatchDetectSyntaxItemResultSchema,
    BatchDetectSyntaxRequest: BatchDetectSyntaxRequestSchema,
    BatchDetectSyntaxResponse: BatchDetectSyntaxResponseSchema,
    BatchItemError: BatchItemErrorSchema,
    BatchItemErrorList: BatchItemErrorListSchema,
    BatchSizeLimitExceededException: BatchSizeLimitExceededExceptionSchema,
    CustomerInputString: CustomerInputStringSchema,
    CustomerInputStringList: CustomerInputStringListSchema,
    Float: FloatSchema,
    Integer: IntegerSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListOfDetectSyntaxResult: ListOfDetectSyntaxResultSchema,
    ListOfSyntaxTokens: ListOfSyntaxTokensSchema,
    PartOfSpeechTag: PartOfSpeechTagSchema,
    PartOfSpeechTagType: PartOfSpeechTagTypeSchema,
    String: StringSchema,
    SyntaxLanguageCode: SyntaxLanguageCodeSchema,
    SyntaxToken: SyntaxTokenSchema,
    TextSizeLimitExceededException: TextSizeLimitExceededExceptionSchema,
    UnsupportedLanguageException: UnsupportedLanguageExceptionSchema,
  })
  .post('/#X-Amz-Target=Comprehend_20171127.BatchDetectSyntax', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetComprehend20171127BatchdetectsyntaxModel.BatchDetectSyntaxHeaders,
    body: 'BatchDetectSyntaxRequest',
    response: {
      200: 'BatchDetectSyntaxResponse',
      480: 'InvalidRequestException',
      481: 'TextSizeLimitExceededException',
      482: 'UnsupportedLanguageException',
      483: 'BatchSizeLimitExceededException',
      484: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        'Inspects the text of a batch of documents for the syntax and part of speech of the words in the document and returns information about them. For more information, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/how-syntax.html">Syntax</a> in the Comprehend Developer Guide. ',
      operationId: 'BatchDetectSyntax',
    },
  })
