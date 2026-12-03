import { Elysia } from 'elysia'
import {
  CustomerInputStringSchema,
  DetectSyntaxRequestSchema,
  DetectSyntaxResponseSchema,
  FloatSchema,
  IntegerSchema,
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  ListOfSyntaxTokensSchema,
  PartOfSpeechTagSchema,
  PartOfSpeechTagTypeSchema,
  StringSchema,
  SyntaxLanguageCodeSchema,
  SyntaxTokenSchema,
  TextSizeLimitExceededExceptionSchema,
  UnsupportedLanguageExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetComprehend20171127DetectsyntaxModel } from './model'

export const xAmzTargetComprehend20171127Detectsyntax = new Elysia()
  .model({
    CustomerInputString: CustomerInputStringSchema,
    DetectSyntaxRequest: DetectSyntaxRequestSchema,
    DetectSyntaxResponse: DetectSyntaxResponseSchema,
    Float: FloatSchema,
    Integer: IntegerSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListOfSyntaxTokens: ListOfSyntaxTokensSchema,
    PartOfSpeechTag: PartOfSpeechTagSchema,
    PartOfSpeechTagType: PartOfSpeechTagTypeSchema,
    String: StringSchema,
    SyntaxLanguageCode: SyntaxLanguageCodeSchema,
    SyntaxToken: SyntaxTokenSchema,
    TextSizeLimitExceededException: TextSizeLimitExceededExceptionSchema,
    UnsupportedLanguageException: UnsupportedLanguageExceptionSchema,
  })
  .post('/#X-Amz-Target=Comprehend_20171127.DetectSyntax', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetComprehend20171127DetectsyntaxModel.DetectSyntaxHeaders,
    body: 'DetectSyntaxRequest',
    response: {
      200: 'DetectSyntaxResponse',
      480: 'InvalidRequestException',
      481: 'TextSizeLimitExceededException',
      482: 'UnsupportedLanguageException',
      483: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        'Inspects text for syntax and the part of speech of words in the document. For more information, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/how-syntax.html">Syntax</a> in the Comprehend Developer Guide. ',
      operationId: 'DetectSyntax',
    },
  })
