import { Elysia } from 'elysia'
import {
  ClassificationSchema,
  CsvColumnDelimiterSchema,
  CsvHeaderSchema,
  CsvHeaderOptionSchema,
  CsvQuoteSymbolSchema,
  CustomDatatypesSchema,
  CustomPatternsSchema,
  EntityNotFoundExceptionSchema,
  GrokPatternSchema,
  InvalidInputExceptionSchema,
  JsonPathSchema,
  NameStringSchema,
  NullableBooleanSchema,
  OperationTimeoutExceptionSchema,
  RowTagSchema,
  UpdateClassifierRequestSchema,
  UpdateClassifierResponseSchema,
  UpdateCsvClassifierRequestSchema,
  UpdateGrokClassifierRequestSchema,
  UpdateJsonClassifierRequestSchema,
  UpdateXMLClassifierRequestSchema,
  VersionMismatchExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueUpdateclassifierModel } from './model'

export const xAmzTargetAwsglueUpdateclassifier = new Elysia()
  .model({
    Classification: ClassificationSchema,
    CsvColumnDelimiter: CsvColumnDelimiterSchema,
    CsvHeader: CsvHeaderSchema,
    CsvHeaderOption: CsvHeaderOptionSchema,
    CsvQuoteSymbol: CsvQuoteSymbolSchema,
    CustomDatatypes: CustomDatatypesSchema,
    CustomPatterns: CustomPatternsSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    GrokPattern: GrokPatternSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    JsonPath: JsonPathSchema,
    NameString: NameStringSchema,
    NullableBoolean: NullableBooleanSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
    RowTag: RowTagSchema,
    UpdateClassifierRequest: UpdateClassifierRequestSchema,
    UpdateClassifierResponse: UpdateClassifierResponseSchema,
    UpdateCsvClassifierRequest: UpdateCsvClassifierRequestSchema,
    UpdateGrokClassifierRequest: UpdateGrokClassifierRequestSchema,
    UpdateJsonClassifierRequest: UpdateJsonClassifierRequestSchema,
    UpdateXMLClassifierRequest: UpdateXMLClassifierRequestSchema,
    VersionMismatchException: VersionMismatchExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.UpdateClassifier', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsglueUpdateclassifierModel.UpdateClassifierHeaders,
    body: 'UpdateClassifierRequest',
    response: {
      200: 'UpdateClassifierResponse',
      480: 'InvalidInputException',
      481: 'VersionMismatchException',
      482: 'EntityNotFoundException',
      483: 'OperationTimeoutException',
    },
    detail: {
      tags: [],
      description:
        'Modifies an existing classifier (a <code>GrokClassifier</code>, an <code>XMLClassifier</code>, a <code>JsonClassifier</code>, or a <code>CsvClassifier</code>, depending on which field is present).',
      operationId: 'UpdateClassifier',
    },
  })
