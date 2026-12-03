import { Elysia } from 'elysia'
import {
  AlreadyExistsExceptionSchema,
  ClassificationSchema,
  CreateClassifierRequestSchema,
  CreateClassifierResponseSchema,
  CreateCsvClassifierRequestSchema,
  CreateGrokClassifierRequestSchema,
  CreateJsonClassifierRequestSchema,
  CreateXMLClassifierRequestSchema,
  CsvColumnDelimiterSchema,
  CsvHeaderSchema,
  CsvHeaderOptionSchema,
  CsvQuoteSymbolSchema,
  CustomDatatypesSchema,
  CustomPatternsSchema,
  GrokPatternSchema,
  InvalidInputExceptionSchema,
  JsonPathSchema,
  NameStringSchema,
  NullableBooleanSchema,
  OperationTimeoutExceptionSchema,
  RowTagSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueCreateclassifierModel } from './model'

export const xAmzTargetAwsglueCreateclassifier = new Elysia()
  .model({
    AlreadyExistsException: AlreadyExistsExceptionSchema,
    Classification: ClassificationSchema,
    CreateClassifierRequest: CreateClassifierRequestSchema,
    CreateClassifierResponse: CreateClassifierResponseSchema,
    CreateCsvClassifierRequest: CreateCsvClassifierRequestSchema,
    CreateGrokClassifierRequest: CreateGrokClassifierRequestSchema,
    CreateJsonClassifierRequest: CreateJsonClassifierRequestSchema,
    CreateXMLClassifierRequest: CreateXMLClassifierRequestSchema,
    CsvColumnDelimiter: CsvColumnDelimiterSchema,
    CsvHeader: CsvHeaderSchema,
    CsvHeaderOption: CsvHeaderOptionSchema,
    CsvQuoteSymbol: CsvQuoteSymbolSchema,
    CustomDatatypes: CustomDatatypesSchema,
    CustomPatterns: CustomPatternsSchema,
    GrokPattern: GrokPatternSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    JsonPath: JsonPathSchema,
    NameString: NameStringSchema,
    NullableBoolean: NullableBooleanSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
    RowTag: RowTagSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.CreateClassifier', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsglueCreateclassifierModel.CreateClassifierHeaders,
    body: 'CreateClassifierRequest',
    response: {
      200: 'CreateClassifierResponse',
      480: 'AlreadyExistsException',
      481: 'InvalidInputException',
      482: 'OperationTimeoutException',
    },
    detail: {
      tags: [],
      description:
        "Creates a classifier in the user's account. This can be a <code>GrokClassifier</code>, an <code>XMLClassifier</code>, a <code>JsonClassifier</code>, or a <code>CsvClassifier</code>, depending on which field of the request is present.",
      operationId: 'CreateClassifier',
    },
  })
