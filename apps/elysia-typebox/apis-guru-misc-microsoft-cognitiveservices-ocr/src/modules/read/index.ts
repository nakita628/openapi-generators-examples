import { Elysia, t } from 'elysia'
import {
  BoundingBoxSchema,
  ComputerVisionErrorSchema,
  ImageUrlSchema,
  LineSchema,
  OperationStatusSchema,
  ReadOperationResultSchema,
  TextRecognitionResultSchema,
  WordSchema,
} from '../../components/schemas'
import { ReadModel } from './model'

export const read = new Elysia()
  .model({
    BoundingBox: BoundingBoxSchema,
    ComputerVisionError: ComputerVisionErrorSchema,
    ImageUrl: ImageUrlSchema,
    Line: LineSchema,
    OperationStatus: OperationStatusSchema,
    ReadOperationResult: ReadOperationResultSchema,
    TextRecognitionResult: TextRecognitionResultSchema,
    Word: WordSchema,
  })
  .post('/read/core/asyncBatchAnalyze', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ImageUrl',
    response: { 202: t.Void(), default: 'ComputerVisionError' },
    detail: {
      tags: [],
      description:
        "Use this interface to get the result of a Read operation, employing the state-of-the-art Optical Character Recognition (OCR) algorithms optimized for text-heavy documents. When you use the Read File interface, the response contains a field called 'Operation-Location'. The 'Operation-Location' field contains the URL that you must use for your 'GetReadOperationResult' operation to access OCR results.​",
      operationId: 'BatchReadFile',
    },
  })
  .get('/read/operations/:operationId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReadModel.GetReadOperationResultParams,
    response: { 200: 'ReadOperationResult', default: 'ComputerVisionError' },
    detail: {
      tags: [],
      description:
        "This interface is used for getting OCR results of Read operation. The URL to this interface should be retrieved from 'Operation-Location' field returned from Batch Read File interface.",
      operationId: 'GetReadOperationResult',
    },
  })
